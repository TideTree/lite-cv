import React, { useState, useEffect } from 'react';
import { Resume } from '../../types/database';
import { resumeService } from '../../services/resume';
import { authService } from '../../services/auth';
import { ResumeCard } from './ResumeCard';
import { CreateResumeButton } from './CreateResumeButton';
import { ConfirmModal } from '../common/Modal';
import { useToast } from '../common/Toast';

interface ResumeListProps {
    onEditResume: (id: string) => void;
}

export const ResumeList: React.FC<ResumeListProps> = ({ onEditResume }) => {
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; resumeId: string | null }>({
        isOpen: false,
        resumeId: null,
    });
    const { showToast } = useToast();

    useEffect(() => {
        loadResumes();
    }, []);

    const loadResumes = async () => {
        try {
            setLoading(true);
            const data = await resumeService.listResumes();
            setResumes(data);
            setError(null);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to load resumes';
            setError(errorMessage);
            showToast(errorMessage, 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateResume = async () => {
        try {
            setCreating(true);
            const currentUser = await authService.getCurrentUser();
            if (!currentUser) {
                throw new Error('User not authenticated');
            }

            const newResume = await resumeService.createResume({
                title: 'Untitled Resume',
                content: {
                    personalInfo: {
                        name: '',
                        email: currentUser.email || '',
                        phone: '',
                        address: '',
                        summary: '',
                    },
                    experience: [],
                    education: [],
                    skills: [],
                },
                user_id: currentUser.id,
            });

            showToast('Resume created successfully!', 'success');
            onEditResume(newResume.id);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to create resume';
            setError(errorMessage);
            showToast(errorMessage, 'error');
        } finally {
            setCreating(false);
        }
    };

    const handleDeleteResume = (id: string) => {
        setDeleteModal({ isOpen: true, resumeId: id });
    };

    const confirmDelete = async () => {
        if (!deleteModal.resumeId) return;

        try {
            await resumeService.deleteResume(deleteModal.resumeId);
            setResumes(resumes.filter(resume => resume.id !== deleteModal.resumeId));
            showToast('Resume deleted successfully', 'success');
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to delete resume';
            showToast(errorMessage, 'error');
        }
    };

    const handleDuplicateResume = async (id: string) => {
        try {
            const duplicated = await resumeService.duplicateResume(id);
            setResumes([duplicated, ...resumes]);
            showToast('Resume duplicated successfully!', 'success');
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to duplicate resume';
            showToast(errorMessage, 'error');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-12">
                <div className="text-red-600 mb-4">{error}</div>
                <button
                    onClick={loadResumes}
                    className="text-blue-600 hover:text-blue-800"
                >
                    Try again
                </button>
            </div>
        );
    }

    return (
        <>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-900">My Resumes</h2>
                    <span className="text-sm text-gray-500">
                        {resumes.length} resume{resumes.length !== 1 ? 's' : ''}
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <CreateResumeButton
                        onClick={handleCreateResume}
                        loading={creating}
                    />

                    {resumes.map((resume) => (
                        <ResumeCard
                            key={resume.id}
                            resume={resume}
                            onEdit={onEditResume}
                            onDelete={handleDeleteResume}
                            onDuplicate={handleDuplicateResume}
                        />
                    ))}
                </div>

                {resumes.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500">
                            No resumes yet. Create your first resume to get started!
                        </p>
                    </div>
                )}
            </div>

            <ConfirmModal
                isOpen={deleteModal.isOpen}
                onClose={() => setDeleteModal({ isOpen: false, resumeId: null })}
                onConfirm={confirmDelete}
                title="Delete Resume"
                message="Are you sure you want to delete this resume? This action cannot be undone."
                confirmText="Delete"
                cancelText="Cancel"
                variant="danger"
            />
        </>
    );
};