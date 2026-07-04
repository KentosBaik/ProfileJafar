export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  full_name: string;
  nim: string | null;
  title: string | null;
  bio: string | null;
  photo: string | null;
  cv_url: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  github: string | null;
  linkedin: string | null;
  instagram: string | null;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  skill_name: string;
  level: number;
  icon: string | null;
  created_at: string;
}

export interface Portfolio {
  id: string;
  title: string;
  description: string | null;
  image: string | null;
  technology: string | null; // Comma-separated list
  github_link: string | null;
  demo_link: string | null;
  created_at: string;
  updated_at: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string | null;
  image: string | null;
  content: string | null;
  author: string | null;
  created_at: string;
  updated_at: string;
}

export interface Experience {
  id: string;
  company: string | null;
  position: string | null;
  start_date: string | null; // YYYY-MM-DD
  end_date: string | null; // YYYY-MM-DD (null = Present)
  description: string | null;
  created_at: string;
}

export interface Education {
  id: string;
  school: string | null;
  degree: string | null;
  major: string | null;
  start_year: number | null;
  end_year: number | null; // null = Present / Ongoing
  description: string | null;
  created_at: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  title: string | null;
  body: string | null;
  created_at: string;
}

export interface PushSubscription {
  id: string;
  endpoint: string;
  p256dh: string;
  auth: string;
  created_at: string;
}

export interface DashboardStats {
  portfoliosCount: number;
  articlesCount: number;
  contactsCount: number;
  unreadContactsCount: number;
  skillsCount: number;
  experienceCount: number;
  educationCount: number;
  usersCount: number;
}
