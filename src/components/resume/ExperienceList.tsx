import React, { useState } from 'react';
import { useResumeContext } from '../../contexts/ResumeContext';
import { Button } from '../common/Button';
import { Input } from '../common/Input';

interface Experience {
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
}

export const ExperienceList: React.FC = () => {
    const { state, updateResumeContent } = useResumeContext();
    const [editingId, setEditingId] = useState<string | null>(null);

    const experiences: Experience[] = state.resume?.content?.experience || [];

    const handleAdd = () => {
        const newExperience: Experience = {
            id: Date.now().toString(),
            company: '',
            position: '',
            startDate: '',
            endDate: '',
            current: false,
            description: '',
        };

        const updatedContent = {
            ...state.resume?.content,
            experience: [...experiences, newExperience],
        };
        updateResumeContent(updatedContent);
        setEditingId(newExperience.id);
    };

    const handleUpdate = (id: string, updates: Partial<Experience>) => {
        const updatedExperiences = experiences.map(exp =>
            exp.id === id ? { ...exp, ...updates } : exp
        );

        const updatedContent = {
            ...state.resume?.content,
            experience: updatedExperiences,
        };
        updateResumeContent(updatedContent);
    };

    const handleDelete = (id: string) => {
        const updatedExperiences = experiences.filter(exp => exp.id !== id);
        const updatedContent = {
            ...state.resume?.content,
            experience: updatedExperiences,
        };
        updateResumeContent(updatedContent);
    };

    const handleMoveUp = (index: number) => {
        if (index === 0) return;
        const newExperiences = [...experiences];
        [newExperiences[index], newExperiences[index - 1]] = [newExperiences[index - 1], newExperiences[index]];

        const updatedContent = {
            ...state.resume?.content,
            experience: newExperiences,
        };
        updateResumeContent(updatedContent);
    };

    const handleMoveDown = (index: number) => {
        if (index === experiences.length - 1) return;
        const newExperiences = [...experiences];
        [newExperiences[index], newExperiences[index + 1]] = [newExperiences[index + 1], newExperiences[index]];

        const updatedContent = {
            ...state.resume?.content,
            experience: newExperiences,
        };
        updateResumeContent(updatedContent);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-gray-900">
                    Work Experience
                </h3>
                <Button onClick={handleAdd} size="sm">
                    Add Experience
                </Button>
            </div>

            {experiences.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                    No work experience added yet. Click "Add Experience" to get started.
                </div>
            ) : (
                <div className="space-y-4">
                    {experiences.map((experience, index) => (
                        <div key={experience.id} className="border border-gray-200 rounded-lg p-4">
                            {editingId === experience.id ? (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Company"
                                            value={experience.company}
                                            onChange={(e) => handleUpdate(experience.id, { company: e.target.value })}
                                            placeholder="Company name"
                                        />
                                        <Input
                                            label="Position"
                                            value={experience.position}
                                            onChange={(e) => handleUpdate(experience.id, { position: e.target.value })}
                                            placeholder="Job title"
                                        />
                                        <Input
                                            label="Start Date"
                                            type="month"
                                            value={experience.startDate}
                                            onChange={(e) => handleUpdate(experience.id, { startDate: e.target.value })}
                                        />
                                        <div>
                                            <Input
                                                label="End Date"
                                                type="month"
                                                value={experience.endDate}
                                                onChange={(e) => handleUpdate(experience.id, { endDate: e.target.value })}
                                                disabled={experience.current}
                                            />
                                            <label className="flex items-center mt-2">
                                                <input
                                                    type="checkbox"
                                                    checked={experience.current}
                                                    onChange={(e) => handleUpdate(experience.id, {
                                                        current: e.target.checked,
                                                        endDate: e.target.checked ? '' : experience.endDate
                                                    })}
                                                    className="mr-2"
                                                />
                                                <span className="text-sm text-gray-600">Current position</span>
                                            </label>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Description
                                        </label>
                                        <textarea
                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            rows={3}
                                            value={experience.description}
                                            onChange={(e) => handleUpdate(experience.id, { description: e.target.value })}
                                            placeholder="Describe your responsibilities and achievements..."
                                        />
                                    </div>
                                    <div className="flex justify-end space-x-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setEditingId(null)}
                                        >
                                            Done
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-900">
                                                {experience.position || 'Untitled Position'}
                                            </h4>
                                            <p className="text-sm text-gray-600">
                                                {experience.company || 'Company Name'}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {experience.startDate} - {experience.current ? 'Present' : experience.endDate}
                                            </p>
                                            {experience.description && (
                                                <p className="text-sm text-gray-700 mt-2">
                                                    {experience.description}
                                                </p>
                                            )}
                                        </div>
                                        <div className="flex items-center space-x-1 ml-4">
                                            <button
                                                onClick={() => handleMoveUp(index)}
                                                disabled={index === 0}
                                                className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                                            >
                                                ↑
                                            </button>
                                            <button
                                                onClick={() => handleMoveDown(index)}
                                                disabled={index === experiences.length - 1}
                                                className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                                            >
                                                ↓
                                            </button>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setEditingId(experience.id)}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => handleDelete(experience.id)}
                                                className="text-red-600 border-red-300 hover:bg-red-50"
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};