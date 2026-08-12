import {
  ServiceItem,
  VisitStepItem,
  SmileCaseItem,
  TestimonialItem,
  DifferentiatorItem,
  FaqItem,
  InsuranceItem
} from '../types';

import drElenaImg from '../assets/images/dr_elena_vance_1786499184287.jpg';
import officeImg from '../assets/images/boutique_dental_office_1786499198862.jpg';
import smileImg from '../assets/images/healthy_smile_cosmetic_1786499211073.jpg';

export const PRACTICE_INFO = {
  name: 'Oak & Linden Dental',
  doctorName: 'Dr. Elena Vance, DDS',
  doctorShort: 'Dr. Vance',
  phone: '(555) 382-9102',
  phoneClean: '5553829102',
  email: 'hello@oakandlindendental.com',
  address: '1420 Linden Avenue, Suite 200, Portland, OR 97201',
  neighborhood: 'Linden Hill Historic District',
  yearsInPractice: 18,
  ratingScore: 4.9,
  reviewCount: 348,
  emergencyPhone: '(555) 382-9102 ext. 9',
  drImage: drElenaImg,
  officeImage: officeImg,
  heroSmileImage: smileImg,
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'checkups-cleanings',
    title: 'Checkups & Cleanings',
    shortDesc: 'Gentle ultrasonic cleanings, preventive exams, and personalized oral hygiene guidance in a calm environment.',
    fullDesc: 'We view cleanings as preventive wellness sessions rather than rushed scraping. Dr. Vance Personally inspects every tooth, measures gum health gently, and answers every question you have about your smile.',
    iconName: 'Sparkles',
    durationMinutes: 60,
    suitableFor: 'Adults & teens looking for thorough, pain-free routine dental care.',
    whatToExpect: [
      'Gentle hand scaling and warm-water ultrasonic polish',
      'Low-radiation digital X-rays (only when necessary)',
      '3D intraoral camera walkthrough of your smile',
      'Direct 1-on-1 discussion with Dr. Vance about findings'
    ]
  },
  {
    id: 'fillings-root-canals',
    title: 'Fillings & Root Canals',
    shortDesc: 'Biocompatible tooth-colored restorations and gentle, stress-free endodontic care to preserve your natural teeth.',
    fullDesc: 'When tooth decay or inflammation occurs, our goal is saving your natural tooth structure with minimal invasiveness. Dr. Vance uses tooth-colored composite resins that match your exact enamel shade.',
    iconName: 'ShieldCheck',
    durationMinutes: 75,
    suitableFor: 'Patients experiencing tooth sensitivity, cracks, or old worn silver fillings.',
    whatToExpect: [
      'Proactive numbing gel before any localized anesthetic',
      'Precise shade-matching for seamless natural aesthetics',
      'Noise-canceling headphones & warm lavender neck pillow',
      'Clear explanation before each step of the procedure'
    ]
  },
  {
    id: 'whitening-veneers',
    title: 'Whitening & Veneers',
    shortDesc: 'Custom-fitted tray whitening and hand-crafted porcelain veneers for a natural, subtle aesthetic boost.',
    fullDesc: 'We believe cosmetic dentistry should enhance your natural features, not make your teeth look artificial. From sensitive-safe in-office whitening to custom porcelain veneers, every detail is tailored by Dr. Vance.',
    iconName: 'Sun',
    durationMinutes: 90,
    suitableFor: 'Anyone wanting a brighter, more harmonious smile for milestone events or daily confidence.',
    whatToExpect: [
      'Digital smile preview before treatment begins',
      'Desensitizing pretreatment for zero-sting whitening',
      'Ultra-thin porcelain veneers crafted by local master technicians',
      'Complimentary touch-up gel kit with custom trays'
    ]
  },
  {
    id: 'family-care',
    title: 'Family Care for All Ages',
    shortDesc: 'Patient, friendly care for kids, parents, and grandparents — building a lifelong dental relationship.',
    fullDesc: 'As a solo practice, we love watching families grow over the years. Children enjoy an unhurried, positive introduction to dentistry without bright scary lights or loud noises.',
    iconName: 'HeartHandshake',
    durationMinutes: 45,
    suitableFor: 'Children (ages 3+), teenagers, parents, and seniors seeking a familiar, friendly doctor.',
    whatToExpect: [
      'Tell-Show-Do gentle approach for young children',
      'Fluoride varnish or sealant options for cavity prevention',
      'Orthodontic growth monitoring for adolescents',
      'Convenient family block appointment scheduling'
    ]
  },
  {
    id: 'emergency-visits',
    title: 'Emergency Visits',
    shortDesc: 'Same-day urgent appointments reserved daily for toothaches, chipped teeth, broken crowns, or pain.',
    fullDesc: 'Dental pain cannot wait three weeks. Dr. Vance reserves dedicated emergency blocks every weekday morning and afternoon to diagnose and relieve pain immediately.',
    iconName: 'Activity',
    durationMinutes: 45,
    suitableFor: 'Anyone dealing with acute toothaches, sudden trauma, lost fillings, or gum swelling.',
    whatToExpect: [
      'Immediate pain management & focused digital diagnostic X-ray',
      'Same-day stabilizing treatment or gentle temporary repair',
      'Clear cost explanation before any procedure starts',
      'Dr. Vance’s direct after-hours follow-up call'
    ]
  },
  {
    id: 'invisalign',
    title: 'Invisalign Clear Aligners',
    shortDesc: 'Discreet aligner therapy planned personally by Dr. Vance from 3D scan to final retainers.',
    fullDesc: 'Straighten your teeth without brackets or wires. Dr. Vance maps out your entire tooth movement path using precise 3D digital scans — no messy putty impressions required.',
    iconName: 'Smile',
    durationMinutes: 45,
    suitableFor: 'Adults and teens wanting to fix crowding, gaps, or bite misalignment quietly.',
    whatToExpect: [
      'Mess-free 3D digital intraoral scan',
      'Virtual 3D preview of your finished smile before starting',
      'Custom set of clear, removable, smooth aligner trays',
      'Quick 15-minute check-ins every 6–8 weeks with Dr. Vance'
    ]
  }
];

export const VISIT_STEPS_DATA: VisitStepItem[] = [
  {
    stepNumber: '01',
    title: 'Unrushed Booking & Digital Intake',
    subtitle: 'Step 1 of Your New Patient Journey',
    description: 'Select a time that fits your life. Complete your simple medical history online from home so you never have to sit in a waiting room with a clipboard.',
    ticketBadge: 'RESERVED ADMISSION',
    bulletPoints: [
      'Choose morning or afternoon priority slots',
      'Simple digital forms sent directly to your phone',
      'Insurance pre-verification before you arrive'
    ]
  },
  {
    stepNumber: '02',
    title: 'Comprehensive 60-Minute Examination',
    subtitle: 'Step 2 of Your New Patient Journey',
    description: 'Dr. Vance sits with you for a full hour. No bouncing between rooms or assistants. We take ultra-low radiation X-rays, 3D photography, and discuss your oral health goals.',
    ticketBadge: 'FULL DIAGNOSTIC PASS',
    bulletPoints: [
      'Detailed gum, enamel, and jaw joint assessment',
      'High-definition intraoral tour of your teeth',
      'Complimentary comfort menu (blankets, audio, drinks)'
    ]
  },
  {
    stepNumber: '03',
    title: 'Collaborative Care Plan & Transparent Pricing',
    subtitle: 'Step 3 of Your New Patient Journey',
    description: 'You are an active partner in your health. Dr. Vance reviews every option, answers every question, and provides clear, upfront pricing with zero high-pressure sales.',
    ticketBadge: 'TRANSPARENT GUARANTEE',
    bulletPoints: [
      'Prioritized recommendations customized for your budget',
      'Direct insurance estimate breakdown with zero surprises',
      'Flexible monthly payment options if needed'
    ]
  }
];

export const SMILE_CASES_DATA: SmileCaseItem[] = [
  {
    id: 'case-veneers',
    title: 'Natural Porcelain Veneers',
    category: 'Cosmetic Restorative',
    patientAgeGroup: 'Patient, age 38',
    timeframe: '2 Visits over 3 Weeks',
    description: 'Corrected central tooth gap, wear, and enamel discoloration using ultra-thin custom porcelain veneers. Maintained natural tooth shape and translucency.',
    beforeLabel: 'Before: Wear & Gap',
    afterLabel: 'After: Radiant Harmony',
    beforeImgUrl: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
    afterImgUrl: smileImg
  },
  {
    id: 'case-whitening',
    title: 'Gentle In-Office Enamel Whitening',
    category: 'Stain Removal & Brightening',
    patientAgeGroup: 'Patient, age 29',
    timeframe: '1 Visit (60 Mins)',
    description: 'Lifted 5 shades of stubborn coffee and tea stains using Dr. Vance’s low-sensitivity gel formula. Zero post-treatment nerve zings.',
    beforeLabel: 'Before: Deep Coffee Stains',
    afterLabel: 'After: 5 Shades Brighter',
    beforeImgUrl: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
    afterImgUrl: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'case-invisalign',
    title: 'Clear Aligner Crowding Correction',
    category: 'Orthodontics',
    patientAgeGroup: 'Patient, age 44',
    timeframe: '8 Months Aligner Therapy',
    description: 'Relieved lower tooth crowding and improved bite alignment, making daily flossing effortless and creating a symmetrical smile arch.',
    beforeLabel: 'Before: Lower Crowding',
    afterLabel: 'After: Perfect Alignment',
    beforeImgUrl: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=800&q=80',
    afterImgUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'case-bonding',
    title: 'Composite Enamel Repair',
    category: 'Restorative Care',
    patientAgeGroup: 'Patient, age 32',
    timeframe: 'Single 45-Min Visit',
    description: 'Seamlessly restored a chipped front central incisor after an athletic fall using micro-layered composite resin matching exact enamel gradients.',
    beforeLabel: 'Before: Chipped Incisor',
    afterLabel: 'After: Flawless Contour',
    beforeImgUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
    afterImgUrl: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80'
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    authorName: 'Sarah Jenkins',
    patientSince: 'Patient since 2021',
    rating: 5,
    treatmentType: 'Routine Cleanings & Whitening',
    quote: 'I had severe dental anxiety for over ten years after a painful experience at a corporate chain clinic. Dr. Vance completely changed my perspective. She explains everything before she touches a tooth, never rushes, and remembers small details about my life. I actually look forward to my visits now!',
    highlightText: '“She completely cured my 10-year dental phobia.”'
  },
  {
    id: 'test-2',
    authorName: 'Marcus Vance-Thorne',
    patientSince: 'Patient since 2019',
    rating: 5,
    treatmentType: 'Crown Replacement & Emergency',
    quote: 'When my old crown cracked on a Sunday evening before a big presentation, Dr. Vance answered my call on the emergency line, brought me in early Monday morning, and replaced it painlessly. Having one doctor who knows your exact history makes a world of difference.',
    highlightText: '“Answered my emergency call personally on a Sunday.”'
  },
  {
    id: 'test-3',
    authorName: 'Dr. Robert Lin, MD',
    patientSince: 'Patient since 2017',
    rating: 5,
    treatmentType: 'Invisalign & Preventive Care',
    quote: 'As a fellow physician, I am incredibly picky about clinical care and bedside manner. Dr. Vance’s attention to detail, hygienic standards, and honest approach to treatment planning are second to none in Portland. You will never feel like a number on a spreadsheet here.',
    highlightText: '“The gold standard of patient-first medicine.”'
  }
];

export const DIFFERENTIATORS_DATA: DifferentiatorItem[] = [
  {
    id: 'diff-same-dentist',
    iconName: 'UserCheck',
    title: 'Same Dentist Every Single Visit',
    description: 'You will never see a rotating roster of associate dentists or fresh grads. Dr. Vance examines, treats, and follows up with you every single time.',
    highlightTag: '100% Solo Practice'
  },
  {
    id: 'diff-insurance',
    iconName: 'CreditCard',
    title: 'Transparent Insurance & Payment',
    description: 'We verify your benefits before your arrival, file all claims on your behalf, and provide clear upfront estimates with zero surprise bills later.',
    highlightTag: 'No Surprise Fees'
  },
  {
    id: 'diff-emergency',
    iconName: 'Clock',
    title: 'Daily Reserved Emergency Slots',
    description: 'We hold open appointment times every day for acute toothaches or accidents. Existing patients also receive Dr. Vance’s direct emergency contact.',
    highlightTag: 'Same-Day Urgent Care'
  },
  {
    id: 'diff-comfort',
    iconName: 'Coffee',
    title: 'Comfort-First Treatment Suites',
    description: 'Heated memory foam chairs, warm lavender face towels, noise-canceling streaming audio, and an unhurried pace designed to soothe dental nerves.',
    highlightTag: 'Anxiety-Free Suite'
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-insurance',
    question: 'Do you accept my dental insurance?',
    category: 'Insurance',
    answer: 'Yes! We work with most major PPO dental insurance providers including Delta Dental, Cigna, MetLife, Aetna, Guardian, Humana, and Ameritas. We gladly file all claims on your behalf to maximize your benefits and handle all paperwork. Contact our front desk before your visit and we will pre-verify your exact coverage details.'
  },
  {
    id: 'faq-anxiety',
    question: 'I have severe dental anxiety. How do you help anxious patients?',
    category: 'Comfort',
    answer: 'We built Oak & Linden specifically for patients who dislike traditional corporate dental clinics. You control the pace — if you need a break at any time, just raise your hand. We offer a complimentary comfort menu with noise-canceling headphones, warm blankets, soothing eye masks, and mild sedation options like nitrous oxide when requested.'
  },
  {
    id: 'faq-[#same-dentist]',
    question: 'Will I really see Dr. Vance for every appointment?',
    category: 'Care',
    answer: '100% guaranteed. Oak & Linden is a true single-dentist practice. Dr. Vance does not employ temporary associates or rotate clinicians. From your initial 60-minute new patient exam to routine hygiene checks and restorative procedures, Dr. Vance is your dedicated doctor.'
  },
  {
    id: 'faq-emergency',
    question: 'What if I have a dental emergency on a weekend or evening?',
    category: 'Emergency',
    answer: 'Existing patients receive direct access to our priority emergency line. We also hold dedicated same-day emergency slots every weekday morning and afternoon so new and returning patients with severe pain, broken teeth, or lost restorations can be seen right away.'
  }
];

export const INSURANCE_PROVIDERS: InsuranceItem[] = [
  { name: 'Delta Dental PPO', status: 'In-Network (PPO)', estimatedCoverage: '80% - 100% Preventive', popularPlan: true },
  { name: 'Cigna Dental', status: 'In-Network (PPO)', estimatedCoverage: '80% - 100% Preventive', popularPlan: true },
  { name: 'MetLife PDP Plus', status: 'In-Network (PPO)', estimatedCoverage: '80% - 100% Preventive', popularPlan: true },
  { name: 'Aetna PPO', status: 'In-Network (PPO)', estimatedCoverage: '80% - 100% Preventive', popularPlan: true },
  { name: 'Guardian Dental', status: 'In-Network (PPO)', estimatedCoverage: '70% - 90% Preventive', popularPlan: false },
  { name: 'Humana Dental', status: 'Accepted (Out-of-Network)', estimatedCoverage: 'Direct Filing Assistance', popularPlan: false },
  { name: 'Ameritas', status: 'In-Network (PPO)', estimatedCoverage: '80% - 100% Preventive', popularPlan: false },
  { name: 'Principal Financial', status: 'In-Network (PPO)', estimatedCoverage: '80% - 100% Preventive', popularPlan: false }
];
