/**
 * Comparison helpers for the Details-Match Checker (Feature 1, Step 3).
 *
 * Compares already-normalised document entries (see normaliseDetails.js) and
 * returns one of three statuses per field:
 *   - "match"    : same details after safe normalisation
 *   - "watch"    : likely the same, but needs a human check (initials, missing
 *                  word, slight spelling difference, ambiguous date)
 *   - "mismatch" : details are clearly different
 *
 * This only compares the text the user typed. It is not official verification.
 */

import { normaliseDocumentDetails } from './normaliseDetails.js'

export const COMPARE_FIELDS = ['name', 'dob', 'address']
export const FIELD_STATUSES = ['match', 'watch', 'mismatch']

const STATUS_RANK = { match: 0, watch: 1, mismatch: 2 }

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

/** 1990-03-12 -> 12 Mar 1990 (fixed English format, not locale-dependent). */
export function formatIsoDate(iso) {
  if (typeof iso !== 'string') return iso
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return iso
  const month = MONTH_NAMES[Number(match[2]) - 1]
  return month ? `${Number(match[3])} ${month} ${match[1]}` : iso
}

function docLabel(index) {
  return `Document ${index + 1}`
}

function worstStatus(statuses) {
  return statuses.reduce(
    (worst, status) =>
      STATUS_RANK[status] > STATUS_RANK[worst] ? status : worst,
    'match',
  )
}

function quote(value) {
  return `"${value}"`
}

function unique(list) {
  return [...new Set(list)]
}

// --- Token similarity ------------------------------------------------------

function levenshtein(a, b) {
  if (a === b) return 0
  const rows = a.length
  const cols = b.length
  if (rows === 0) return cols
  if (cols === 0) return rows

  let previous = Array.from({ length: cols + 1 }, (_, index) => index)

  for (let i = 1; i <= rows; i += 1) {
    const current = [i]
    for (let j = 1; j <= cols; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + cost,
      )
    }
    previous = current
  }

  return previous[cols]
}

/**
 * Fold common spelling and transliteration variants so that pairs like
 * Kumar/Kumaar, Sharma/Sarma, Lakshmi/Laxmi or Mohammed/Mohammad compare
 * as likely spelling variants instead of clear mismatches.
 */
function phoneticFold(token) {
  return token
    .replace(/ph/g, 'f')
    .replace(/gh/g, 'g')
    .replace(/kh/g, 'k')
    .replace(/th/g, 't')
    .replace(/bh/g, 'b')
    .replace(/dh/g, 'd')
    .replace(/ch/g, 'c')
    .replace(/sh/g, 's')
    .replace(/x/g, 'ks')
    .replace(/w/g, 'v')
    .replace(/z/g, 'j')
    .replace(/([aeiou])\1+/g, '$1')
    .replace(/(.)\1+/g, '$1')
}

function looksLikeSpellingVariant(a, b) {
  if (a === b) return false
  if (/^\d+$/.test(a) || /^\d+$/.test(b)) return false

  const maxLength = Math.max(a.length, b.length)
  const threshold = maxLength <= 3 ? 0 : maxLength <= 5 ? 1 : 2

  if (levenshtein(a, b) <= threshold) return true

  const foldedA = phoneticFold(a)
  const foldedB = phoneticFold(b)
  if (foldedA === foldedB) return true
  return levenshtein(foldedA, foldedB) <= threshold
}

function tokenRelation(a, b, { allowInitials, allowSimilar }) {
  if (a === b) return 'exact'

  const numeric = /^\d+$/.test(a) || /^\d+$/.test(b)
  if (numeric) return null

  if (
    allowInitials &&
    ((a.length === 1 && b.startsWith(a)) ||
      (b.length === 1 && a.startsWith(b)))
  ) {
    return 'initial'
  }

  if (allowSimilar && looksLikeSpellingVariant(a, b)) return 'similar'
  return null
}

const RELATION_COST = { exact: 0, initial: 1, similar: 2 }

/**
 * Find the cheapest way to pair every token of the shorter list with a
 * distinct token of the longer list. Returns null when no complete pairing
 * exists (for example clearly different names).
 */
function bestTokenAssignment(shortTokens, longTokens, options) {
  const shortCount = shortTokens.length
  const longCount = longTokens.length

  if (shortCount > longCount) return null

  const relations = shortTokens.map((shortToken) =>
    longTokens.map((longToken) => tokenRelation(shortToken, longToken, options)),
  )

  const used = new Array(longCount).fill(false)
  const chosen = new Array(shortCount).fill(-1)
  let best = null

  function search(position, cost) {
    if (best && cost >= best.cost) return

    if (position === shortCount) {
      best = { cost, chosen: chosen.slice() }
      return
    }

    for (let j = 0; j < longCount; j += 1) {
      if (used[j] || !relations[position][j]) continue
      used[j] = true
      chosen[position] = j
      search(position + 1, cost + RELATION_COST[relations[position][j]])
      used[j] = false
      chosen[position] = -1
    }
  }

  search(0, 0)
  if (!best) return null

  const assignment = best.chosen.map((longIndex, shortIndex) => ({
    short: shortTokens[shortIndex],
    long: longTokens[longIndex],
    longIndex,
    relation: relations[shortIndex][longIndex],
  }))

  return { assignment }
}

/**
 * Try to pair all words of the shorter list with words of the longer list.
 * Extra words in the longer list are returned so the reason can name them.
 */
function matchTokenLists(aTokens, bTokens, options) {
  const aIsLonger = aTokens.length > bTokens.length
  const shortTokens = aIsLonger ? bTokens : aTokens
  const longTokens = aIsLonger ? aTokens : bTokens

  const result = bestTokenAssignment(shortTokens, longTokens, options)
  if (!result) return { ok: false }

  const usedLong = new Set(result.assignment.map((pair) => pair.longIndex))
  const extra = longTokens.filter((_, index) => !usedLong.has(index))

  return {
    ok: true,
    usedInitial: result.assignment.some((pair) => pair.relation === 'initial'),
    usedSimilar: result.assignment.some((pair) => pair.relation === 'similar'),
    initialExamples: result.assignment
      .filter((pair) => pair.relation === 'initial')
      .map((pair) => [pair.short, pair.long]),
    similarExamples: result.assignment
      .filter((pair) => pair.relation === 'similar')
      .map((pair) => [pair.short, pair.long]),
    extra,
    extraOn: extra.length > 0 ? (aIsLonger ? 'a' : 'b') : null,
  }
}

function sameInOrder(aTokens, bTokens) {
  return (
    aTokens.length === bTokens.length &&
    aTokens.every((token, index) => token === bTokens[index])
  )
}

function sameMultiset(aTokens, bTokens) {
  if (aTokens.length !== bTokens.length) return false
  const sortedA = [...aTokens].sort()
  const sortedB = [...bTokens].sort()
  return sortedA.every((token, index) => token === sortedB[index])
}

// --- Name ------------------------------------------------------------------

function compareNamePair(a, b, indexA, indexB) {
  const labelA = docLabel(indexA)
  const labelB = docLabel(indexB)

  if (a.tokens.length === 0 || b.tokens.length === 0) {
    return {
      status: 'watch',
      reasons: [
        `One of the names (${labelA} or ${labelB}) is empty, so it cannot be compared.`,
      ],
    }
  }

  if (sameInOrder(a.tokens, b.tokens)) {
    return { status: 'match', reasons: ['Names match.'] }
  }

  if (sameMultiset(a.tokens, b.tokens)) {
    return {
      status: 'match',
      reasons: ['Names match — the same words, only in a different order.'],
    }
  }

  const matched = matchTokenLists(a.tokens, b.tokens, {
    allowInitials: true,
    allowSimilar: true,
  })

  if (!matched.ok) {
    return {
      status: 'mismatch',
      reasons: [
        `Names are different: ${quote(a.normalised)} on ${labelA} vs ${quote(b.normalised)} on ${labelB}.`,
      ],
    }
  }

  const reasons = []

  if (matched.usedInitial) {
    const examples = matched.initialExamples
      .map(([short, long]) => `${quote(short)} → ${quote(long)}`)
      .join(', ')
    reasons.push(
      `Initials are used (${examples}). Check that both documents show the name in the same form.`,
    )
  }

  if (matched.usedSimilar) {
    const examples = matched.similarExamples
      .map(([left, right]) => `${quote(left)} vs ${quote(right)}`)
      .join(', ')
    reasons.push(
      `Spelling differs slightly (${examples}). Check which spelling is printed on each document.`,
    )
  }

  if (matched.extra.length > 0) {
    const extraLabel = matched.extraOn === 'a' ? labelA : labelB
    const otherLabel = matched.extraOn === 'a' ? labelB : labelA
    reasons.push(
      `${extraLabel} has extra or missing name word(s): ${matched.extra
        .map(quote)
        .join(', ')} not shown on ${otherLabel}.`,
    )
  }

  return { status: 'watch', reasons }
}

// --- Date of birth ---------------------------------------------------------

function describeCandidates(date) {
  if (date.status === 'valid') return formatIsoDate(date.iso)
  return date.candidates.map(formatIsoDate).join(' or ')
}

function compareDobEntries(entries) {
  if (entries.length < 2) {
    return {
      status: 'watch',
      reasons: ['Add at least two documents to compare the date of birth.'],
    }
  }

  const parsed = entries.filter(
    (entry) =>
      entry.dob.status === 'valid' || entry.dob.status === 'ambiguous',
  )
  const unknown = entries.filter(
    (entry) => entry.dob.status === 'invalid' || entry.dob.status === 'empty',
  )

  const candidateSets = parsed.map((entry) =>
    entry.dob.status === 'valid' ? [entry.dob.iso] : entry.dob.candidates,
  )

  const commonCandidates =
    candidateSets.length === 0
      ? []
      : candidateSets.reduce((common, set) =>
          common.filter((candidate) => set.includes(candidate)),
        )

  const describeAll = () =>
    entries
      .filter((entry) => entry.dob.status !== 'empty')
      .map(
        (entry) =>
          `${docLabel(entry.index)}: ${
            entry.dob.status === 'invalid'
              ? 'unreadable date'
              : describeCandidates(entry.dob)
          }`,
      )
      .join('; ')

  // Clearly different dates: every readable date has at least one real reading
  // and there is no date that fits all documents.
  if (parsed.length >= 2 && commonCandidates.length === 0) {
    return {
      status: 'mismatch',
      reasons: [`Dates of birth do not match: ${describeAll()}.`],
    }
  }

  // A single readable date cannot be compared with an empty or unreadable one.
  if (parsed.length < 2 && unknown.length > 0 && parsed.length === 0) {
    return {
      status: 'watch',
      reasons: unknown.map((entry) =>
        entry.dob.status === 'empty'
          ? `Date of birth is missing on ${docLabel(entry.index)}.`
          : `Could not read the date of birth ${quote(entry.raw.trim())} on ${docLabel(entry.index)}. Use a format like 12 Mar 1990.`,
      ),
    }
  }

  const reasons = []

  if (unknown.length > 0) {
    for (const entry of unknown) {
      reasons.push(
        entry.dob.status === 'empty'
          ? `Date of birth is missing on ${docLabel(entry.index)}, so not every document could be compared.`
          : `Could not read the date of birth ${quote(entry.raw.trim())} on ${docLabel(entry.index)}. Use a format like 12 Mar 1990.`,
      )
    }
  }

  if (parsed.some((entry) => entry.dob.status === 'ambiguous')) {
    for (const entry of parsed) {
      if (entry.dob.status !== 'ambiguous') continue

      let sentence = `The date of birth ${quote(entry.raw.trim())} on ${docLabel(entry.index)} is ambiguous — it can mean ${describeCandidates(entry.dob)}.`

      if (commonCandidates.length > 0) {
        const matchText =
          parsed.length > 1
            ? ` It could match ${formatIsoDate(commonCandidates[0])} on the other document.`
            : ''
        sentence += `${matchText} Write the month as a name (for example ${formatIsoDate(commonCandidates[0])}) to confirm.`
      } else {
        sentence += ' Write the month as a name (for example 12 Mar 1990) so it can be compared.'
      }

      reasons.push(sentence)
    }
  }

  if (reasons.length > 0) {
    return { status: 'watch', reasons: unique(reasons) }
  }

  const iso = commonCandidates[0]
  return {
    status: 'match',
    reasons: [`Dates of birth match (${formatIsoDate(iso)}).`],
  }
}

// --- Address ---------------------------------------------------------------

function addressPinCodes(tokens) {
  return tokens.filter(
    (token) => /^[1-9]\d{5}$/.test(token) && token.length === 6,
  )
}

function compareAddressPair(a, b, indexA, indexB) {
  const labelA = docLabel(indexA)
  const labelB = docLabel(indexB)

  if (a.tokens.length === 0 || b.tokens.length === 0) {
    return {
      status: 'watch',
      reasons: [
        `One of the addresses (${labelA} or ${labelB}) is empty, so it cannot be compared.`,
      ],
    }
  }

  if (sameInOrder(a.tokens, b.tokens)) {
    return { status: 'match', reasons: ['Addresses match.'] }
  }

  if (sameMultiset(a.tokens, b.tokens)) {
    return {
      status: 'match',
      reasons: [
        'Addresses match — the same words, only in a different order.',
      ],
    }
  }

  const matched = matchTokenLists(a.tokens, b.tokens, {
    allowInitials: false,
    allowSimilar: true,
  })

  if (!matched.ok) {
    const reasons = []

    const pinsA = addressPinCodes(a.tokens)
    const pinsB = addressPinCodes(b.tokens)
    const pinsDiffer =
      pinsA.length > 0 &&
      pinsB.length > 0 &&
      !pinsA.some((pin) => pinsB.includes(pin))

    if (pinsDiffer) {
      reasons.push(
        `PIN code differs: ${pinsA.join(', ')} on ${labelA} vs ${pinsB.join(', ')} on ${labelB}.`,
      )
    }

    reasons.push(
      `Addresses look different: ${quote(a.normalised)} on ${labelA} vs ${quote(b.normalised)} on ${labelB}.`,
    )

    return { status: 'mismatch', reasons }
  }

  const reasons = []

  if (matched.usedSimilar) {
    const examples = matched.similarExamples
      .map(([left, right]) => `${quote(left)} vs ${quote(right)}`)
      .join(', ')
    reasons.push(
      `Spelling differs slightly in the address (${examples}). Check which spelling is printed on each document.`,
    )
  }

  if (matched.extra.length > 0) {
    const extraLabel = matched.extraOn === 'a' ? labelA : labelB
    const otherLabel = matched.extraOn === 'a' ? labelB : labelA
    reasons.push(
      `${extraLabel} has extra or missing address word(s): ${matched.extra
        .map(quote)
        .join(', ')} not shown on ${otherLabel}. Check whether the shorter address is incomplete.`,
    )
  }

  return { status: 'watch', reasons }
}

// --- Overall comparison ----------------------------------------------------

function comparePairwiseField(entries, pairCompare) {
  if (entries.length < 2) {
    return {
      status: 'watch',
      reasons: ['Add at least two documents to compare.'],
    }
  }

  const results = []
  for (let index = 1; index < entries.length; index += 1) {
    results.push(
      pairCompare(entries[0], entries[index], entries[0].index, entries[index].index),
    )
  }

  const status = worstStatus(results.map((result) => result.status))

  if (status === 'match') {
    return { status, reasons: unique(results.flatMap((result) => result.reasons)) }
  }

  const nonMatching = results.filter((result) => result.status !== 'match')
  return {
    status,
    reasons: unique(nonMatching.flatMap((result) => result.reasons)),
  }
}

/**
 * Compare two or more form entries.
 *
 * @param {Array<{docType:string,name:string,dob:string,address:string}>} docs
 * @returns {{
 *   overall: 'match'|'watch'|'mismatch',
 *   fields: Array<{field:'name'|'dob'|'address', status:'match'|'watch'|'mismatch', reasons:string[]}>,
 *   documentCount: number
 * }}
 */
export function compareDetails(docs) {
  const list = Array.isArray(docs) ? docs : []
  const normalised = list.map(normaliseDocumentDetails)
  const entries = normalised.map((entry, index) => ({ ...entry, index }))

  const name = comparePairwiseField(
    entries.map((entry) => ({ index: entry.index, ...entry.name })),
    compareNamePair,
  )
  const dob = compareDobEntries(
    entries.map((entry) => ({
      index: entry.index,
      raw: typeof list[entry.index]?.dob === 'string' ? list[entry.index].dob : '',
      dob: entry.dob,
    })),
  )
  const address = comparePairwiseField(
    entries.map((entry) => ({ index: entry.index, ...entry.address })),
    compareAddressPair,
  )

  const fields = [
    { field: 'name', ...name },
    { field: 'dob', ...dob },
    { field: 'address', ...address },
  ]

  return {
    overall: worstStatus(fields.map((field) => field.status)),
    fields,
    documentCount: list.length,
  }
}

export default compareDetails
