import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as fc from 'fast-check';

// Feature: resume-builder, Property 1: 用户注册创建账户

// Mock Supabase before importing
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

import { AuthServiceImpl } from './auth';
import { supabase } from './supabase';

describe('Authentication Property Tests', () => {
    let authService: AuthServiceImpl;

    beforeEach(() => {
        vi.clearAllMocks();
        authService = new AuthServiceImpl();
    });

    describe('Property 1: 用户注册创建账户', () => {
        it('should create account for any valid email and password combination', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.emailAddress(),
                    fc.string({ minLength: 8, maxLength: 128 }), // Valid password
                    async (email, password) => {
                        // Mock successful registration
                        const mockUser = {
                            id: fc.sample(fc.uuid(), 1)[0],
                            email: email,
                            created_at: new Date().toISOString(),
                        };

                        vi.mocked(supabase.auth.signUp).mockResolvedValue({
                            data: { user: mockUser },
                            error: null,
                        });

                        // Test registration
                        const result = await authService.signUp(email, password);

                        // Verify the service was called with correct parameters
                        expect(supabase.auth.signUp).toHaveBeenCalledWith({
                            email,
                            password,
                        });

                        // Verify the result matches expected user structure
                        expect(result).toEqual({
                            id: mockUser.id,
                            email: mockUser.email,
                            created_at: mockUser.created_at,
                        });

                        // Verify result has required properties
                        expect(result.id).toBeDefined();
                        expect(result.email).toBe(email);
                        expect(result.created_at).toBeDefined();
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('should handle registration errors consistently', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.emailAddress(),
                    fc.string({ minLength: 1, maxLength: 128 }),
                    fc.string({ minLength: 1, maxLength: 100 }), // Error message
                    async (email, password, errorMessage) => {
                        // Mock registration failure
                        vi.mocked(supabase.auth.signUp).mockResolvedValue({
                            data: { user: null },
                            error: { message: errorMessage },
                        });

                        // Test that registration throws error
                        await expect(authService.signUp(email, password)).rejects.toThrow(
                            `Registration failed: ${errorMessage}`
                        );

                        // Verify the service was called
                        expect(supabase.auth.signUp).toHaveBeenCalledWith({
                            email,
                            password,
                        });
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    describe('Property 2: 登录成功授予访问权限', () => {
        it('should grant access for any valid credentials', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.emailAddress(),
                    fc.string({ minLength: 1, maxLength: 128 }),
                    async (email, password) => {
                        // Mock successful login
                        const mockUser = {
                            id: fc.sample(fc.uuid(), 1)[0],
                            email: email,
                            created_at: new Date().toISOString(),
                        };

                        vi.mocked(supabase.auth.signInWithPassword).mockResolvedValue({
                            data: { user: mockUser },
                            error: null,
                        });

                        // Test login
                        const result = await authService.signIn(email, password);

                        // Verify the service was called with correct parameters
                        expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
                            email,
                            password,
                        });

                        // Verify the result grants access (returns user)
                        expect(result).toEqual({
                            id: mockUser.id,
                            email: mockUser.email,
                            created_at: mockUser.created_at,
                        });

                        // Verify user has access token equivalent (user object)
                        expect(result.id).toBeDefined();
                        expect(result.email).toBe(email);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    describe('Property 3: 登出清除会话', () => {
        it('should clear session for any authenticated user', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.constant(null), // No parameters needed for signOut
                    async () => {
                        // Mock successful logout
                        vi.mocked(supabase.auth.signOut).mockResolvedValue({
                            error: null,
                        });

                        // Test logout
                        await expect(authService.signOut()).resolves.not.toThrow();

                        // Verify the service was called
                        expect(supabase.auth.signOut).toHaveBeenCalled();

                        // After signOut, session should be cleared (no error means success)
                        // The actual session clearing is handled by Supabase internally
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('should handle logout errors consistently', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.string({ minLength: 1, maxLength: 100 }), // Error message
                    async (errorMessage) => {
                        // Mock logout failure
                        vi.mocked(supabase.auth.signOut).mockResolvedValue({
                            error: { message: errorMessage },
                        });

                        // Test that logout throws error
                        await expect(authService.signOut()).rejects.toThrow(
                            `Logout failed: ${errorMessage}`
                        );

                        // Verify the service was called
                        expect(supabase.auth.signOut).toHaveBeenCalled();
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    describe('Property 4: 无效凭证返回错误', () => {
        it('should return error for any invalid credentials', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.emailAddress(),
                    fc.string({ minLength: 1, maxLength: 128 }),
                    fc.string({ minLength: 1, maxLength: 100 }), // Error message
                    async (email, password, errorMessage) => {
                        // Mock login failure with invalid credentials
                        vi.mocked(supabase.auth.signInWithPassword).mockResolvedValue({
                            data: { user: null },
                            error: { message: errorMessage },
                        });

                        // Test that login with invalid credentials throws error
                        await expect(authService.signIn(email, password)).rejects.toThrow(
                            `Login failed: ${errorMessage}`
                        );

                        // Verify the service was called with the credentials
                        expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
                            email,
                            password,
                        });
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('should consistently reject empty or malformed credentials', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.oneof(
                        fc.constant(''), // Empty email
                        fc.string({ minLength: 1, maxLength: 10 }).filter(s => !s.includes('@')), // Invalid email
                    ),
                    fc.oneof(
                        fc.constant(''), // Empty password
                        fc.string({ minLength: 1, maxLength: 3 }), // Too short password
                    ),
                    async (email, password) => {
                        // Mock authentication failure for invalid input
                        vi.mocked(supabase.auth.signInWithPassword).mockResolvedValue({
                            data: { user: null },
                            error: { message: 'Invalid credentials' },
                        });

                        // Test that malformed credentials are rejected
                        await expect(authService.signIn(email, password)).rejects.toThrow(
                            'Login failed: Invalid credentials'
                        );
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    describe('Property 5: 会话状态一致性', () => {
        it('should consistently report authentication status', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.boolean(), // Whether user is authenticated
                    async (isAuthenticated) => {
                        if (isAuthenticated) {
                            // Mock authenticated user
                            const mockUser = {
                                id: fc.sample(fc.uuid(), 1)[0],
                                email: fc.sample(fc.emailAddress(), 1)[0],
                                created_at: new Date().toISOString(),
                            };

                            vi.mocked(supabase.auth.getUser).mockResolvedValue({
                                data: { user: mockUser },
                                error: null,
                            });

                            // Test authentication status
                            const user = await authService.getCurrentUser();
                            const authStatus = await authService.isAuthenticated();

                            expect(user).not.toBeNull();
                            expect(authStatus).toBe(true);
                            expect(user?.id).toBe(mockUser.id);
                            expect(user?.email).toBe(mockUser.email);
                        } else {
                            // Mock unauthenticated user
                            vi.mocked(supabase.auth.getUser).mockResolvedValue({
                                data: { user: null },
                                error: null,
                            });

                            // Test authentication status
                            const user = await authService.getCurrentUser();
                            const authStatus = await authService.isAuthenticated();

                            expect(user).toBeNull();
                            expect(authStatus).toBe(false);
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });
    });
});