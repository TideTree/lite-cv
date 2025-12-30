import { supabase } from '../services/supabase';

/**
 * Check if Supabase connection is healthy
 * @returns Promise<boolean> - true if connection is healthy
 */
export async function checkSupabaseHealth(): Promise<boolean> {
    try {
        // Try to get the current session (this doesn't require authentication)
        const { data, error } = await supabase.auth.getSession();

        // If we can get session data without error, connection is healthy
        return !error;
    } catch (error) {
        console.error('Supabase health check failed:', error);
        return false;
    }
}

/**
 * Check if database connection is working
 * @returns Promise<boolean> - true if database is accessible
 */
export async function checkDatabaseHealth(): Promise<boolean> {
    try {
        // Try to query the resumes table (this will fail gracefully if not authenticated)
        const { error } = await supabase
            .from('resumes')
            .select('id')
            .limit(1);

        // If there's no error or it's just an auth error, the database is accessible
        return !error || error.message.includes('RLS');
    } catch (error) {
        console.error('Database health check failed:', error);
        return false;
    }
}

/**
 * Get Supabase connection info for debugging
 */
export function getSupabaseInfo() {
    return {
        url: import.meta.env.VITE_SUPABASE_URL || 'Not configured',
        hasAnonKey: !!import.meta.env.VITE_SUPABASE_ANON_KEY,
        clientCreated: !!supabase,
    };
}