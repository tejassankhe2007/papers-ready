import {
  BookUser,
  Car,
  CreditCard,
  Fingerprint,
  Vote,
  Landmark,
  Wheat,
  IndianRupee,
  MapPinned,
  ScrollText,
  GraduationCap,
} from 'lucide-react'
import { getTaskData, isTaskComplete } from './taskAvailability.js'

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
  return (
    serviceCategories.find((category) => category.value === value)?.label ?? null
  )
}

// Every service the app plans to cover. `available` is derived from the task
// data and its completeness, so a card only becomes clickable when the whole
// checklist can actually be built.
const catalog = [
  {
    id: 'passport',
    name: 'Passport',
    nameHi: 'पासपोर्ट',
    icon: BookUser,
    category: 'travel',
    description: 'New passport or renewal — the exact documents to carry.',
    descriptionHi: 'नया पासपोर्ट या नवीनीकरण — साथ ले जाने वाले सटीक दस्तावेज़।',
  },
  {
    id: 'driving-licence',
    name: 'Driving Licence',
    nameHi: 'ड्राइविंग लाइसेंस',
    icon: Car,
    category: 'travel',
    description: "Learner's licence or permanent DL — forms, fees and documents.",
    descriptionHi: 'लर्नर लाइसेंस या स्थायी DL — फ़ॉर्म, शुल्क और दस्तावेज़।',
  },
  {
    id: 'pan',
    name: 'PAN Card',
    nameHi: 'पैन कार्ड',
    icon: CreditCard,
    category: 'money',
    description: 'Apply for a new PAN or correct your existing one.',
    descriptionHi: 'नया PAN लें या अपने मौजूदा PAN में सुधार कराएँ।',
  },
  {
    id: 'aadhaar-update',
    name: 'Aadhaar Update',
    nameHi: 'आधार अपडेट',
    icon: Fingerprint,
    category: 'identity',
    description: 'Change address, name, date of birth or mobile number.',
    descriptionHi: 'पता, नाम, जन्मतिथि या मोबाइल नंबर बदलें।',
  },
  {
    id: 'voter-id',
    name: 'Voter ID',
    nameHi: 'वोटर आईडी',
    icon: Vote,
    category: 'identity',
    description: 'Register as a voter or correct your voter card details.',
    descriptionHi: 'मतदाता के रूप में पंजीकरण करें या वोटर कार्ड का विवरण सुधारें।',
  },
  {
    id: 'bank-account',
    name: 'Bank Account',
    nameHi: 'बैंक खाता',
    icon: Landmark,
    category: 'money',
    description: 'Open a savings account with the right KYC documents.',
    descriptionHi: 'सही KYC दस्तावेज़ों के साथ बचत खाता खोलें।',
  },
  {
    id: 'ration-card',
    name: 'Ration Card (Maharashtra)',
    nameHi: 'राशन कार्ड',
    icon: Wheat,
    category: 'certificates',
    description: 'Maharashtra: new card, address change or add a child under 16.',
    descriptionHi: 'महाराष्ट्र: नया कार्ड, पता बदलें या 16 वर्ष से कम आयु के बच्चे का नाम जोड़ें।',
  },
  {
    id: 'income-certificate',
    name: 'Income Certificate (Maharashtra)',
    nameHi: 'आय प्रमाण पत्र',
    icon: IndianRupee,
    category: 'certificates',
    description: 'Income proof for scholarships, schemes and admissions.',
    descriptionHi: 'छात्रवृत्ति, योजनाओं और प्रवेश के लिए आय प्रमाण।',
  },
  {
    id: 'domicile-certificate',
    name: 'Domicile Certificate (Maharashtra)',
    nameHi: 'अधिवास प्रमाणपत्र (महाराष्ट्र)',
    icon: MapPinned,
    category: 'certificates',
    description: 'Maharashtra’s combined Age, Nationality and Domicile Certificate.',
    descriptionHi: 'महाराष्ट्र का संयुक्त आयु, राष्ट्रीयता और अधिवास प्रमाणपत्र।',
  },
  {
    id: 'caste-certificate',
    name: 'Caste Certificate (Maharashtra)',
    nameHi: 'जाति प्रमाणपत्र (महाराष्ट्र)',
    icon: ScrollText,
    category: 'certificates',
    description: 'Category certificate for reservations and scheme benefits.',
    descriptionHi: 'आरक्षण और योजना लाभों के लिए श्रेणी प्रमाण पत्र।',
  },
  {
    id: 'non-creamy-layer-certificate',
    name: 'Non-Creamy Layer Certificate (Maharashtra)',
    nameHi: 'नॉन क्रिमीलेयर प्रमाणपत्र (महाराष्ट्र)',
    icon: ScrollText,
    category: 'certificates',
    description: 'Maharashtra: documents and process for an OBC/SBC/SEBC non-creamy layer certificate.',
    descriptionHi: 'महाराष्ट्र: OBC/SBC/SEBC नॉन-क्रीमी लेयर प्रमाणपत्र के दस्तावेज़ और प्रक्रिया।',
  },
  {
    id: 'ews-certificate',
    name: 'EWS Certificate (Maharashtra)',
    nameHi: 'ईडब्ल्यूएस प्रमाणपत्र (महाराष्ट्र)',
    icon: ScrollText,
    category: 'certificates',
    description: 'Maharashtra: eligibility, documents and process for an Economically Weaker Section (EWS) certificate.',
    descriptionHi: 'महाराष्ट्र: आर्थिक रूप से कमज़ोर वर्ग (EWS) प्रमाणपत्र के लिए पात्रता, दस्तावेज़ और प्रक्रिया।',
  },
  {
    id: 'caste-validity-certificate',
    name: 'Caste Validity Certificate (Maharashtra)',
    nameHi: 'जाति वैधता प्रमाणपत्र (महाराष्ट्र)',
    icon: ScrollText,
    category: 'certificates',
    description: 'Maharashtra: route, documents and process for a caste validity certificate, including the separate Scheduled Tribe e-Tribe process.',
    descriptionHi: 'महाराष्ट्र: जाति वैधता प्रमाणपत्र के लिए मार्ग, दस्तावेज़ और प्रक्रिया, जिसमें अनुसूचित जनजाति की अलग ई-ट्राइब प्रक्रिया शामिल है।',
  },
  {
    id: 'birth-certificate',
    name: 'Birth Certificate (Maharashtra)',
    nameHi: 'जन्म प्रमाणपत्र (महाराष्ट्र)',
    icon: ScrollText,
    category: 'certificates',
    description: 'Maharashtra: registration, copies, delayed registration, name addition and corrections.',
    descriptionHi: 'महाराष्ट्र: नोंदणी, प्रतिलिपि, विलंबित नोंदणी, नाव जोड़ना और सुधार।',
  },
  {
    id: 'marriage-certificate',
    name: 'Marriage Registration Certificate (Maharashtra)',
    nameHi: 'विवाह नोंदणी प्रमाणपत्र (महाराष्ट्र)',
    icon: ScrollText,
    category: 'certificates',
    description: 'Maharashtra: state Act and Special Marriage Act registration, copies and corrections.',
    descriptionHi: 'महाराष्ट्र: राज्य अधिनियम और विशेष विवाह अधिनियम नोंदणी, प्रतिलिपि और सुधार।',
  },
  {
    id: 'scholarship',
    name: 'Scholarship',
    nameHi: 'छात्रवृत्ति',
    icon: GraduationCap,
    category: 'education',
    description: 'State and central scholarship document checklists.',
    descriptionHi: 'राज्य और केंद्रीय छात्रवृत्ति के दस्तावेज़।',
  },
  {
    id: 'death-certificate',
    name: 'Death Certificate (Maharashtra)',
    nameHi: 'मृत्यु प्रमाणपत्र (महाराष्ट्र)',
    icon: ScrollText,
    category: 'certificates',
    description: 'Maharashtra: death registration, copies, delayed registration, non-availability and corrections.',
    descriptionHi: 'महाराष्ट्र: मृत्यु नोंदणी, प्रतिलिपि, विलंबित नोंदणी, अनुपलब्धता और सुधार।',
  },
  {
    id: 'senior-citizen-certificate',
    name: 'Senior Citizen Certificate (Maharashtra)',
    nameHi: 'ज्येष्ठ नागरिक प्रमाणपत्र (महाराष्ट्र)',
    icon: ScrollText,
    category: 'certificates',
    description: 'Maharashtra: Tehsildar route, notified timeline, appeal officers and application steps for a Senior Citizen Certificate.',
    descriptionHi: 'महाराष्ट्र: ज्येष्ठ नागरिक प्रमाणपत्र के लिए तहसीलदार मार्ग, अधिसूचित समय-सीमा, अपील अधिकारी और आवेदन के चरण।',
  },
]

export const taskCatalog = catalog.map((task) => {
  const data = getTaskData(task.id)
  const category = data?.category ?? task.category ?? null

  return {
    ...task,
    available: isTaskComplete(data),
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

/** The catalogue card for an id, even when the service has no data yet. */
export function getCatalogTask(taskId) {
  return taskCatalog.find((task) => task.id === taskId) ?? null
}

export default taskCatalog
