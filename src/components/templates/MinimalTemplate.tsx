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

interface MinimalTemplateProps {
    data: ResumeData;
}

export const MinimalTemplate: React.FC<MinimalTemplateProps> = ({ data }) => {
    const formatDate = (dateString: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    };

    return (
        <div className="max-w-4xl mx-auto bg-white p-12 shadow-lg" style={{ minHeight: '11in' }}>
            {/* Header */}
            <header className="mb-12">
                <h1 className="text-5xl font-thin text-gray-900 mb-4 tracking-wide">
                    {data.personalInfo.name || 'Your Name'}
                </h1>
                <div className="text-gray-600 space-y-1 text-sm">
                    {data.personalInfo.email && <p>{data.personalInfo.email}</p>}
                    {data.personalInfo.phone && <p>{data.personalInfo.phone}</p>}
                    {data.personalInfo.address && <p>{data.personalInfo.address}</p>}
                </div>
            </header>

            {/* Professional Summary */}
            {data.personalInfo.summary && (
                <section className="mb-12">
                    <p className="text-gray-700 leading-relaxed text-lg font-light">
                        {data.personalInfo.summary}
                    </p>
                </section>
            )}

            {/* Experience */}
            {data.experience && data.experience.length > 0 && (
                <section className="mb-12">
                    <h2 className="text-sm font-medium text-gray-900 uppercase tracking-widest mb-8">
                        Experience
                    </h2>
                    <div className="space-y-8">
                        {data.experience.map((exp, index) => (
                            <div key={index}>
                                <div className="flex justify-between items-baseline mb-2">
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-900">
                                            {exp.position || 'Position Title'}
                                        </h3>
                                        <p className="text-gray-600">
                                            {exp.company || 'Company Name'}
                                        </p>
                                    </div>
                                    <div className="text-right text-gray-500 text-sm">
                                        <p>
                                            {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                                        </p>
                                    </div>
                                </div>
                                {exp.description && (
                                    <p className="text-gray-700 leading-relaxed font-light mt-3">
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
                <section className="mb-12">
                    <h2 className="text-sm font-medium text-gray-900 uppercase tracking-widest mb-8">
                        Education
                    </h2>
                    <div className="space-y-6">
                        {data.education.map((edu, index) => (
                            <div key={index} className="flex justify-between items-baseline">
                                <div>
                                    <h3 className="text-lg font-medium text-gray-900">
                                        {edu.degree} {edu.field && `in ${edu.field}`}
                                    </h3>
                                    <p className="text-gray-600">
                                        {edu.institution}
                                    </p>
                                    {edu.gpa && (
                                        <p className="text-gray-500 text-sm mt-1">
                                            GPA: {edu.gpa}
                                        </p>
                                    )}
                                </div>
                                <div className="text-right text-gray-500 text-sm">
                                    <p>
                                        {formatDate(edu.startDate)} — {edu.current ? 'Present' : formatDate(edu.endDate)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {data.skills && data.skills.length > 0 && (
                <section className="mb-12">
                    <h2 className="text-sm font-medium text-gray-900 uppercase tracking-widest mb-8">
                        Skills
                    </h2>
                    <div className="text-gray-700 leading-relaxed">
                        {data.skills.join(' • ')}
                    </div>
                </section>
            )}
        </div>
    );
};