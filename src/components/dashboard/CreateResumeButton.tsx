import React from 'react';
import { Button } from '../common/Button';

interface CreateResumeButtonProps {
    onClick: () => void;
    loading?: boolean;
}

export const CreateResumeButton: React.FC<CreateResumeButtonProps> = ({
    onClick,
    loading = false,
}) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
            <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <svg
                        className="w-6 h-6 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 4v16m8-8H4"
                        />
                    </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Create New Resume
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                    Start building your professional resume
                </p>
                <Button
                    onClick={onClick}
                    loading={loading}
                    disabled={loading}
                >
                    {loading ? 'Creating...' : 'Create Resume'}
                </Button>
            </div>
        </div>
    );
};