import { describe, it, expect, vi, beforeEach } from 'vitest';
import { resumeService } from './resume';
import { supabase } from './supabase';

// Mock Supabase
vi.mock('./supabase', () => ({
    supabase: {
        from: vi.fn(() => ({
            insert: vi.fn(() => ({
                select: vi.fn(() => ({
                    single: vi.fn(),
                })),
            })),
            select: vi.fn(() => ({
                eq: vi.fn(() => ({
                    single: vi.fn(),
                })),
                order: vi.fn(() => ({})),
            })),
            update: vi.fn(() => ({
                eq: vi.fn(() => ({
                    select: vi.fn(() => ({
                        single: vi.fn(),
                    })),
                })),
            })),
            delete: vi.fn(() => ({
                eq: vi.fn(),
            })),
        })),
    },
}));

describe('ResumeService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('createResume', () => {
        it('should create a resume successfully', async () => {
            const mockResume = {
                id: '123',
                title: 'Test Resume',
                content: {},
                user_id: 'user123',
                created_at: '2023-01-01',
                updated_at: '2023-01-01',
            };

            const mockInsert = vi.fn(() => ({
                select: vi.fn(() => ({
                    single: vi.fn().mockResolvedValue({ data: mockResume, error: null }),
                })),
            }));

            vi.mocked(supabase.from).mockReturnValue({
                insert: mockInsert,
            } as any);

            const result = await resumeService.createResume({
                title: 'Test Resume',
                content: {},
                user_id: 'user123',
            });

            expect(result).toEqual(mockResume);
            expect(supabase.from).toHaveBeenCalledWith('resumes');
        });

        it('should throw error when creation fails', async () => {
            const mockInsert = vi.fn(() => ({
                select: vi.fn(() => ({
                    single: vi.fn().mockResolvedValue({
                        data: null,
                        error: { message: 'Creation failed' }
                    }),
                })),
            }));

            vi.mocked(supabase.from).mockReturnValue({
                insert: mockInsert,
            } as any);

            await expect(resumeService.createResume({
                title: 'Test Resume',
                content: {},
                user_id: 'user123',
            })).rejects.toThrow('Failed to create resume: Creation failed');
        });
    });

    describe('getResume', () => {
        it('should get a resume successfully', async () => {
            const mockResume = {
                id: '123',
                title: 'Test Resume',
                content: {},
                user_id: 'user123',
                created_at: '2023-01-01',
                updated_at: '2023-01-01',
            };

            const mockSelect = vi.fn(() => ({
                eq: vi.fn(() => ({
                    single: vi.fn().mockResolvedValue({ data: mockResume, error: null }),
                })),
            }));

            vi.mocked(supabase.from).mockReturnValue({
                select: mockSelect,
            } as any);

            const result = await resumeService.getResume('123');

            expect(result).toEqual(mockResume);
        });

        it('should return null when resume not found', async () => {
            const mockSelect = vi.fn(() => ({
                eq: vi.fn(() => ({
                    single: vi.fn().mockResolvedValue({
                        data: null,
                        error: { code: 'PGRST116' }
                    }),
                })),
            }));

            vi.mocked(supabase.from).mockReturnValue({
                select: mockSelect,
            } as any);

            const result = await resumeService.getResume('123');

            expect(result).toBeNull();
        });
    });

    describe('listResumes', () => {
        it('should list resumes successfully', async () => {
            const mockResumes = [
                {
                    id: '123',
                    title: 'Resume 1',
                    content: {},
                    user_id: 'user123',
                    created_at: '2023-01-01',
                    updated_at: '2023-01-01',
                },
                {
                    id: '456',
                    title: 'Resume 2',
                    content: {},
                    user_id: 'user123',
                    created_at: '2023-01-02',
                    updated_at: '2023-01-02',
                },
            ];

            const mockSelect = vi.fn(() => ({
                order: vi.fn().mockResolvedValue({ data: mockResumes, error: null }),
            }));

            vi.mocked(supabase.from).mockReturnValue({
                select: mockSelect,
            } as any);

            const result = await resumeService.listResumes();

            expect(result).toEqual(mockResumes);
        });
    });

    describe('updateResume', () => {
        it('should update a resume successfully', async () => {
            const mockResume = {
                id: '123',
                title: 'Updated Resume',
                content: {},
                user_id: 'user123',
                created_at: '2023-01-01',
                updated_at: '2023-01-01',
            };

            const mockUpdate = vi.fn(() => ({
                eq: vi.fn(() => ({
                    select: vi.fn(() => ({
                        single: vi.fn().mockResolvedValue({ data: mockResume, error: null }),
                    })),
                })),
            }));

            vi.mocked(supabase.from).mockReturnValue({
                update: mockUpdate,
            } as any);

            const result = await resumeService.updateResume('123', { title: 'Updated Resume' });

            expect(result).toEqual(mockResume);
        });
    });

    describe('deleteResume', () => {
        it('should delete a resume successfully', async () => {
            const mockDelete = vi.fn(() => ({
                eq: vi.fn().mockResolvedValue({ error: null }),
            }));

            vi.mocked(supabase.from).mockReturnValue({
                delete: mockDelete,
            } as any);

            await expect(resumeService.deleteResume('123')).resolves.not.toThrow();
        });
    });

    describe('duplicateResume', () => {
        it('should duplicate a resume successfully', async () => {
            const originalResume = {
                id: '123',
                title: 'Original Resume',
                content: { name: 'John Doe' },
                user_id: 'user123',
                created_at: '2023-01-01',
                updated_at: '2023-01-01',
            };

            const duplicatedResume = {
                id: '456',
                title: 'Original Resume (Copy)',
                content: { name: 'John Doe' },
                user_id: 'user123',
                created_at: '2023-01-02',
                updated_at: '2023-01-02',
            };

            // Mock getResume
            const mockSelect = vi.fn(() => ({
                eq: vi.fn(() => ({
                    single: vi.fn().mockResolvedValue({ data: originalResume, error: null }),
                })),
            }));

            // Mock createResume
            const mockInsert = vi.fn(() => ({
                select: vi.fn(() => ({
                    single: vi.fn().mockResolvedValue({ data: duplicatedResume, error: null }),
                })),
            }));

            vi.mocked(supabase.from).mockReturnValue({
                select: mockSelect,
                insert: mockInsert,
            } as any);

            const result = await resumeService.duplicateResume('123');

            expect(result).toEqual(duplicatedResume);
        });
    });
});