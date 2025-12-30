import React, { useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { LoginForm } from '../components/auth/LoginForm';
import { SignupForm } from '../components/auth/SignupForm';
import { authService } from '../services/auth';

export const Login: React.FC = () => {
    const [isSignup, setIsSignup] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
    const location = useLocation();

    // Get the intended destination from navigation state
    const from = (location.state as any)?.from?.pathname || '/dashboard';

    useEffect(() => {
        // Check if user is already authenticated
        const checkAuth = async () => {
            try {
                const user = await authService.getCurrentUser();
                setIsAuthenticated(!!user);
            } catch (error) {
                setIsAuthenticated(false);
            }
        };

        checkAuth();
    }, []);

    // Redirect if already authenticated
    if (isAuthenticated) {
        return <Navigate to={from} replace />;
    }

    // Don't render anything while checking auth status
    if (isAuthenticated === null) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    const handleAuthSuccess = (user: any) => {
        console.log('Authentication successful:', user);
        // Navigation will be handled by the auth state change
        window.location.href = from;
    };

    const handleAuthError = (error: string) => {
        console.error('Authentication error:', error);
        // Error is already displayed in the form
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <svg
                                className="h-8 w-8 text-blue-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                />
                            </svg>
                        </div>
                        <div className="ml-2">
                            <h1 className="text-2xl font-bold text-gray-900">Resume Builder</h1>
                        </div>
                    </div>
                </div>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Create professional resumes with ease
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                {isSignup ? (
                    <SignupForm
                        onSuccess={handleAuthSuccess}
                        onError={handleAuthError}
                        onSwitchToLogin={() => setIsSignup(false)}
                    />
                ) : (
                    <LoginForm
                        onSuccess={handleAuthSuccess}
                        onError={handleAuthError}
                        onSwitchToSignup={() => setIsSignup(true)}
                    />
                )}
            </div>

            <div className="mt-8 text-center">
                <p className="text-xs text-gray-500">
                    By signing in, you agree to our{' '}
                    <a href="#" className="text-blue-600 hover:text-blue-500">
                        Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#" className="text-blue-600 hover:text-blue-500">
                        Privacy Policy
                    </a>
                </p>
            </div>
        </div>
    );
};