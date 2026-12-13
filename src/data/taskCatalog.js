import {
  BookUser,
  Car,
  CreditCard,
  Fingerprint,
  Vote,
  Landmark,
  Wheat,
  IndianRupee,
  ScrollText,
  GraduationCap,
} from 'lucide-react'
import tasks from './tasks.json'

// Navigation taxonomy for the services page. This groups the catalog for
// browsing only; it is not a claim about government rules.
export const serviceCategories = [
  { value: 'identity', label: 'Identity' },
  { value: 'travel', label: 'Travel and transport' },
  { value: 'money', label: 'Money and banking' },
  { value: 'certificates', label: 'Certificates' },
  { value: 'education', label: 'Education' },
]

function categoryLabel(value) {
  return serviceCategories.find((category) => category.value === value)?.label ?? null
}

// Every service the app plans to cover. `available` is derived from
// tasks.json, so a card becomes clickable as soon as its data exists.
const catalog = [
  {
    id: 'passport',
    name: 'Passport',
    nameHi: 'पासपोर्ट',
    icon: BookUser,
    category: 'travel',
    description: 'New passport or renewal — the exact documents to carry.',
  },
  {
    id: 'driving-licence',
    name: 'Driving Licence',
    nameHi: 'ड्राइविंग लाइसेंस',
    icon: Car,
    category: 'travel',
    description: "Learner's licence or permanent DL — forms, fees and documents.",
  },
  {
    id: 'pan',
    name: 'PAN Card',
    nameHi: 'पैन कार्ड',
    icon: CreditCard,
    category: 'money',
    description: 'Apply for a new PAN or correct your existing one.',
  },
  {
    id: 'aadhaar-update',
    name: 'Aadhaar Update',
    nameHi: 'आधार अपडेट',
    icon: Fingerprint,
    category: 'identity',
    description: 'Change address, name, date of birth or mobile number.',
  },
  {
    id: 'voter-id',
    name: 'Voter ID',
    nameHi: 'वोटर आईडी',
    icon: Vote,
    category: 'identity',
    description: 'Register as a voter or correct your voter card details.',
  },
  {
    id: 'bank-account',
    name: 'Bank Account',
    nameHi: 'बैंक खाता',
    icon: Landmark,
    category: 'money',
    description: 'Open a savings account with the right KYC documents.',
  },
  {
    id: 'ration-card',
    name: 'Ration Card',
    nameHi: 'राशन कार्ड',
    icon: Wheat,
    category: 'certificates',
    description: 'New ration card or add/remove a family member.',
  },
  {
    id: 'income-certificate',
    name: 'Income Certificate',
    nameHi: 'आय प्रमाण पत्र',
    icon: IndianRupee,
    category: 'certificates',
    description: 'Income proof for scholarships, schemes and admissions.',
  },
  {
    id: 'caste-certificate',
    name: 'Caste Certificate',
    nameHi: 'जाति प्रमाण पत्र',
    icon: ScrollText,
    category: 'certificates',
    description: 'Category certificate for reservations and scheme benefits.',
  },
  {
    id: 'scholarship',
    name: 'Scholarship',
    nameHi: 'छात्रवृत्ति',
    icon: GraduationCap,
    category: 'education',
    description: 'State and central scholarship document checklists.',
  },
]

const dataById = new Map(tasks.map((task) => [task.id, task]))

export const taskCatalog = catalog.map((task) => {
  const data = dataById.get(task.id)
  const category = data?.category ?? task.category ?? null

  return {
    ...task,
    available: Boolean(data?.questions?.length),
    lastVerified: data?.lastVerified ?? null,
    summary: data?.summary ?? null,
    category,
    categoryLabel: categoryLabel(category),
    popular: Boolean(data?.popular),
  }
})

export const popularTasks = (() => {
  const flagged = taskCatalog.filter((task) => task.available && task.popular)
  if (flagged.length > 0) return flagged.slice(0, 6)
  return taskCatalog.filter((task) => task.available).slice(0, 6)
})()
