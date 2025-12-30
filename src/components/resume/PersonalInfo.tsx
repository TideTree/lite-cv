import React from 'react';
import { Input } from '../common/Input';
import { useResumeContext } from '../../contexts/ResumeContext';

export const PersonalInfo: React.FC = () => {
    const { state, updateResumeContent } = useResumeContext();

    const personalInfo = state.resume?.content?.personalInfo || {
        name: '',
        email: '',
        phone: '',
        address: '',
        summary: '',
    };

    const handleChange = (field: string, value: string) => {
        const updatedContent = {
            ...state.resume?.content,
            personalInfo: {
                ...personalInfo,
                [field]: value,
            },
        };
        updateResumeContent(updatedContent);
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Personal Information
                </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Full Name"
                    value={personalInfo.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Enter your full name"
                />

                <Input
                    label="Email Address"
                    type="email"
                    value={personalInfo.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="Enter your email"
                />

                <Input
                    label="Phone Number"
                    type="tel"
                    value={personalInfo.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="Enter your phone number"
                />

                <Input
                    label="Address"
                    value={personalInfo.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    placeholder="Enter your address"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Professional Summary
                </label>
                <textarea
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    rows={4}
                    value={personalInfo.summary}
                    onChange={(e) => handleChange('summary', e.target.value)}
                    placeholder="Write a brief summary of your professional background and goals..."
                />
            </div>
        </div>
    );
};