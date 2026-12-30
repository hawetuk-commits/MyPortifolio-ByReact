export interface NavLinkItem {
  label: string;
  href: string;
}

export interface InfoCardItem {
  label: string;
  value: string;
}

export interface SkillItem {
  name: string;
  iconClass: string;
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface AcademicDocument {
  title: string;
  description: string;
  pdfUrl: string;
}

export interface SocialLinkItem {
  name: string;
  href: string;
  iconClass: string;
}
