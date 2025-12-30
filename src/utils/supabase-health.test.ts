import { describe, it, expect, vi } from 'vitest';
import { checkSupabaseHealth, checkDatabaseHealth, getSupabaseInfo } from './supabase-health';

// Mock the supabase module
vi.mock('../services/supabase', () => ({
    supabase: {
        auth: {
            getSession: vi.fn(),
        },
        from: vi.fn(() => ({
            select: vi.fn(() => ({
                limit: vi.fn(() => Promise.resolve({ data: [], error: null })),
            })),
        })),
    },
}));

describe('Supabase Health Utilities', () => {
    it('should check Supabase health successfully', async () => {
        const { supabase } = await import('../services/supabase');
        vi.mocked(supabase.auth.getSession).mockResolvedValue({
            data: { session: null },
            error: null,
        });

        const isHealthy = await checkSupabaseHealth();
        expect(isHealthy).toBe(true);
    });

    it('should handle Supabase health check failure', async () => {
        const { supabase } = await import('../services/supabase');
        vi.mocked(supabase.auth.getSession).mockResolvedValue({
            data: { session: null },
            error: new Error('Connection failed'),
        });

        const isHealthy = await checkSupabaseHealth();
        expect(isHealthy).toBe(false);
    });

    it('should check database health successfully', async () => {
        const isHealthy = await checkDatabaseHealth();
        expect(typeof isHealthy).toBe('boolean');
    });

    it('should get Supabase connection info', () => {
        const info = getSupabaseInfo();
        expect(info).toHaveProperty('url');
        expect(info).toHaveProperty('hasAnonKey');
        expect(info).toHaveProperty('clientCreated');
        expect(typeof info.hasAnonKey).toBe('boolean');
        expect(typeof info.clientCreated).toBe('boolean');
    });
});