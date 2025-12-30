import React, { useState } from 'react';
import { useResumeContext } from '../../contexts/ResumeContext';
import { Button } from '../common/Button';

export const SkillsList: React.FC = () => {
    const { state, updateResumeContent } = useResumeContext();
    const [newSkill, setNewSkill] = useState('');

    const skills: string[] = state.resume?.content?.skills || [];

    const handleAdd = () => {
        if (!newSkill.trim()) return;

        const updatedContent = {
            ...state.resume?.content,
            skills: [...skills, newSkill.trim()],
        };
        updateResumeContent(updatedContent);
        setNewSkill('');
    };

    const handleDelete = (index: number) => {
        const updatedSkills = skills.filter((_, i) => i !== index);
        const updatedContent = {
            ...state.resume?.content,
            skills: updatedSkills,
        };
        updateResumeContent(updatedContent);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAdd();
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Skills
                </h3>
            </div>

            <div className="flex space-x-2">
                <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Add a skill (e.g., JavaScript, Project Management)"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                <Button onClick={handleAdd} disabled={!newSkill.trim()}>
                    Add
                </Button>
            </div>

            {skills.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                    No skills added yet. Add your first skill above.
                </div>
            ) : (
                <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                        {skills.length} skill{skills.length !== 1 ? 's' : ''} added
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((skill, index) => (
                            <div
                                key={index}
                                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                            >
                                <span>{skill}</span>
                                <button
                                    onClick={() => handleDelete(index)}
                                    className="ml-2 text-blue-600 hover:text-blue-800"
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">
                    Skill Categories
                </h4>
                <div className="text-sm text-gray-600 space-y-1">
                    <p><strong>Technical:</strong> Programming languages, software, tools</p>
                    <p><strong>Soft Skills:</strong> Communication, leadership, problem-solving</p>
                    <p><strong>Languages:</strong> English (Native), Spanish (Fluent)</p>
                    <p><strong>Certifications:</strong> AWS Certified, PMP, etc.</p>
                </div>
            </div>
        </div>
    );
};