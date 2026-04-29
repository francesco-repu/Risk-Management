import { createClient } from '@supabase/supabase-js';

// Supabase configuration
// IMPORTANT: Replace these with your actual Supabase credentials
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Database {
  public: {
    Tables: {
      assets: {
        Row: {
          id: string;
          nama: string;
          kategori: string;
          jenis: 'Tangible' | 'Intangible';
          nilai: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          nama: string;
          kategori: string;
          jenis: 'Tangible' | 'Intangible';
          nilai: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          nama?: string;
          kategori?: string;
          jenis?: 'Tangible' | 'Intangible';
          nilai?: number;
          created_at?: string;
        };
      };
      vulnerabilities: {
        Row: {
          id: string;
          nama: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          nama: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          nama?: string;
          created_at?: string;
        };
      };
      vulnerability_assets: {
        Row: {
          vulnerability_id: string;
          asset_id: string;
        };
        Insert: {
          vulnerability_id: string;
          asset_id: string;
        };
        Update: {
          vulnerability_id?: string;
          asset_id?: string;
        };
      };
      threats: {
        Row: {
          id: string;
          nama: string;
          deskripsi: string | null;
          kategori: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          nama: string;
          deskripsi?: string | null;
          kategori?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          nama?: string;
          deskripsi?: string | null;
          kategori?: string | null;
          created_at?: string;
        };
      };
      controls: {
        Row: {
          id: string;
          nama: string;
          deskripsi: string | null;
          jenis: 'Preventive' | 'Detective' | 'Corrective';
          created_at: string;
        };
        Insert: {
          id?: string;
          nama: string;
          deskripsi?: string | null;
          jenis: 'Preventive' | 'Detective' | 'Corrective';
          created_at?: string;
        };
        Update: {
          id?: string;
          nama?: string;
          deskripsi?: string | null;
          jenis?: 'Preventive' | 'Detective' | 'Corrective';
          created_at?: string;
        };
      };
      matrix1_data: {
        Row: {
          vulnerability_id: string;
          asset_id: string;
          value: number;
        };
        Insert: {
          vulnerability_id: string;
          asset_id: string;
          value: number;
        };
        Update: {
          vulnerability_id?: string;
          asset_id?: string;
          value?: number;
        };
      };
      matrix2_data: {
        Row: {
          threat_id: string;
          vulnerability_id: string;
          value: number;
        };
        Insert: {
          threat_id: string;
          vulnerability_id: string;
          value: number;
        };
        Update: {
          threat_id?: string;
          vulnerability_id?: string;
          value?: number;
        };
      };
      matrix3_data: {
        Row: {
          control_id: string;
          threat_id: string;
          value: number;
        };
        Insert: {
          control_id: string;
          threat_id: string;
          value: number;
        };
        Update: {
          control_id?: string;
          threat_id?: string;
          value?: number;
        };
      };
    };
  };
}
