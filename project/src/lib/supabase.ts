import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  location: string;
  year: number;
  area: string;
  image_url: string;
  images: string[];
  highlights: string[];
  featured: boolean;
  order_index: number;
  created_at: string;
}

export interface Testimonial {
  id: string;
  client_name: string;
  client_title: string;
  message: string;
  rating: number;
  project_type: string;
  image_url?: string;
  featured: boolean;
  order_index: number;
  created_at: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  order_index: number;
  created_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  image_url: string;
  is_principal: boolean;
  order_index: number;
  created_at: string;
}

export interface ContactInquiry {
  name: string;
  email: string;
  phone?: string;
  project_type?: string;
  message: string;
}
