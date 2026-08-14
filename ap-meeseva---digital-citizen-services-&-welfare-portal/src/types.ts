export type SupportedLanguage = 'te' | 'en' | 'hi';

export type TextSize = 'sm' | 'base' | 'lg' | 'xl';

export interface LocalizedString {
  te: string;
  en: string;
  hi: string;
}

export type CitizenCategory =
  | 'farmer'
  | 'woman'
  | 'senior'
  | 'student'
  | 'worker'
  | 'disability'
  | 'family'
  | 'rural'
  | 'general';

export type NeedCategory =
  | 'financial'
  | 'housing'
  | 'agriculture'
  | 'education'
  | 'health'
  | 'employment'
  | 'women_child'
  | 'senior_citizen'
  | 'disability_support'
  | 'certificates'
  | 'land_property'
  | 'police';

export type DepartmentId =
  | 'revenue'
  | 'civil_supplies'
  | 'agriculture'
  | 'social_welfare'
  | 'health_family_welfare'
  | 'energy'
  | 'registration_stamps'
  | 'municipal_admin'
  | 'police'
  | 'panchayat_raj';

export interface ServiceOrScheme {
  id: string;
  name: LocalizedString;
  category: NeedCategory;
  department: DepartmentId | LocalizedString | string;
  targetAudience: CitizenCategory[];
  isScheme: boolean; // true = Welfare Scheme, false = Certificate/Govt Service
  badge?: LocalizedString;
  benefitAmount?: LocalizedString;
  fee: number; // in INR (0 for free welfare)
  processingTime: LocalizedString;
  
  // High-level plain explanations
  shortSummary: LocalizedString;
  simpleExplanation: LocalizedString; // for Simple Language Mode & Senior Mode
  officialDescription: LocalizedString;
  
  // Core citizen questions
  whoIsItFor: LocalizedString;
  whatBenefit?: LocalizedString;
  whatBenefitWillIGet?: LocalizedString;
  eligibilityCriteria: LocalizedString[];
  documentsRequired: LocalizedString[];
  whereCanIApply: LocalizedString;
  howToApplySteps?: LocalizedString[];
  applicationSteps?: LocalizedString[];
  keywords?: string[];

  // Spoken voice text (tailored specifically for clear natural audio)
  voiceNarration: LocalizedString;
}

export interface ApplicationRecord {
  id: string; // e.g. "AP-INC-2026-84912"
  serviceId: string;
  applicantName: string;
  aadhaarNumber: string;
  mobileNumber: string;
  district: string;
  mandal: string;
  village: string;
  status: 'SUBMITTED' | 'DOCS_VERIFIED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'CERTIFICATE_ISSUED';
  currentStepIndex: number; // 0 to 4
  submittedAt: string;
  updatedAt: string;
  timeline: {
    title: LocalizedString;
    description: LocalizedString;
    date: string;
    completed: boolean;
    current?: boolean;
  }[];
  uploadedDocs: string[];
  certificateUrl?: string;
  feedback?: string;
}

export interface MeeSevaCenter {
  id: string;
  name: LocalizedString;
  centerCode: string;
  district: string;
  mandal: string;
  villageTown: string;
  address: string;
  pincode: string;
  operatorName: string;
  phoneNumber: string;
  workingHours: LocalizedString;
  distanceKm?: number;
  availableServices: string[];
  googleMapsUrl: string;
  latitude: number;
  longitude: number;
}

export interface GrievanceRecord {
  grievanceId: string; // e.g. "SPN-2026-9041"
  citizenName: string;
  phone: string;
  department: string;
  district: string;
  subject: string;
  description: string;
  status: 'REGISTERED' | 'ASSIGNED_TO_OFFICER' | 'IN_PROGRESS' | 'RESOLVED';
  submittedDate: string;
  resolutionNote?: string;
}

export interface UserEligibilityAnswers {
  whoAreYou: CitizenCategory | '';
  whatHelp: NeedCategory | '';
  annualIncome: 'under_1lakh' | '1_to_2_5lakh' | 'above_2_5lakh' | '';
  landHoldingAcres: 'none' | 'under_5acres' | 'above_5acres' | '';
  ageGroup: 'under_18' | '18_to_45' | '45_to_60' | 'above_60' | '';
  hasWhiteRationCard: boolean;
  socialCategory: 'SC' | 'ST' | 'BC' | 'Minority' | 'OC' | '';
}

export interface AccessibilitySettings {
  seniorMode: boolean;
  simpleLanguageMode: boolean;
  textSize: TextSize;
  highContrast: boolean;
  voiceGuidance: boolean;
  speechRate: number; // 0.8 to 1.2
  liveCursor: boolean;
  liveCursorDelay: number; // element dwell time in seconds (2 to 6)
  liveCursorSectionTimeout: number; // section dwell time in seconds (e.g. 60 for 1 minute)
  liveCursorVoiceTrigger: boolean;
  liveCursorSpeakLabel: boolean;
}

export interface APLeader {
  id: string;
  name: LocalizedString;
  designation: LocalizedString;
  photoUrl: string;
  portfolio: LocalizedString;
  message: LocalizedString;
  badge?: LocalizedString;
}

export interface DistrictRepresentative {
  id: string;
  district: string;
  type: 'MLA' | 'MP';
  name: LocalizedString;
  constituency: LocalizedString;
  photoUrl: string;
  party: string;
  phone: string;
  email?: string;
  address: LocalizedString;
}
