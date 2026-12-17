# Service verification backlog

Papers Ready currently ships **eight** available services: five original
national-level tasks plus three explicitly Maharashtra-scoped checklists.

| Service | Task id | Last verified |
|---|---|---|
| Passport | `passport` | 2026-12-11 |
| Driving Licence | `driving-licence` | 2026-12-12 |
| PAN Card | `pan` | 2026-12-12 |
| Aadhaar Update | `aadhaar-update` | 2026-12-12 |
| Voter ID | `voter-id` | 2026-12-12 |
| Income Certificate (Maharashtra) | `income-certificate` | 2026-12-12 |
| Ration Card (Maharashtra) | `ration-card` | 2026-12-12 |
| Age, Nationality and Domicile Certificate (Maharashtra) | `domicile-certificate` | 2026-12-12 |

Three catalogue entries remain **Coming soon**: Bank Account, Caste Certificate
and Scholarship. The catalogue now contains eleven entries because the verified
Maharashtra domicile service was added without deleting the existing scholarship
entry.

Bank Account and Scholarship stay unavailable because their exact bank/scheme
scope is undecided. Caste Certificate remains unavailable because the official
guide's broad evidence list does not map documents to the certificate types or
applicant circumstances, and the guide has no visible revision date. The three
new tasks cite official sources and include explicit caveats where the live
portal may differ.

`src/data/taskAvailability.js` enforces this: a task becomes clickable only when
`validateTask()` passes, which needs an id, an English and Hindi name, 3–5
questions with valid options, at least one document with `why` and `showIf`
conditions that point at real options, an https official link, a valid
`lastVerified` date, sources and rejection tips. `npm run test:availability`
checks the rule and every existing task against it.

---

## What each pending service still needs

### 1. Bank Account (`bank-account`)

**Decision needed:** which institution type the checklist covers. Savings
account KYC differs between scheduled commercial banks, small finance banks,
payments banks and cooperative banks, and each bank publishes its own accepted
documents.

**Official sources to read before writing data**

- RBI Master Direction — Know Your Customer (KYC) Direction, on `rbi.org.in`
  (the KYC norms themselves, and the Basic Savings Bank Deposit Account rules).
- The official account-opening page of one named bank (for example the bank's
  own `onlinesbi.sbi` / `sbi.co.in` forms and document list), quoted as that
  bank's list, never as "all banks".
- The bank's official tariff/fee page if any fee is mentioned.

**Unresolved before writing:** minimum KYC vs full KYC documents, whether PAN or
Form 60 applies, accepted address-proof list, and whether the bank charges for
account opening. Anything not confirmed goes into `unverified`.

### 2. Ration Card (`ration-card`)

**Status:** available for Maharashtra only. `src/data/tasks.json` covers new
cards, address changes and adding a child under 16, based on the state Food
Department's service guide. Other states and other Maharashtra ration-card
operations remain out of scope.

**Sources opened:** the Maharashtra Food Department's [service guide](https://mahafood.gov.in/website/PDF_files/Food%20Civil%20Supply%20and%20Consumer%20Protection%20Department%20-%20Services.pdf), [services page](https://mahafood.gov.in/en/services/), [RCMS](https://rcms.mahafood.gov.in/) and [grievance page](https://mahafood.gov.in/en/grievance-redressal/).

**Caveat:** the published PDF does not expose a revision date. Verify current
fees, forms and document requirements in RCMS or with the district office.

Historical source notes follow for future expansion:

**Official sources to read**

- The chosen state's Food and Civil Supplies department portal (for example the
  state's PDS / e-PDS application page).
- The Department of Food and Public Distribution (`dfpd.gov.in`) for the NFSA
  background only — not for state document lists.

**Unresolved:** new card vs adding a member vs address change, the local
application form number, and whether the state charges a fee.

### 3. Income Certificate (`income-certificate`)

**Status:** available for Maharashtra only. The task uses the state's official
Income Certificate guide, which lists one identity proof, one address proof,
self-declaration, minor age proof when applicable, and a medical officer
certificate when applying for a medical facility.

**Sources opened:** Aaple Sarkar's [Income Certificate guide](https://aaplesarkar.mahaonline.gov.in/pdf/Fees%2C%20Procedure%2C%20Checklist_Income%20Certificate.pdf), [notified-service list](https://aaplesarkar.mahaonline.gov.in/en/CommonForm/CitizenServices_RTS) and [citizen call-centre FAQ](https://aaplesarkar.mahaonline.gov.in/pdf/FAQ-English-22-11-2021.pdf).

**Caveat:** the checklist PDF has no visible revision date; the live service page
controls. The guide does not specify income-source-specific attachments, so the
app does not guess those documents.

Historical notes for other jurisdictions follow:

**Official sources to read**

- The chosen state's e-District / RTPS portal service page for the certificate.
- The state's revenue department notification or citizen charter for the
  validity period and the issuing authority.

**Unresolved:** who signs (Tehsildar / SDO / BDO), the validity period, the fee
(if any) and the processing time. None of these may be guessed.

### 4. Caste Certificate (`caste-certificate`)

**Status:** still Coming Soon. We opened the official [Maharashtra Caste
Certificate guide](https://aaplesarkar.mahaonline.gov.in/pdf/Fees%2C%20Procedure%2C%20Checklist_Caste%20Certificate.pdf)
and the current [Aaple Sarkar certificate detail page](https://aaplesarkar.mahaonline.gov.in/en/Login/Certificate_Documents?ServiceId=1289).
The guide is old and lists dozens of historical records without a clear mapping
to the certificate type or applicant situation. Choosing a few records as a
universal personalized checklist would misstate what the applicant needs. Leave
it unavailable until a current portal checklist can be verified and mapped to
applicant circumstances.

**Official sources to read**

- The chosen state's e-District / RTPS service page.
- The state's official list of Scheduled Castes / Scheduled Tribes, if the
  checklist references category proof.

**Unresolved:** the exact supporting documents for each category, whether an
affidavit is required, and the validity period.

### 5. Scholarship (`scholarship`)

**Decision needed:** one scheme. Central and state scholarships have different
portals, eligibility and documents.

**Official sources to read**

- The National Scholarship Portal (`scholarships.gov.in`) scheme page for the
  chosen scheme, including its official guideline PDF.
- The state scholarship portal if the scheme is state-funded.

### 6. Age, Nationality and Domicile Certificate (`domicile-certificate`)

**Status:** available for Maharashtra's combined Age, Nationality and Domicile
Certificate service, not for every institution-specific domicile certificate.
The state guide was opened and the task includes its identity, address,
residence, self-declaration and minor age-proof categories.

**Sources opened:** the Aaple Sarkar [service guide](https://aaplesarkar.mahaonline.gov.in/pdf/Fees%2C%20Procedure%2C%20Checklist_Domicile%20Certificate.pdf), [notified-service list](https://aaplesarkar.mahaonline.gov.in/en/CommonForm/CitizenServices_RTS) and [citizen call-centre FAQ](https://aaplesarkar.mahaonline.gov.in/pdf/FAQ-English-22-11-2021.pdf).

**Caveat:** as with the income guide, the checklist PDF has no visible revision
date. Users must confirm the exact certificate type and current evidence list on
the live portal.

**Unresolved:** income proof format and validity, bank account requirements
(including Aadhaar seeding), institute verification documents, and the renewal
document set.

---

## How to add one of these services safely

1. Pick one jurisdiction or scheme and write it into `whereToApply` in plain
   words ("Applies to Maharashtra residents applying through Aaple Sarkar").
2. Open every official page you intend to cite and record the date.
3. Write the task in `src/data/tasks.json` using the existing schema. Keep
   Hindi fields (`nameHi`, `labelHi`, `nameHi` on documents) filled in.
4. Put every document's official page in `task.sources`, and point
   `document.source` at one of those URLs.
5. Add at least three rejection tips, each with a source from `task.sources`.
6. Add an `unverified` note for every fee, timeline or rule you could not
   confirm, and write "Check the official site" in the fee/processing summary.
7. Add answer paths to `scripts/test-build-checklist.mjs` and run
   `npm run test:logic`, `npm run test:data`, `npm run test:availability`.
8. Run `npm run docs:hindi` so the new Hindi strings land in the proofreading
   list, then `npm run test:visual` for the mobile check.

Only after all of that does the card become clickable, because availability is
derived from the data itself.
