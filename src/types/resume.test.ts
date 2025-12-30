import { describe, it, expect } from 'vitest';
import type { Resume, PersonalInfo, Experience, Education } from './resume';

describe('Resume Types', () => {
    it('should create a valid PersonalInfo object', () => {
        const personalInfo: PersonalInfo = {
            full_name: 'John Doe',
            email: 'john@example.com',
            phone: '123-456-7890',
            location: 'New York, NY',
            summary: 'Software Engineer',
        };

        expect(personalInfo.full_name).toBe('John Doe');
        expect(personalInfo.email).toBe('john@example.com');
    });

    it('should create a valid Experience object', () => {
        const experience: Experience = {
            id: '1',
            company: 'Tech Corp',
            position: 'Developer',
            start_date: '2020-01-01',
            end_date: '2023-01-01',
            description: 'Built applications',
            order: 0,
        };

        expect(experience.company).toBe('Tech Corp');
        expect(experience.position).toBe('Developer');
    });

    it('should create a valid Education object', () => {
        const education: Education = {
            id: '1',
            school: 'University',
            degree: 'Bachelor',
            field: 'Computer Science',
            start_date: '2016-09-01',
            end_date: '2020-05-01',
            order: 0,
        };

        expect(education.school).toBe('University');
        expect(education.degree).toBe('Bachelor');
    });

    it('should create a valid Resume object', () => {
        const resume: Resume = {
            id: '1',
            user_id: 'user-1',
            title: 'My Resume',
            template_id: 'classic',
            personal_info: {
                full_name: 'John Doe',
                email: 'john@example.com',
                phone: '123-456-7890',
                location: 'New York, NY',
                summary: 'Software Engineer',
            },
            experiences: [],
            education: [],
            skills: ['JavaScript', 'TypeScript'],
            created_at: '2024-01-01T00:00:00Z',
            updated_at: '2024-01-01T00:00:00Z',
        };

        expect(resume.title).toBe('My Resume');
        expect(resume.skills).toHaveLength(2);
    });
});
