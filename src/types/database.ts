// Database types generated from Supabase schema

export interface Database {
    public: {
        Tables: {
            resumes: {
                Row: {
                    id: string;
                    user_id: string;
                    title: string;
                    template_id: string;
                    personal_info: Json;
                    experiences: Json;
                    education: Json;
                    skills: Json;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    title: string;
                    template_id?: string;
                    personal_info?: Json;
                    experiences?: Json;
                    education?: Json;
                    skills?: Json;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    title?: string;
                    template_id?: string;
                    personal_info?: Json;
                    experiences?: Json;
                    education?: Json;
                    skills?: Json;
                    created_at?: string;
                    updated_at?: string;
                };
            };
        };
        Views: {
            [_ in never]: never;
        };
        Functions: {
            [_ in never]: never;
        };
        Enums: {
            [_ in never]: never;
        };
    };
}

type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];