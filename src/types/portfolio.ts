export type ProjectCategory =
  | 'All'
  | 'AI & ML'
  | 'Web Development'
  | 'Cloud Computing'
  | 'Other';

export type ProjectStatus = 'Draft Concept' | 'In Progress' | 'Completed';

export interface ProjectEntry {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  fullDetails: string;
  techStack: string[];
  status: ProjectStatus;
  imageUrl: string;
  githubUrl: string;
  liveDemoUrl: string;
}

export type ExperienceStatus = 'Upcoming' | 'Ongoing' | 'Completed';

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  track: string;
  startDate: string;
  endDate: string;
  status: ExperienceStatus;
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
}

export type CertificateCategory =
  | 'AWS'
  | 'Google Cloud'
  | 'Generative AI'
  | 'Programming'
  | 'Web Development'
  | 'Other';

export interface CertificateEntry {
  id: string;
  name: string;
  organization: string;
  issueDate: string;
  category: CertificateCategory;
  assetUrl: string;
  previewImageUrl?: string;
  assetType: 'image' | 'pdf' | 'none';
  verificationUrl: string;
  verified: boolean;
}

export type AchievementCategory =
  | 'Hackathons'
  | 'Technical Events'
  | 'Workshops'
  | 'Developer Conferences'
  | 'Learning Badges'
  | 'Volunteering';

export type AchievementStatus = 'Draft / Planned' | 'Confirmed Completed';

export interface AchievementEntry {
  id: string;
  title: string;
  category: AchievementCategory;
  date: string;
  organizer: string;
  description: string;
  status: AchievementStatus;
  outcome: string;
  imageUrl: string;
}

export interface CommunityEntry {
  id: string;
  organization: string;
  role: string;
  event: string;
  date: string;
  contribution: string;
  confirmed: boolean;
}

export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  yearLabel: string;
  institution: string;
  university: string;
  location: string;
  startYear: string;
  expectedGraduationYear: string;
  academicAchievements: string[];
  relevantCoursework: string[];
}

export interface SkillItem {
  name: string;
  proficiency: string | null; // Displayed only when explicitly configured by the user
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: SkillItem[];
}

export interface ProfileConfig {
  fullName: string;
  shortName: string;
  professionalTitle: string;
  animatedRoles: string[];
  tagline: string;
  heroSummary: string;
  aboutParagraphs: string[];
  careerInterests: string[];
  careerGoal: string;
  availabilityBadgeEnabled: boolean;
  availabilityBadgeText: string;
  profileImageUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  phone: string;
  contactFormEndpoint: string;
}

export interface VerifiedStatsOverrides {
  projectsCompleted: number | null;
  certificationsEarned: number | null;
  hackathonsParticipated: number | null;
  eventsAttended: number | null;
}

export interface ResumeConfig {
  pdfUrl: string;
  fileName: string;
  lastUpdated: string;
  notes: string;
}

export interface PortfolioData {
  profile: ProfileConfig;
  statsOverrides: VerifiedStatsOverrides;
  education: EducationEntry[];
  skillCategories: SkillCategory[];
  projects: ProjectEntry[];
  experiences: ExperienceEntry[];
  certifications: CertificateEntry[];
  achievements: AchievementEntry[];
  community: CommunityEntry[];
  resume: ResumeConfig;
}
