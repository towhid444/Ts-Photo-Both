export interface Profession {
  id: string;
  title: string;
  icon: string;
  promptShort: string;
  promptDetailed: string;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  role?: 'user' | 'admin';
  joinedAt?: string;
}

export interface AppConfig {
  creditCost: number;
  initialCredits: number;
  professions: Profession[];
}
