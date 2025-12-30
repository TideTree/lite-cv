import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LoginForm } from './LoginForm';

// Mock the auth service
vi.mock('../../services/auth', () => ({
    authService: {
        signIn: vi.fn(),
    },
}));

import { authService } from '../../services/auth';

describe('LoginForm', () => {
    const mockOnSuccess = vi.fn();
    const mockOnError = vi.fn();
    const mockOnSwitchToSignup = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should render login form with all required fields', () => {
        render(<LoginForm />);

        expect(screen.getByText('Sign in to your account')).toBeInTheDocument();
        expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    });

    it('should show validation errors for empty fields', async () => {
        const { container } = render(<LoginForm />);

        const form = container.querySelector('form');

        // Submit the form directly to bypass browser validation
        fireEvent.submit(form!);

        await waitFor(() => {
            expect(screen.getByText('Email is required')).toBeInTheDocument();
            expect(screen.getByText('Password is required')).toBeInTheDocument();
        });
    });

    it('should show validation error for invalid email', async () => {
        const { container } = render(<LoginForm />);

        const emailInput = screen.getByLabelText(/email address/i);
        const form = container.querySelector('form');

        fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
        fireEvent.submit(form!);

        await waitFor(() => {
            expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
        });
    });

    it('should clear validation errors when user starts typing', async () => {
        const { container } = render(<LoginForm />);

        const emailInput = screen.getByLabelText(/email address/i);
        const form = container.querySelector('form');

        // Trigger validation error
        fireEvent.submit(form!);
        await waitFor(() => {
            expect(screen.getByText('Email is required')).toBeInTheDocument();
        });

        // Start typing to clear error
        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        expect(screen.queryByText('Email is required')).not.toBeInTheDocument();
    });

    it('should call authService.signIn with correct credentials', async () => {
        const mockUser = { id: '123', email: 'test@example.com' };
        vi.mocked(authService.signIn).mockResolvedValue(mockUser);

        render(<LoginForm onSuccess={mockOnSuccess} />);

        const emailInput = screen.getByLabelText(/email address/i);
        const passwordInput = screen.getByLabelText(/password/i);
        const submitButton = screen.getByRole('button', { name: /sign in/i });

        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        fireEvent.change(passwordInput, { target: { value: 'password123' } });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(authService.signIn).toHaveBeenCalledWith('test@example.com', 'password123');
            expect(mockOnSuccess).toHaveBeenCalledWith(mockUser);
        });
    });

    it('should show loading state during submission', async () => {
        vi.mocked(authService.signIn).mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));

        render(<LoginForm />);

        const emailInput = screen.getByLabelText(/email address/i);
        const passwordInput = screen.getByLabelText(/password/i);
        const submitButton = screen.getByRole('button', { name: /sign in/i });

        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        fireEvent.change(passwordInput, { target: { value: 'password123' } });
        fireEvent.click(submitButton);

        expect(screen.getByText('Signing in...')).toBeInTheDocument();
        expect(submitButton).toBeDisabled();
    });

    it('should handle login errors', async () => {
        const errorMessage = 'Invalid credentials';
        vi.mocked(authService.signIn).mockRejectedValue(new Error(errorMessage));

        render(<LoginForm onError={mockOnError} />);

        const emailInput = screen.getByLabelText(/email address/i);
        const passwordInput = screen.getByLabelText(/password/i);
        const submitButton = screen.getByRole('button', { name: /sign in/i });

        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText(errorMessage)).toBeInTheDocument();
            expect(mockOnError).toHaveBeenCalledWith(errorMessage);
        });
    });

    it('should call onSwitchToSignup when create account link is clicked', () => {
        render(<LoginForm onSwitchToSignup={mockOnSwitchToSignup} />);

        const signupLink = screen.getByText('create a new account');
        fireEvent.click(signupLink);

        expect(mockOnSwitchToSignup).toHaveBeenCalled();
    });

    it('should have proper accessibility attributes', () => {
        render(<LoginForm />);

        const emailInput = screen.getByLabelText(/email address/i);
        const passwordInput = screen.getByLabelText(/password/i);

        expect(emailInput).toHaveAttribute('type', 'email');
        expect(emailInput).toHaveAttribute('autoComplete', 'email');
        expect(passwordInput).toHaveAttribute('type', 'password');
        expect(passwordInput).toHaveAttribute('autoComplete', 'current-password');
    });
});