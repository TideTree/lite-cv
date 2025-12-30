import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ResumeProvider, useResumeContext } from '../../contexts/ResumeContext';
import { resumeService } from '../../services/resume';
import { PersonalInfo } from './PersonalInfo';
import { ExperienceList } from './ExperienceList';
import { EducationList } from './EducationList';
import { SkillsList } from './SkillsList';
import { ResumePreview } from './ResumePreview';
import { Button } from '../common/Button';
import { Input } from '../common/Input';

const ResumeEditorContent: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { state, dispatch, updateResumeTitle } = useResumeContext();
    const [activeTab, setActiveTab] = useState('personal');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (id) {
            loadResume(id);
        }
    }, [id]);

    const loadResume = async (resumeId: string) => {
        try {
            dispatch({ type: 'SET_LOADING', payload: true });
            const resume = await resumeService.getResume(resumeId);
            if (resume) {
                dispatch({ type: 'SET_RESUME', payload: resume });
            } else {
                dispatch({ type: 'SET_ERROR', payload: 'Resume not found' });
            }
        } catch (error) {
            dispatch({
                type: 'SET_ERROR',
                payload: error instanceof Error ? error.message : 'Failed to load resume'
            });
        }
    };

    const handleSave = async () => {
        if (!state.resume || !id) return;

        try {
            setSaving(true);
            await resumeService.updateResume(id, {
                title: state.resume.title,
                content: state.resume.content,
            });
            dispatch({ type: 'SET_DIRTY', payload: false });
        } catch (error) {
            dispatch({
                type: 'SET_ERROR',
                payload: error instanceof Error ? error.message : 'Failed to save resume'
            });
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        if (state.isDirty) {
            if (window.confirm('You have unsaved changes. Are you sure you want to leave?')) {
                navigate('/dashboard');
            }
        } else {
            navigate('/dashboard');
        }
    };

    const tabs = [
        { id: 'personal', label: 'Personal Info' },
        { id: 'experience', label: 'Experience' },
        { id: 'education', label: 'Education' },
        { id: 'skills', label: 'Skills' },
    ];

    if (state.isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (state.error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="text-red-600 mb-4">{state.error}</div>
                    <Button onClick={() => navigate('/dashboard')}>
                        Back to Dashboard
                    </Button>
                </div>
            </div>
        );
    }

    if (!state.resume) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <div className="flex-1 max-w-md">
                            <Input
                                value={state.resume.title}
                                onChange={(e) => updateResumeTitle(e.target.value)}
                                className="text-lg font-semibold"
                                placeholder="Resume Title"
                            />
                        </div>
                        <div className="flex items-center space-x-4">
                            {state.isDirty && (
                                <span className="text-sm text-orange-600">
                                    Unsaved changes
                                </span>
                            )}
                            <Button
                                variant="outline"
                                onClick={handleCancel}
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleSave}
                                loading={saving}
                                disabled={saving || !state.isDirty}
                            >
                                {saving ? 'Saving...' : 'Save'}
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Editor Panel */}
                    <div className="bg-white rounded-lg shadow">
                        {/* Tabs */}
                        <div className="border-b border-gray-200">
                            <nav className="-mb-px flex space-x-8 px-6">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab.id
                                                ? 'border-blue-500 text-blue-600'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        {/* Tab Content */}
                        <div className="p-6">
                            {activeTab === 'personal' && <PersonalInfo />}
                            {activeTab === 'experience' && <ExperienceList />}
                            {activeTab === 'education' && <EducationList />}
                            {activeTab === 'skills' && <SkillsList />}
                        </div>
                    </div>

                    {/* Preview Panel */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">
                                Preview
                            </h3>
                            <ResumePreview />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const ResumeEditor: React.FC = () => {
    return (
        <ResumeProvider>
            <ResumeEditorContent />
        </ResumeProvider>
    );
};