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

interface ClassicTemplateProps {
    data: ResumeData;
}

export const ClassicTemplate: React.FC<ClassicTemplateProps> = ({ data }) => {
    const formatDate = (dateString: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    };

    return (
        <div className="max-w-4xl mx-auto bg-white p-8 shadow-lg" style={{ minHeight: '11in' }}>
            {/* Header */}
            <header className="text-center border-b-2 border-gray-800 pb-4 mb-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    {data.personalInfo.name || 'Your Name'}
                </h1>
                <div className="text-gray-600 space-y-1">
                    {data.personalInfo.email && (
                        <p>{data.personalInfo.email}</p>
                    )}
                    <div className="flex justify-center space-x-4">
                        {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
                        {data.personalInfo.address && <span>{data.personalInfo.address}</span>}
                    </div>
                </div>
            </header>

            {/* Professional Summary */}
            {data.personalInfo.summary && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-3 border-b border-gray-300">
                        PROFESSIONAL SUMMARY
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        {data.personalInfo.summary}
                    </p>
                </section>
            )}

            {/* Experience */}
            {data.experience && data.experience.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-3 border-b border-gray-300">
                        PROFESSIONAL EXPERIENCE
                    </h2>
                    <div className="space-y-4">
                        {data.experience.map((exp, index) => (
                            <div key={index}>
                                <div className="flex justify-between items-start mb-1">
                                    <div>
                                        <h3 className="font-bold text-gray-800">
                                            {exp.position || 'Position Title'}
                                        </h3>
                                        <p className="text-gray-600 font-medium">
                                            {exp.company || 'Company Name'}
                                        </p>
                                    </div>
                                    <div className="text-right text-gray-600">
                                        <p>
                                            {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                                        </p>
                                    </div>
                                </div>
                                {exp.description && (
                                    <p className="text-gray-700 mt-2 leading-relaxed">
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
                <section className="mb-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-3 border-b border-gray-300">
                        EDUCATION
                    </h2>
                    <div className="space-y-3">
                        {data.education.map((edu, index) => (
                            <div key={index} className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-gray-800">
                                        {edu.degree} {edu.field && `in ${edu.field}`}
                                    </h3>
                                    <p className="text-gray-600">
                                        {edu.institution}
                                    </p>
                                    {edu.gpa && (
                                        <p className="text-gray-600 text-sm">
                                            GPA: {edu.gpa}
                                        </p>
                                    )}
                                </div>
                                <div className="text-right text-gray-600">
                                    <p>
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
                <section className="mb-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-3 border-b border-gray-300">
                        SKILLS
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.map((skill, index) => (
                            <span
                                key={index}
                                className="text-gray-700"
                            >
                                {skill}{index < data.skills.length - 1 ? ' •' : ''}
                            </span>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};