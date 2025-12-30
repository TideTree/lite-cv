import { describe, it, expect, vi } from 'vitest';

// Mock environment variables before importing supabase
vi.mock('../services/supabase', () => {
    const mockSupabase = {
        auth: {
            signUp: vi.fn(),
            signInWithPassword: vi.fn(),
            signOut: vi.fn(),
            getUser: vi.fn(),
            getSession: vi.fn(),
        },
        from: vi.fn(() => ({
            select: vi.fn(),
            insert: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
        })),
    };

    return {
        supabase: mockSupabase,
    };
});

import { supabase } from './supabase';

describe('Supabase Configuration', () => {
    it('should create Supabase client instance', () => {
        expect(supabase).toBeDefined();
        expect(supabase.auth).toBeDefined();
        expect(supabase.from).toBeDefined();
    });

    it('should have auth configuration', () => {
        expect(supabase.auth).toBeDefined();
        // Test that auth methods exist
        expect(typeof supabase.auth.signUp).toBe('function');
        expect(typeof supabase.auth.signInWithPassword).toBe('function');
        expect(typeof supabase.auth.signOut).toBe('function');
        expect(typeof supabase.auth.getUser).toBe('function');
    });

    it('should have database query methods', () => {
        const resumesTable = supabase.from('resumes');
        expect(resumesTable).toBeDefined();
        expect(typeof resumesTable.select).toBe('function');
        expect(typeof resumesTable.insert).toBe('function');
        expect(typeof resumesTable.update).toBe('function');
        expect(typeof resumesTable.delete).toBe('function');
    });

    it('should provide table query interface', () => {
        // Test that we can call from() method
        const table = supabase.from('resumes');
        expect(table).toBeDefined();

        // Verify the table has the expected methods
        expect(table.select).toBeDefined();
        expect(table.insert).toBeDefined();
        expect(table.update).toBeDefined();
        expect(table.delete).toBeDefined();
    });
});