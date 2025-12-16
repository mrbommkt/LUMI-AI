export type Role = 'user' | 'model';
export type Gender = 'male' | 'female';

export interface UserProfile {
  name: string;
  email: string;
  gender: Gender;
  aiName?: string; // The assigned name of the companion
  msgCount?: number;
  isPremium?: boolean;
}

export interface Message {
  id?: string;
  role: Role;
  content: string;
  created_at?: string;
  user_email?: string;
}

export interface SupabaseConfig {
  url: string;
  key: string;
}

export interface GeminiConfig {
  apiKey: string;
}