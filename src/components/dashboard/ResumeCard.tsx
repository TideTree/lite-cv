import React from 'react';
import { Resume } from '../../types/database';
import { Button } from '../common/Button';

interface ResumeCardProps {
    resume: Resume;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
    onDuplicate: (id: string) => void;
}

export const ResumeCard: React.FC<ResumeCardProps> = ({
    resume,
    onEdit,
    onDelete,
    onDuplicate,
}) => {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {resume.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                        Last modified: {formatDate(resume.updated_at)}
                    </p>
                </div>
                <div className="flex space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDuplicate(resume.id)}
                    >
                        Duplicate
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDelete(resume.id)}
                        className="text-red-600 border-red-300 hover:bg-red-50"
                    >
                        Delete
                    </Button>
                </div>
            </div>

            <div className="border-t pt-4">
                <Button
                    onClick={() => onEdit(resume.id)}
                    className="w-full"
                >
                    Edit Resume
                </Button>
            </div>
        </div>
    );
};