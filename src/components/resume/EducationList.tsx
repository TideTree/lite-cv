import React, { useState } from 'react';
import { useResumeContext } from '../../contexts/ResumeContext';
import { Button } from '../common/Button';
import { Input } from '../common/Input';

interface Education {
    id: string;
    institution: string;
    degree: string;
    field: string;
    startDate: string;
    endDate: string;
    current: boolean;
    gpa?: string;
}

export const EducationList: React.FC = () => {
    const { state, updateResumeContent } = useResumeContext();
    const [editingId, setEditingId] = useState<string | null>(null);

    const education: Education[] = state.resume?.content?.education || [];

    const handleAdd = () => {
        const newEducation: Education = {
            id: Date.now().toString(),
            institution: '',
            degree: '',
            field: '',
            startDate: '',
            endDate: '',
            current: false,
            gpa: '',
        };

        const updatedContent = {
            ...state.resume?.content,
            education: [...education, newEducation],
        };
        updateResumeContent(updatedContent);
        setEditingId(newEducation.id);
    };

    const handleUpdate = (id: string, updates: Partial<Education>) => {
        const updatedEducation = education.map(edu =>
            edu.id === id ? { ...edu, ...updates } : edu
        );

        const updatedContent = {
            ...state.resume?.content,
            education: updatedEducation,
        };
        updateResumeContent(updatedContent);
    };

    const handleDelete = (id: string) => {
        const updatedEducation = education.filter(edu => edu.id !== id);
        const updatedContent = {
            ...state.resume?.content,
            education: updatedEducation,
        };
        updateResumeContent(updatedContent);
    };

    const handleMoveUp = (index: number) => {
        if (index === 0) return;
        const newEducation = [...education];
        [newEducation[index], newEducation[index - 1]] = [newEducation[index - 1], newEducation[index]];

        const updatedContent = {
            ...state.resume?.content,
            education: newEducation,
        };
        updateResumeContent(updatedContent);
    };

    const handleMoveDown = (index: number) => {
        if (index === education.length - 1) return;
        const newEducation = [...education];
        [newEducation[index], newEducation[index + 1]] = [newEducation[index + 1], newEducation[index]];

        const updatedContent = {
            ...state.resume?.content,
            education: newEducation,
        };
        updateResumeContent(updatedContent);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-gray-900">
                    Education
                </h3>
                <Button onClick={handleAdd} size="sm">
                    Add Education
                </Button>
            </div>

            {education.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                    No education added yet. Click "Add Education" to get started.
                </div>
            ) : (
                <div className="space-y-4">
                    {education.map((edu, index) => (
                        <div key={edu.id} className="border border-gray-200 rounded-lg p-4">
                            {editingId === edu.id ? (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Institution"
                                            value={edu.institution}
                                            onChange={(e) => handleUpdate(edu.id, { institution: e.target.value })}
                                            placeholder="University or school name"
                                        />
                                        <Input
                                            label="Degree"
                                            value={edu.degree}
                                            onChange={(e) => handleUpdate(edu.id, { degree: e.target.value })}
                                            placeholder="Bachelor's, Master's, etc."
                                        />
                                        <Input
                                            label="Field of Study"
                                            value={edu.field}
                                            onChange={(e) => handleUpdate(edu.id, { field: e.target.value })}
                                            placeholder="Computer Science, Business, etc."
                                        />
                                        <Input
                                            label="GPA (Optional)"
                                            value={edu.gpa || ''}
                                            onChange={(e) => handleUpdate(edu.id, { gpa: e.target.value })}
                                            placeholder="3.8/4.0"
                                        />
                                        <Input
                                            label="Start Date"
                                            type="month"
                                            value={edu.startDate}
                                            onChange={(e) => handleUpdate(edu.id, { startDate: e.target.value })}
                                        />
                                        <div>
                                            <Input
                                                label="End Date"
                                                type="month"
                                                value={edu.endDate}
                                                onChange={(e) => handleUpdate(edu.id, { endDate: e.target.value })}
                                                disabled={edu.current}
                                            />
                                            <label className="flex items-center mt-2">
                                                <input
                                                    type="checkbox"
                                                    checked={edu.current}
                                                    onChange={(e) => handleUpdate(edu.id, {
                                                        current: e.target.checked,
                                                        endDate: e.target.checked ? '' : edu.endDate
                                                    })}
                                                    className="mr-2"
                                                />
                                                <span className="text-sm text-gray-600">Currently enrolled</span>
                                            </label>
                                        </div>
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
                                                {edu.degree || 'Degree'} {edu.field && `in ${edu.field}`}
                                            </h4>
                                            <p className="text-sm text-gray-600">
                                                {edu.institution || 'Institution Name'}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                                            </p>
                                            {edu.gpa && (
                                                <p className="text-sm text-gray-500">
                                                    GPA: {edu.gpa}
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
                                                disabled={index === education.length - 1}
                                                className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                                            >
                                                ↓
                                            </button>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setEditingId(edu.id)}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => handleDelete(edu.id)}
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