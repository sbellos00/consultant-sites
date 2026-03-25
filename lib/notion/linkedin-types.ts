// =====================================
// LINKEDIN DATA TYPES (from Notion scrape)
// =====================================

// JSON string field structures (need parsing)

export interface LinkedInExperience {
  companyId: string | null;
  companyUrn: string | null;
  companyLink1: string | null;
  companyName: string;
  companySize: string | null;
  companyWebsite: string | null;
  companyIndustry: string | null;
  logo: string | null;
  title: string;
  jobDescription: string;
  jobStartedOn: string; // "2-2025" format
  jobEndedOn: string | null;
  jobLocation: string | null;
  jobStillWorking: boolean;
  jobLocationCountry: string | null;
  employmentType: string | null;
}

export interface LinkedInEducation {
  companyId: string | null;
  companyUrn: string | null;
  companyLink1: string | null;
  logo: string | null;
  title: string; // Institution name
  subtitle: string | null; // Degree and field
  period: {
    startedOn: { year: number };
    endedOn: { year: number };
  };
}

export interface LinkedInRecommendation {
  name: string;
  subtitle: string; // Recommender's title
  date: string; // "May 2, 2025"
  context: string; // Relationship description
  description: string; // The actual testimonial text
  urn: string;
  url: string; // Recommender's LinkedIn URL
}

export interface LinkedInSkill {
  title: string;
}

export interface LinkedInPublication {
  title: string;
  source: string;
  summary: string;
  url: string;
}

export interface LinkedInCertificate {
  name: string;
  startedOn: { year: number; month: number; day: number | null };
  authority: string;
  company_id: string;
  url: string;
}

export interface LinkedInLanguage {
  name: string;
  proficiency: string;
}

// Raw record from Notion (JSON fields are strings)
export interface LinkedInRecordRaw {
  // Notion page ID
  id: string;

  // Core identity
  Name: string;
  "First Name": string;
  "Last Name": string;
  headline: string;
  addressWithCountry: string;

  // Current role
  "Job Title": string;
  "Company Name": string;
  "Company Cleaned Name": string;
  "Company Description": string;
  "Company Industry": string;
  "Company Linkedin Id Url": string;
  "Company Profile Picture": string;
  companyWebsite: string;
  "Title Description": string;
  "Months In Position": number;
  currentJobDuration: string;
  jobStartedOn: string;
  "Current Positions Count": number;

  // Profile content
  about: string;
  Summary: string;

  // Images
  "Profile Image Url": string;
  profilePicHighQuality: string;

  // URLs
  "Linkedin Id Url": string;
  linkedinPublicUrl: string;
  "Sales Navigator Profile Url": string;

  // Contact
  email: string;
  mobileNumber: string;

  // Stats
  totalExperienceYears: number;
  firstRoleYear: number;
  totalRecommendationsReceived: number;
  totalRecommendationsGiven: number;

  // Flags (Notion checkbox values as strings)
  isPremium: string;
  isCreator: string;
  isJobSeeker: string;
  isRetired: string;

  // JSON strings (need parsing)
  experiences: string;
  educations: string;
  recommendationsReceived: string;
  recommendations: string;
  skills: string;
  publications: string;
  licenseAndCertificates: string;
  languages: string;
  volunteerAndAwards: string;
  patents: string;
  updates: string;
  creatorWebsite: string;
}

// Parsed record with typed arrays
export interface LinkedInRecord {
  // Notion page ID
  id: string;

  // Core identity
  name: string;
  firstName: string;
  lastName: string;
  headline: string;
  location: string;

  // Current role
  jobTitle: string;
  companyName: string;
  companyCleanedName: string;
  companyDescription: string;
  companyIndustry: string;
  companyLinkedinUrl: string;
  companyProfilePicture: string;
  companyWebsite: string;
  titleDescription: string;
  monthsInPosition: number;
  currentJobDuration: string;
  jobStartedOn: string;
  currentPositionsCount: number;

  // Profile content
  about: string;
  summary: string;

  // Images
  profileImageUrl: string;
  profilePicHighQuality: string;

  // URLs
  linkedinIdUrl: string;
  linkedinPublicUrl: string;
  salesNavigatorUrl: string;

  // Contact
  email: string;
  phone: string;

  // Stats
  totalExperienceYears: number;
  firstRoleYear: number;
  totalRecommendationsReceived: number;
  totalRecommendationsGiven: number;

  // Flags
  isPremium: boolean;
  isCreator: boolean;
  isJobSeeker: boolean;
  isRetired: boolean;

  // Parsed arrays
  experiences: LinkedInExperience[];
  educations: LinkedInEducation[];
  recommendationsReceived: LinkedInRecommendation[];
  skills: LinkedInSkill[];
  publications: LinkedInPublication[];
  certificates: LinkedInCertificate[];
  languages: LinkedInLanguage[];
}

// Generation status for tracking
export type GenerationStatus = "pending" | "processing" | "complete" | "error";
