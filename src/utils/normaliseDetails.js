/**
 * Normalisation helpers for the Details-Match Checker (Feature 1, Step 2).
 *
 * These functions only clean up what the user typed so two documents can be
 * compared fairly. They never change what is shown in the form inputs and
 * never decide whether details "match" — that is the comparison step.
 *
 * Covered here:
 *  - case, extra spaces, punctuation and accents (names and addresses)
 *  - a small, conservative list of address short forms (Rd -> road, Nr -> near)
 *  - common date formats, with ambiguous numeric dates flagged, never guessed
 */

const APOSTROPHES = /['\u2018\u2019`]/g
const COMBINING_MARKS = /[\u0300-\u036f]/g
// Keep letters, numbers and combining marks (needed for Devanagari matras).
const NON_ALPHANUMERIC = /[^\p{L}\p{N}\p{M}]+/gu

/**
 * Basic text cleanup shared by names and addresses.
 * Accents are folded, apostrophes removed (D'Souza -> dsouza),
 * every other punctuation mark becomes a space, case is lowered and
 * repeated spaces are collapsed.
 */
export function tokenise(value) {
  if (typeof value !== 'string') return []

  const cleaned = value
    .normalize('NFKD')
    .replace(COMBINING_MARKS, '')
    .replace(APOSTROPHES, '')
    .toLowerCase()

  const trimmed = cleaned.replace(NON_ALPHANUMERIC, ' ').trim()
  return trimmed ? trimmed.split(' ') : []
}

/** Name in a canonical form: lower case, single spaces, no punctuation. */
export function normaliseName(value) {
  return tokenise(value).join(' ')
}

/**
 * Conservative address short forms. Only whole tokens are expanded, so a word
 * like "Board" is never touched. This list is a language convenience, not a
 * government rule, and can grow later if needed.
 */
export const ADDRESS_ABBREVIATIONS = Object.freeze({
  rd: 'road',
  nr: 'near',
  opp: 'opposite',
  bldg: 'building',
  apt: 'apartment',
  flr: 'floor',
  dist: 'district',
})

/** Address tokens after case, punctuation and short-form normalisation. */
export function normaliseAddressTokens(value) {
  const expanded = []

  for (const token of tokenise(value)) {
    const replacement = ADDRESS_ABBREVIATIONS[token]
    if (replacement) {
      expanded.push(...replacement.split(' '))
    } else {
      expanded.push(token)
    }
  }

  return expanded
}

/** Canonical address string: "12, MG Rd., Nr. Shivaji Nagar" -> "12 mg road near shivaji nagar". */
export function normaliseAddress(value) {
  return normaliseAddressTokens(value).join(' ')
}

const MONTHS = Object.freeze({
  jan: 1,
  january: 1,
  feb: 2,
  february: 2,
  mar: 3,
  march: 3,
  apr: 4,
  april: 4,
  may: 5,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  dec: 12,
  december: 12,
})

function daysInMonth(month, year) {
  // Day 0 of the next month is the last day of this month.
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

/** Build YYYY-MM-DD only if it is a real calendar date in a practical range. */
function makeIso(year, month, day) {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return null
  }
  if (year < 1900 || year > 2100) return null
  if (month < 1 || month > 12) return null
  if (day < 1 || day > daysInMonth(month, year)) return null

  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function validResult(iso) {
  return { status: 'valid', iso, candidates: [iso] }
}

function invalidResult() {
  return { status: 'invalid', iso: null, candidates: [] }
}

/**
 * Normalise a date of birth as printed on a document.
 *
 * Returns one of:
 *   { status: 'empty',       iso: null, candidates: [] }
 *   { status: 'valid',       iso: 'YYYY-MM-DD', candidates: [iso] }
 *   { status: 'ambiguous',   iso: null, candidates: ['YYYY-MM-DD', 'YYYY-MM-DD'] }
 *   { status: 'invalid',     iso: null, candidates: [] }
 *
 * Numeric day/month order is never guessed: when both readings are real dates
 * (for example 12/03/1990 or 05/06/1990) the result is `ambiguous` with both
 * candidates. Month names (12 Mar 1990, Mar 12, 1990) are unambiguous.
 */
export function normaliseDate(value) {
  if (typeof value !== 'string') {
    return { status: 'empty', iso: null, candidates: [] }
  }

  const text = value.trim()
  if (!text) return { status: 'empty', iso: null, candidates: [] }

  // Year first: 1990-03-12, 1990/03/12, 1990.03.12
  let match = /^(\d{4})[\s./-]+(\d{1,2})[\s./-]+(\d{1,2})$/.exec(text)
  if (match) {
    const iso = makeIso(Number(match[1]), Number(match[2]), Number(match[3]))
    return iso ? validResult(iso) : invalidResult()
  }

  // All numeric: 12/03/1990, 12-03-1990, 12.03.1990
  match = /^(\d{1,2})[\s./-]+(\d{1,2})[\s./-]+(\d{4})$/.exec(text)
  if (match) {
    const first = Number(match[1])
    const second = Number(match[2])
    const year = Number(match[3])

    // Reading 1: first number is the day, second is the month.
    const dayFirst = makeIso(year, second, first)
    // Reading 2: first number is the month, second is the day.
    const monthFirst = makeIso(year, first, second)

    if (dayFirst && monthFirst) {
      // Same date either way (e.g. 03/03/1990) is not ambiguous.
      if (dayFirst === monthFirst) return validResult(dayFirst)
      return { status: 'ambiguous', iso: null, candidates: [dayFirst, monthFirst] }
    }
    if (dayFirst) return validResult(dayFirst)
    if (monthFirst) return validResult(monthFirst)
    return invalidResult()
  }

  // Day, month name, year: 12 Mar 1990, 12 March 1990, 12-Mar-1990
  match = /^(\d{1,2})[\s./-]+([A-Za-z]+)[\s.,/-]+(\d{4})$/.exec(text)
  if (match) {
    const month = MONTHS[match[2].toLowerCase()]
    if (!month) return invalidResult()
    const iso = makeIso(Number(match[3]), month, Number(match[1]))
    return iso ? validResult(iso) : invalidResult()
  }

  // Month name, day, year: Mar 12, 1990 / March 12 1990
  match = /^([A-Za-z]+)[\s./-]+(\d{1,2})[\s.,/-]+(\d{4})$/.exec(text)
  if (match) {
    const month = MONTHS[match[1].toLowerCase()]
    if (!month) return invalidResult()
    const iso = makeIso(Number(match[3]), month, Number(match[2]))
    return iso ? validResult(iso) : invalidResult()
  }

  return invalidResult()
}

/**
 * Normalise one document entry from the form. The original values are left
 * untouched; this returns a separate comparison-ready copy.
 */
export function normaliseDocumentDetails(doc) {
  const nameTokens = tokenise(doc?.name)
  const addressTokens = normaliseAddressTokens(doc?.address)

  return {
    docType: typeof doc?.docType === 'string' ? doc.docType : '',
    name: {
      normalised: nameTokens.join(' '),
      tokens: nameTokens,
    },
    dob: normaliseDate(doc?.dob),
    address: {
      normalised: addressTokens.join(' '),
      tokens: addressTokens,
    },
  }
}

/** Normalise every document entry in the form, in order. */
export function normaliseDetailsDocs(docs) {
  return (Array.isArray(docs) ? docs : []).map(normaliseDocumentDetails)
}
