import { supabase } from './supabase';
import type { User, AuthService } from '../types/resume';

/**
 * Authentication service implementation using Supabase Auth
 * Handles user registration, login, logout, and session management
 */
class AuthServiceImpl implements AuthService {
    /**
     * Register a new user with email and password
     * @param email - User's email address
     * @param password - User's password
     * @returns Promise<User> - The created user object
     * @throws Error if registration fails
     */
    async signUp(email: string, password: string): Promise<User> {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
        });

        if (error) {
            throw new Error(`Registration failed: ${error.message}`);
        }

        if (!data.user) {
            throw new Error('Registration failed: No user data returned');
        }

        return {
            id: data.user.id,
            email: data.user.email || email,
            created_at: data.user.created_at,
        };
    }

    /**
     * Sign in an existing user with email and password
     * @param email - User's email address
     * @param password - User's password
     * @returns Promise<User> - The authenticated user object
     * @throws Error if login fails
     */
    async signIn(email: string, password: string): Promise<User> {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            throw new Error(`Login failed: ${error.message}`);
        }

        if (!data.user) {
            throw new Error('Login failed: No user data returned');
        }

        return {
            id: data.user.id,
            email: data.user.email || email,
            created_at: data.user.created_at,
        };
    }

    /**
     * Sign out the current user
     * Clears the session and JWT token
     * @returns Promise<void>
     * @throws Error if logout fails
     */
    async signOut(): Promise<void> {
        const { error } = await supabase.auth.signOut();

        if (error) {
            throw new Error(`Logout failed: ${error.message}`);
        }
    }

    /**
     * Get the currently authenticated user
     * @returns Promise<User | null> - The current user or null if not authenticated
     */
    async getCurrentUser(): Promise<User | null> {
        const { data, error } = await supabase.auth.getUser();

        if (error) {
            console.error('Error getting current user:', error.message);
            return null;
        }

        if (!data.user) {
            return null;
        }

        return {
            id: data.user.id,
            email: data.user.email || '',
            created_at: data.user.created_at,
        };
    }

    /**
     * Get the current session
     * @returns Promise<Session | null> - The current session or null
     */
    async getSession() {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
            console.error('Error getting session:', error.message);
            return null;
        }

        return data.session;
    }

    /**
     * Listen for authentication state changes
     * @param callback - Function to call when auth state changes
     * @returns Unsubscribe function
     */
    onAuthStateChange(callback: (event: string, session: any) => void) {
        const { data: { subscription } } = supabase.auth.onAuthStateChange(callback);
        return () => subscription.unsubscribe();
    }

    /**
     * Check if user is currently authenticated
     * @returns Promise<boolean> - True if user is authenticated
     */
    async isAuthenticated(): Promise<boolean> {
        const user = await this.getCurrentUser();
        return user !== null;
    }

    /**
     * Refresh the current session
     * @returns Promise<Session | null> - The refreshed session or null
     */
    async refreshSession() {
        const { data, error } = await supabase.auth.refreshSession();

        if (error) {
            console.error('Error refreshing session:', error.message);
            return null;
        }

        return data.session;
    }
}

// Export singleton instance
export const authService = new AuthServiceImpl();

// Export class for testing
export { AuthServiceImpl };

// Helper functions for common auth operations
export const auth = {
    /**
     * Quick check if user is logged in
     */
    isLoggedIn: () => authService.isAuthenticated(),

    /**
     * Get current user ID
     */
    getCurrentUserId: async (): Promise<string | null> => {
        const user = await authService.getCurrentUser();
        return user?.id || null;
    },

    /**
     * Get current user email
     */
    getCurrentUserEmail: async (): Promise<string | null> => {
        const user = await authService.getCurrentUser();
        return user?.email || null;
    },

    /**
     * Sign out and redirect (for use in components)
     */
    signOutAndRedirect: async (redirectTo?: string) => {
        await authService.signOut();
        if (redirectTo) {
            window.location.href = redirectTo;
        }
    },
};