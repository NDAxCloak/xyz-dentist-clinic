export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  durationMinutes: number;
  suitableFor: string;
  whatToExpect: string[];
}

export interface VisitStepItem {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  ticketBadge: string;
  bulletPoints: string[];
}

export interface SmileCaseItem {
  id: string;
  title: string;
  category: string;
  patientAgeGroup: string;
  timeframe: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImgUrl: string;
  afterImgUrl: string;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  patientSince: string;
  rating: number;
  treatmentType: string;
  quote: string;
  highlightText: string;
}

export interface DifferentiatorItem {
  id: string;
  iconName: string;
  title: string;
  description: string;
  highlightTag: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Insurance' | 'Comfort' | 'Care' | 'Emergency';
}

export interface InsuranceItem {
  name: string;
  status: 'In-Network (PPO)' | 'Accepted (Out-of-Network)' | 'Direct Filing Available';
  estimatedCoverage: string;
  popularPlan: boolean;
}

export interface BookingFormData {
  visitType: string;
  preferredDate: string;
  preferredTimeOfDay: 'morning' | 'afternoon' | 'any';
  fullName: string;
  email: string;
  phone: string;
  isNewPatient: boolean;
  insuranceProvider: string;
  notesOrAnxieties?: string;
}

export interface AppointmentTicketConfirmation {
  ticketNumber: string;
  patientName: string;
  visitType: string;
  date: string;
  timeOfDay: string;
  doctorName: string;
  location: string;
  qrCodeSeed: string;
}
