// Generated from the Supabase database (public schema) on 2026-12-14.
// Re-generate after changing the database so TypeScript knows the new tables and columns.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  __InternalSupabase: {
    PostgrestVersion: '17.1';
  };
  public: {
    Tables: {
      game_results: {
        Row: {
          category: string;
          created_at: string;
          id: number;
          language: string;
          score: number;
          total: number;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          category: string;
          created_at?: string;
          id?: never;
          language: string;
          score: number;
          total: number;
          user_id?: string;
        };
        Update: {
          category?: string;
          created_at?: string;
          id?: never;
          language?: string;
          score?: number;
          total?: number;
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
