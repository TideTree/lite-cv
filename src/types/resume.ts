// Core resume data types

export interface PersonalInfo {
    full_name: string;
    email: string;
    phone: string;
    location: string;
    summary: string;
}

export interface Experience {
    id: string;
    company: string;
    position: string;
    start_date: string;
    end_date: string | null;
    description: string;
    order: number;
}

export interface Education {
    id: string;
    school: string;
    degree: string;
    field: string;
    start_date: string;
    end_date: string | null;
    order: number;
}

export interface Resume {
    id: string;
    user_id: string;
    title: string;
    template_id: string;
    personal_info: PersonalInfo;
    experiences: Experience[];
    education: Education[];
    skills: string[];
    created_at: string;
    updated_at: string;
}

// User authentication types
export interface User {
    id: string;
    email: string;
    created_at: string;
}

// Service interfaces
export interface AuthService {
    signUp(email: string, password: string): Promise<User>;
    signIn(email: string, password: string): Promise<User>;
    signOut(): Promise<void>;
    getCurrentUser(): Promise<User | null>;
}

export interface ResumeService {
    createResume(data: Partial<Resume>): Promise<Resume>;
    getResume(id: string): Promise<Resume>;
    listResumes(): Promise<Resume[]>;
    updateResume(id: string, data: Partial<Resume>): Promise<Resume>;
    deleteResume(id: string): Promise<void>;
    duplicateResume(id: string): Promise<Resume>;
}

export interface PDFService {
    exportToPDF(resume: Resume, template: string): Promise<Blob>;
    downloadPDF(blob: Blob, filename: string): void;
}
