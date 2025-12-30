import { supabase } from './supabase';
import { Resume, ResumeInsert, ResumeUpdate } from '../types/database';

export interface ResumeService {
    createResume(resume: ResumeInsert): Promise<Resume>;
    getResume(id: string): Promise<Resume | null>;
    listResumes(): Promise<Resume[]>;
    updateResume(id: string, updates: ResumeUpdate): Promise<Resume>;
    deleteResume(id: string): Promise<void>;
    duplicateResume(id: string): Promise<Resume>;
}

class ResumeServiceImpl implements ResumeService {
    async createResume(resume: ResumeInsert): Promise<Resume> {
        const { data, error } = await supabase
            .from('resumes')
            .insert(resume)
            .select()
            .single();

        if (error) {
            throw new Error(`Failed to create resume: ${error.message}`);
        }

        return data;
    }

    async getResume(id: string): Promise<Resume | null> {
        const { data, error } = await supabase
            .from('resumes')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                return null; // Resume not found
            }
            throw new Error(`Failed to get resume: ${error.message}`);
        }

        return data;
    }

    async listResumes(): Promise<Resume[]> {
        const { data, error } = await supabase
            .from('resumes')
            .select('*')
            .order('updated_at', { ascending: false });

        if (error) {
            throw new Error(`Failed to list resumes: ${error.message}`);
        }

        return data || [];
    }

    async updateResume(id: string, updates: ResumeUpdate): Promise<Resume> {
        const { data, error } = await supabase
            .from('resumes')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) {
            throw new Error(`Failed to update resume: ${error.message}`);
        }

        return data;
    }

    async deleteResume(id: string): Promise<void> {
        const { error } = await supabase
            .from('resumes')
            .delete()
            .eq('id', id);

        if (error) {
            throw new Error(`Failed to delete resume: ${error.message}`);
        }
    }

    async duplicateResume(id: string): Promise<Resume> {
        // First get the original resume
        const original = await this.getResume(id);
        if (!original) {
            throw new Error('Resume not found');
        }

        // Create a copy with new title and without id/timestamps
        const { id: _, created_at, updated_at, ...resumeData } = original;
        const duplicatedResume: ResumeInsert = {
            ...resumeData,
            title: `${original.title} (Copy)`,
        };

        return this.createResume(duplicatedResume);
    }
}

export const resumeService = new ResumeServiceImpl();