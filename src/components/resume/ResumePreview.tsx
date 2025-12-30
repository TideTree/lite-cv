import React, { useState } from 'react';
import { useResumeContext } from '../../contexts/ResumeContext';
import { ClassicTemplate } from '../templates/ClassicTemplate';
import { ModernTemplate } from '../templates/ModernTemplate';
import { MinimalTemplate } from '../templates/MinimalTemplate';
import { Button } from '../common/Button';

type TemplateType = 'classic' | 'modern' | 'minimal';

export const ResumePreview: React.FC = () => {
    const { state } = useResumeContext();
    const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>('classic');
    const [exporting, setExporting] = useState(false);

    const resumeData = state.resume?.content || {
        personalInfo: {
            name: '',
            email: '',
            phone: '',
            address: '',
            summary: '',
        },
        experience: [],
        education: [],
        skills: [],
    };

    const templates = {
        classic: ClassicTemplate,
        modern: ModernTemplate,
        minimal: MinimalTemplate,
    };

    const SelectedTemplate = templates[selectedTemplate];

    const handleExportPDF = async () => {
        try {
            setExporting(true);
            const filename = `${state.resume?.title || 'resume'}.pdf`;

            // Simple approach: use window.print() with better styling
            const originalTitle = document.title;
            document.title = filename;

            window.print();

            // Restore original title
            document.title = originalTitle;

        } catch (error) {
            console.error('PDF export failed:', error);
            alert('PDF export failed. Please try again.');
        } finally {
            setExporting(false);
        }
    };

    return (
        <div className="space-y-4">
            {/* Template Selector */}
            <div className="flex space-x-2 mb-4">
                <button
                    onClick={() => setSelectedTemplate('classic')}
                    className={`px-3 py-2 text-sm rounded ${selectedTemplate === 'classic'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                >
                    Classic
                </button>
                <button
                    onClick={() => setSelectedTemplate('modern')}
                    className={`px-3 py-2 text-sm rounded ${selectedTemplate === 'modern'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                >
                    Modern
                </button>
                <button
                    onClick={() => setSelectedTemplate('minimal')}
                    className={`px-3 py-2 text-sm rounded ${selectedTemplate === 'minimal'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                >
                    Minimal
                </button>
            </div>

            {/* Export Button */}
            <div className="flex justify-end mb-4">
                <Button
                    onClick={handleExportPDF}
                    size="sm"
                    loading={exporting}
                    disabled={exporting}
                >
                    {exporting ? 'Exporting...' : 'Export PDF'}
                </Button>
            </div>

            {/* Preview */}
            <div className="border border-gray-300 rounded-lg overflow-hidden">
                <div className="transform scale-75 origin-top-left" style={{ width: '133.33%' }}>
                    <SelectedTemplate data={resumeData} />
                </div>
            </div>
        </div>
    );
};