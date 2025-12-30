import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock Supabase before importing the auth service
vi.mock('./supabase', () => ({
    supabase: {
        auth: {
            signUp: vi.fn(),
            signInWithPassword: vi.fn(),
            signOut: vi.fn(),
            getUser: vi.fn(),
            getSession: vi.fn(),
            onAuthStateChange: vi.fn(),
            refreshSession: vi.fn(),
        },
    },
}));

import { AuthServiceImpl, authService, auth } from './auth';
import { supabase } from './supabase';

describe('AuthService', () => {
    let authServiceInstance: AuthServiceImpl;

    beforeEach(() => {
        vi.clearAllMocks();
        authServiceInstance = new AuthServiceImpl();
    });

    describe('signUp', () => {
        it('should successfully register a new user', async () => {
            const mockUser = {
                id: 'user-123',
                email: 'test@example.com',
                created_at: '2024-01-01T00:00:00Z',
            };

            vi.mocked(supabase.auth.signUp).mockResolvedValue({
                data: { user: mockUser },
                error: null,
            });

            const result = await authServiceInstance.signUp('test@example.com', 'password123');

            expect(supabase.auth.signUp).toHaveBeenCalledWith({
                email: 'test@example.com',
                password: 'password123',
            });
            expect(result).toEqual({
                id: 'user-123',
                email: 'test@example.com',
                created_at: '2024-01-01T00:00:00Z',
            });
        });

        it('should throw error when registration fails', async () => {
            vi.mocked(supabase.auth.signUp).mockResolvedValue({
                data: { user: null },
                error: { message: 'Email already exists' },
            });

            await expect(
                authServiceInstance.signUp('test@example.com', 'password123')
            ).rejects.toThrow('Registration failed: Email already exists');
        });

        it('should throw error when no user data is returned', async () => {
            vi.mocked(supabase.auth.signUp).mockResolvedValue({
                data: { user: null },
                error: null,
            });

            await expect(
                authServiceInstance.signUp('test@example.com', 'password123')
            ).rejects.toThrow('Registration failed: No user data returned');
        });
    });

    describe('signIn', () => {
        it('should successfully sign in a user', async () => {
            const mockUser = {
                id: 'user-123',
                email: 'test@example.com',
                created_at: '2024-01-01T00:00:00Z',
            };

            vi.mocked(supabase.auth.signInWithPassword).mockResolvedValue({
                data: { user: mockUser },
                error: null,
            });

            const result = await authServiceInstance.signIn('test@example.com', 'password123');

            expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
                email: 'test@example.com',
                password: 'password123',
            });
            expect(result).toEqual({
                id: 'user-123',
                email: 'test@example.com',
                created_at: '2024-01-01T00:00:00Z',
            });
        });

        it('should throw error when login fails', async () => {
            vi.mocked(supabase.auth.signInWithPassword).mockResolvedValue({
                data: { user: null },
                error: { message: 'Invalid credentials' },
            });

            await expect(
                authServiceInstance.signIn('test@example.com', 'wrongpassword')
            ).rejects.toThrow('Login failed: Invalid credentials');
        });
    });

    describe('signOut', () => {
        it('should successfully sign out', async () => {
            vi.mocked(supabase.auth.signOut).mockResolvedValue({
                error: null,
            });

            await expect(authServiceInstance.signOut()).resolves.not.toThrow();
            expect(supabase.auth.signOut).toHaveBeenCalled();
        });

        it('should throw error when logout fails', async () => {
            vi.mocked(supabase.auth.signOut).mockResolvedValue({
                error: { message: 'Network error' },
            });

            await expect(authServiceInstance.signOut()).rejects.toThrow('Logout failed: Network error');
        });
    });

    describe('getCurrentUser', () => {
        it('should return current user when authenticated', async () => {
            const mockUser = {
                id: 'user-123',
                email: 'test@example.com',
                created_at: '2024-01-01T00:00:00Z',
            };

            vi.mocked(supabase.auth.getUser).mockResolvedValue({
                data: { user: mockUser },
                error: null,
            });

            const result = await authServiceInstance.getCurrentUser();

            expect(result).toEqual({
                id: 'user-123',
                email: 'test@example.com',
                created_at: '2024-01-01T00:00:00Z',
            });
        });

        it('should return null when not authenticated', async () => {
            vi.mocked(supabase.auth.getUser).mockResolvedValue({
                data: { user: null },
                error: null,
            });

            const result = await authServiceInstance.getCurrentUser();
            expect(result).toBeNull();
        });

        it('should return null when there is an error', async () => {
            vi.mocked(supabase.auth.getUser).mockResolvedValue({
                data: { user: null },
                error: { message: 'Session expired' },
            });

            const result = await authServiceInstance.getCurrentUser();
            expect(result).toBeNull();
        });
    });

    describe('isAuthenticated', () => {
        it('should return true when user is authenticated', async () => {
            const mockUser = {
                id: 'user-123',
                email: 'test@example.com',
                created_at: '2024-01-01T00:00:00Z',
            };

            vi.mocked(supabase.auth.getUser).mockResolvedValue({
                data: { user: mockUser },
                error: null,
            });

            const result = await authServiceInstance.isAuthenticated();
            expect(result).toBe(true);
        });

        it('should return false when user is not authenticated', async () => {
            vi.mocked(supabase.auth.getUser).mockResolvedValue({
                data: { user: null },
                error: null,
            });

            const result = await authServiceInstance.isAuthenticated();
            expect(result).toBe(false);
        });
    });

    describe('helper functions', () => {
        describe('auth.getCurrentUserId', () => {
            it('should return user ID when authenticated', async () => {
                const mockUser = {
                    id: 'user-123',
                    email: 'test@example.com',
                    created_at: '2024-01-01T00:00:00Z',
                };

                vi.mocked(supabase.auth.getUser).mockResolvedValue({
                    data: { user: mockUser },
                    error: null,
                });

                const result = await auth.getCurrentUserId();
                expect(result).toBe('user-123');
            });

            it('should return null when not authenticated', async () => {
                vi.mocked(supabase.auth.getUser).mockResolvedValue({
                    data: { user: null },
                    error: null,
                });

                const result = await auth.getCurrentUserId();
                expect(result).toBeNull();
            });
        });

        describe('auth.getCurrentUserEmail', () => {
            it('should return user email when authenticated', async () => {
                const mockUser = {
                    id: 'user-123',
                    email: 'test@example.com',
                    created_at: '2024-01-01T00:00:00Z',
                };

                vi.mocked(supabase.auth.getUser).mockResolvedValue({
                    data: { user: mockUser },
                    error: null,
                });

                const result = await auth.getCurrentUserEmail();
                expect(result).toBe('test@example.com');
            });
        });
    });
});