export enum EventType {
  INTERNAL = 'In-College',
  EXTERNAL = 'Inter-College'
}

export enum EventStatus {
  WINNER = 'Winner',
  RUNNER_UP = 'Runner Up',
  PARTICIPANT = 'Participant'
}

export interface EventParticipation {
  id: string;
  name: string;
  date: string;
  type: EventType;
  status: EventStatus;
}

export interface TestScore {
  testName: string;
  score: number; // Percentage
  classAverage: number;
}

export interface SkillMetric {
  subject: string;
  A: number; // Student Score (0-100)
  B: number; // Class Average (0-100)
  fullMark: number;
}

export enum AchievementType {
  HONOR = 'Honor',
  CERTIFICATION = 'Certification',
  LEADERSHIP = 'Leadership'
}

export interface Achievement {
  id: string;
  title: string;
  category: AchievementType;
  issuer: string;
  date: string;
  description?: string;
}

export interface SocialLinks {
  linkedin?: string;
  github?: string;
  portfolio?: string;
  instagram?: string;
}

export interface PersonalDetails {
  dob: string;
  bloodGroup: string;
  admissionCategory: 'Management' | 'Counselling';
  scholarship: boolean;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  guardian: {
    name: string;
    relation: string;
    phone: string;
  };
  emergencyContact: string;
  socials: SocialLinks;
}

export interface Student {
  id: string;
  registerNumber: string;
  name: string;
  photoUrl: string;
  batch: string;
  attendance: number;
  gpa: number;
  email: string;
  phone: string;
  academicTrend: TestScore[];
  skills: SkillMetric[];
  events: EventParticipation[];
  achievements: Achievement[];
  personalDetails: PersonalDetails;
}