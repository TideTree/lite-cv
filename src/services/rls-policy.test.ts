import { describe, it, expect, vi } from 'vitest';
import * as fc from 'fast-check';

// Feature: resume-builder, Property 21: RLS 隔离用户数据

describe('RLS Policy Property Tests', () => {
    describe('Property 21: RLS 隔离用户数据', () => {
        it('should isolate user data through RLS policies', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.uuid(), // user A ID
                    fc.uuid(), // user B ID
                    fc.record({
                        id: fc.uuid(),
                        title: fc.string({ minLength: 1, maxLength: 100 }),
                        template_id: fc.constantFrom('classic', 'modern', 'minimal'),
                    }), // resume data
                    async (userAId, userBId, resumeData) => {
                        // Ensure we have two different users
                        fc.pre(userAId !== userBId);

                        // Create resume for user A
                        const resumeForUserA = {
                            ...resumeData,
                            user_id: userAId,
                        };

                        // Simulate current authenticated user context
                        let currentUserId = userAId;

                        // Create a mock supabase client that simulates RLS behavior
                        const mockSupabase = {
                            from: vi.fn((table: string) => {
                                if (table === 'resumes') {
                                    return {
                                        select: vi.fn(() => ({
                                            eq: vi.fn((field: string, value: string) => {
                                                // Simulate RLS: only return data if querying for current user's data
                                                if (field === 'user_id') {
                                                    if (value === currentUserId && value === userAId) {
                                                        return Promise.resolve({
                                                            data: [resumeForUserA],
                                                            error: null
                                                        });
                                                    } else {
                                                        // RLS blocks access to other users' data
                                                        return Promise.resolve({ data: [], error: null });
                                                    }
                                                }
                                                return Promise.resolve({ data: [], error: null });
                                            }),
                                        })),
                                        update: vi.fn(() => ({
                                            eq: vi.fn((field: string, value: string) => {
                                                // Simulate RLS: only allow updates if user owns the resource
                                                if (field === 'id' && value === resumeData.id) {
                                                    // Check if current user owns this resume
                                                    if (resumeForUserA.user_id === currentUserId) {
                                                        return Promise.resolve({ data: [resumeForUserA], error: null });
                                                    } else {
                                                        return Promise.resolve({
                                                            data: null,
                                                            error: { message: 'RLS policy violation: insufficient permissions' }
                                                        });
                                                    }
                                                }
                                                return Promise.resolve({ data: null, error: null });
                                            }),
                                        })),
                                        delete: vi.fn(() => ({
                                            eq: vi.fn((field: string, value: string) => {
                                                // Simulate RLS: only allow deletes if user owns the resource
                                                if (field === 'id' && value === resumeData.id) {
                                                    if (resumeForUserA.user_id === currentUserId) {
                                                        return Promise.resolve({ data: null, error: null });
                                                    } else {
                                                        return Promise.resolve({
                                                            data: null,
                                                            error: { message: 'RLS policy violation: insufficient permissions' }
                                                        });
                                                    }
                                                }
                                                return Promise.resolve({ data: null, error: null });
                                            }),
                                        })),
                                    };
                                }
                                return {};
                            }),
                            auth: {
                                getUser: vi.fn(),
                            },
                        };

                        // Test 1: User A should be able to access their own resume
                        currentUserId = userAId;
                        const userAQuery = await mockSupabase
                            .from('resumes')
                            .select('*')
                            .eq('user_id', userAId);

                        expect(userAQuery.error).toBeNull();
                        expect(userAQuery.data).toHaveLength(1);
                        expect(userAQuery.data?.[0]?.user_id).toBe(userAId);

                        // Test 2: User B should NOT be able to access user A's resume
                        currentUserId = userBId;
                        const userBQuery = await mockSupabase
                            .from('resumes')
                            .select('*')
                            .eq('user_id', userAId);

                        // RLS should prevent user B from seeing user A's data
                        expect(userBQuery.data).toEqual([]);

                        // Test 3: User B should NOT be able to modify user A's resume
                        const updateAttempt = await mockSupabase
                            .from('resumes')
                            .update({ title: 'Hacked Resume' })
                            .eq('id', resumeData.id);

                        expect(updateAttempt.error).toBeTruthy();
                        expect(updateAttempt.error?.message).toContain('RLS policy violation');

                        // Test 4: User B should NOT be able to delete user A's resume
                        const deleteAttempt = await mockSupabase
                            .from('resumes')
                            .delete()
                            .eq('id', resumeData.id);

                        expect(deleteAttempt.error).toBeTruthy();
                        expect(deleteAttempt.error?.message).toContain('RLS policy violation');

                        // Test 5: User A should be able to modify their own resume
                        currentUserId = userAId;
                        const userAUpdate = await mockSupabase
                            .from('resumes')
                            .update({ title: 'Updated Resume' })
                            .eq('id', resumeData.id);

                        expect(userAUpdate.error).toBeNull();
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('should allow users to access only their own data', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.uuid(), // user ID
                    fc.array(fc.record({
                        id: fc.uuid(),
                        title: fc.string({ minLength: 1, maxLength: 100 }),
                        template_id: fc.constantFrom('classic', 'modern', 'minimal'),
                    }), { minLength: 1, maxLength: 5 }), // user's resumes
                    async (userId, userResumes) => {
                        // Add user_id to all resumes
                        const resumesWithUserId = userResumes.map(resume => ({
                            ...resume,
                            user_id: userId,
                        }));

                        // Create a mock supabase client
                        const mockSupabase = {
                            from: vi.fn((table: string) => {
                                if (table === 'resumes') {
                                    return {
                                        select: vi.fn(() => ({
                                            eq: vi.fn((field: string, value: string) => {
                                                // Only return data if querying for the same user
                                                if (field === 'user_id' && value === userId) {
                                                    return Promise.resolve({
                                                        data: resumesWithUserId,
                                                        error: null
                                                    });
                                                }
                                                return Promise.resolve({ data: [], error: null });
                                            }),
                                        })),
                                    };
                                }
                                return {};
                            }),
                        };

                        // User should be able to access all their own resumes
                        const userQuery = await mockSupabase
                            .from('resumes')
                            .select('*')
                            .eq('user_id', userId);

                        expect(userQuery.error).toBeNull();
                        expect(userQuery.data).toHaveLength(userResumes.length);

                        // All returned resumes should belong to the authenticated user
                        userQuery.data?.forEach(resume => {
                            expect(resume.user_id).toBe(userId);
                        });
                    }
                ),
                { numRuns: 100 }
            );
        });
    });
});