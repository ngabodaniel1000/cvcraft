export interface UserProfile {
  email: string;
  fullName: string;
  role: string;
  avatarUrl?: string;
  isPremium: boolean;
  subscriptionPlan: 'Free' | 'Premium';
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  bulletPoints: string[];
}

export interface ResumeData {
  id: string;
  title: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  jobTitle: string;
  summary: string;
  skills: string[];
  education: EducationItem[];
  experience: ExperienceItem[];
  achievements: string[];
  templateId: string;
  themeColor: string;
  fontFamily: string;
  language: 'en' | 'fr' | 'sw' | 'rw';
  atsScore?: number;
}

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: 'Applied' | 'Interview' | 'Offer' | 'Rejected';
  date: string;
  notes?: string;
}

export interface CoverLetterData {
  companyName: string;
  jobTitle: string;
  jobDescription: string;
  recipientName?: string;
  letterText?: string;
}

export interface ATSAnalysisResult {
  score: number;
  missingKeywords: string[];
  skillGaps: string[];
  improvements: string[];
}

export interface OnboardingSlide {
  id: number;
  title: string;
  description: string;
  illustration: string;
}
