import React from 'react';

interface ResumeData {
    personalInfo: {
        name: string;
        email: string;
        phone: string;
        address: string;
        summary: string;
    };
    experience: Array<{
        company: string;
        position: string;
        startDate: string;
        endDate: string;
        current: boolean;
        description: string;
    }>;
    education: Array<{
        institution: string;
        degree: string;
        field: string;
        startDate: string;
        endDate: string;
        current: boolean;
        gpa?: string;
    }>;
    skills: string[];
}

interface ModernTemplateProps {
    data: ResumeData;
}

export const ModernTemplate: React.FC<ModernTemplateProps> = ({ data }) => {
    const formatDate = (dateString: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    };

    return (
        <div className="max-w-4xl mx-auto bg-white shadow-lg" style={{ minHeight: '11in' }}>
            {/* Header */}
            <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8">
                <h1 className="text-4xl font-light mb-2">
                    {data.personalInfo.name || 'Your Name'}
                </h1>
                <div className="flex flex-wrap gap-4 text-blue-100">
                    {data.personalInfo.email && (
                        <span className="flex items-center">
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                            </svg>
                            {data.personalInfo.email}
                        </span>
                    )}
                    {data.personalInfo.phone && (
                        <span className="flex items-center">
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                            {data.personalInfo.phone}
                        </span>
                    )}
                    {data.personalInfo.address && (
                        <span className="flex items-center">
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            {data.personalInfo.address}
                        </span>
                    )}
                </div>
            </header>

            <div className="p-8">
                {/* Professional Summary */}
                {data.personalInfo.summary && (
                    <section className="mb-8">
                        <h2 className="text-2xl font-light text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                            Professional Summary
                        </h2>
                        <p className="text-gray-700 leading-relaxed text-lg">
                            {data.personalInfo.summary}
                        </p>
                    </section>
                )}

                {/* Experience */}
                {data.experience && data.experience.length > 0 && (
                    <section className="mb-8">
                        <h2 className="text-2xl font-light text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                            Experience
                        </h2>
                        <div className="space-y-6">
                            {data.experience.map((exp, index) => (
                                <div key={index} className="relative pl-6">
                                    <div className="absolute left-0 top-2 w-3 h-3 bg-blue-600 rounded-full"></div>
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-800">
                                                {exp.position || 'Position Title'}
                                            </h3>
                                            <p className="text-blue-600 font-medium">
                                                {exp.company || 'Company Name'}
                                            </p>
                                        </div>
                                        <div className="text-right text-gray-500 bg-gray-100 px-3 py-1 rounded">
                                            <p className="text-sm">
                                                {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                                            </p>
                                        </div>
                                    </div>
                                    {exp.description && (
                                        <p className="text-gray-700 leading-relaxed">
                                            {exp.description}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {data.education && data.education.length > 0 && (
                    <section className="mb-8">
                        <h2 className="text-2xl font-light text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                            Education
                        </h2>
                        <div className="space-y-4">
                            {data.education.map((edu, index) => (
                                <div key={index} className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-800">
                                            {edu.degree} {edu.field && `in ${edu.field}`}
                                        </h3>
                                        <p className="text-blue-600">
                                            {edu.institution}
                                        </p>
                                        {edu.gpa && (
                                            <p className="text-gray-600 text-sm">
                                                GPA: {edu.gpa}
                                            </p>
                                        )}
                                    </div>
                                    <div className="text-right text-gray-500 bg-gray-100 px-3 py-1 rounded">
                                        <p className="text-sm">
                                            {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills */}
                {data.skills && data.skills.length > 0 && (
                    <section className="mb-8">
                        <h2 className="text-2xl font-light text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                            Skills
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {data.skills.map((skill, index) => (
                                <span
                                    key={index}
                                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};