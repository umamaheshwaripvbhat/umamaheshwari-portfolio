export interface NavItem {
  id: string;
  label: string;
  href: string;
  part: number;
}

export type ExplorationStatus = 'learning' | 'experimenting' | 'interested';

export interface ExplorationItem {
  id: string;
  topic: string;
  status: ExplorationStatus;
  description: string;
  icon: 'brain' | 'layers' | 'sparkles' | 'code' | 'cpu' | 'smartphone';
  technologies?: string[];
  relatedProject?: string;
}

export interface PhilosophyPrinciple {
  id: string;
  index: string;
  statement: string;
  subtext: string;
}

export interface BuildingCategory {
  id: string;
  title: string;
  shortTag: string;
  whyItInterestsMe: string;
  problemsToSolve: string;
  technologies: string[];
  relatedProject?: string;
}

export interface InteractiveProfileItem {
  id: string;
  label: string;
  value: string;
  detail: string;
  icon: 'graduation' | 'building' | 'calendar' | 'map-pin' | 'compass' | 'sparkles';
}

export interface WorkflowStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface ScopeConfig {
  includedTitle: string;
  includedSubtitle: string;
  includedItems: string[];
  excludedTitle: string;
  excludedSubtitle: string;
  excludedItems: string[];
}

export interface CollaborationMode {
  id: string;
  tierTag: string;
  title: string;
  availability: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'AI & Automation' | 'Systems & Linux' | 'Web & Git' | 'Programming';
  fileUrl: string;
  fileType: 'pdf' | 'image';
  verifyUrl?: string;
}

export interface StudioConfig {
  workflow: {
    tag: string;
    title: string;
    subtitle: string;
    steps: WorkflowStep[];
  };
  scope: {
    tag: string;
    title: string;
    subtitle: string;
    data: ScopeConfig;
  };
  collaboration: {
    tag: string;
    title: string;
    subtitle: string;
    modes: CollaborationMode[];
  };
  faq: {
    tag: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
}

export interface AboutConfig {
  sectionTag: string;
  headline: string;
  headlineHighlight: string;
  introParagraphs: string[];
  profileImage?: string;
  interactiveInfo: InteractiveProfileItem[];
  currentlyExploring: ExplorationItem[];
  philosophy: PhilosophyPrinciple[];
  snapshot: {
    role: string;
    college: string;
    location: string;
    education: string;
    graduation: string;
    interests: string[];
  };
  interestedInBuilding: BuildingCategory[];
}

export interface DeveloperProfile {
  name: string;
  preferredName: string;
  degree: string;
  college: string;
  department: string;
  graduationYear: number;
  location: {
    city: string;
    country: string;
    timezone: string;
    label: string;
  };
  interests: string[];
  status: {
    availableForHire: boolean;
    availabilityBadge: string;
    currentFocus: string;
    currentProject: string;
    responseTime: string;
  };
  hero: {
    preHeadline: string;
    headlineStart: string;
    headlineHighlight: string;
    headlineEnd: string;
    subheadline: string;
    animatedRoles: string[];
    ctaPrimary: {
      label: string;
      href: string;
    };
    ctaSecondary: {
      label: string;
      href: string;
    };
    ctaResume: {
      label: string;
      url?: string;
      isAvailable: boolean;
      fallbackMessage: string;
    };
  };
  about: AboutConfig;
  studio: StudioConfig;
  certificates: CertificateItem[];
  socials: {
    github: string;
    linkedin: string;
    email: string;
    phone: string;
    twitter?: string;
  };
  resumeSummary?: {
    education: { degree: string; institution: string; year: string }[];
    certifications: string[];
    languages: string[];
  };
  plannedProjects: {
    id: string;
    title: string;
    category: string;
    tagline: string;
    tags: string[];
  }[];
}
