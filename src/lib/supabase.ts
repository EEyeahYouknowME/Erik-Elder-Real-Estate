import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      chat_conversations: {
        Row: {
          id: string;
          session_id: string;
          visitor_name: string | null;
          visitor_email: string | null;
          visitor_phone: string | null;
          lead_status: 'browsing' | 'interested' | 'qualified' | 'contacted';
          qualification_data: Record<string, any>;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          session_id: string;
          visitor_name?: string | null;
          visitor_email?: string | null;
          visitor_phone?: string | null;
          lead_status?: 'browsing' | 'interested' | 'qualified' | 'contacted';
          qualification_data?: Record<string, any>;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string;
          visitor_name?: string | null;
          visitor_email?: string | null;
          visitor_phone?: string | null;
          lead_status?: 'browsing' | 'interested' | 'qualified' | 'contacted';
          qualification_data?: Record<string, any>;
          created_at?: string;
          updated_at?: string;
        };
      };
      chat_messages: {
        Row: {
          id: string;
          conversation_id: string;
          message: string;
          sender: 'user' | 'agent';
          metadata: Record<string, any>;
          created_at: string;
        };
        Insert: {
          id?: string;
          conversation_id: string;
          message: string;
          sender: 'user' | 'agent';
          metadata?: Record<string, any>;
          created_at?: string;
        };
        Update: {
          id?: string;
          conversation_id?: string;
          message?: string;
          sender?: 'user' | 'agent';
          metadata?: Record<string, any>;
          created_at?: string;
        };
      };
    };
  };
};
