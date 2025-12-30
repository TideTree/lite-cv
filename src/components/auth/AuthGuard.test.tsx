import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthGuard } from './AuthGuard';

// Mock the auth service
vi.mock('../../services/auth', () => ({
    authService: {
        getCurrentUser: vi.fn(),
        onAuthStateChange: vi.fn(() => () => { }), // Return unsubscribe function
    },
}));

// Mock react-router-dom Navigate component
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        Navigate: vi.fn(({ to }) => <div data-testid="navigate-to">{to}</div>),
    };
});

import { authService } from '../../services/auth';

const renderWithRouter = (component: React.ReactElement) => {
    return render(
        <BrowserRouter>
            {component}
        </BrowserRouter>
    );
};

describe('AuthGuard', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should show loading spinner while checking authentication', () => {
        // Mock a delayed response
        vi.mocked(authService.getCurrentUser).mockImplementation(
            () => new Promise(resolve => setTimeout(() => resolve(null), 100))
        );

        renderWithRouter(
            <AuthGuard>
                <div>Protected Content</div>
            </AuthGuard>
        );

        expect(screen.getByTestId('auth-loading')).toBeInTheDocument();
    });

    it('should render children when user is authenticated', async () => {
        const mockUser = { id: '123', email: 'test@example.com' };
        vi.mocked(authService.getCurrentUser).mockResolvedValue(mockUser);

        renderWithRouter(
            <AuthGuard>
                <div>Protected Content</div>
            </AuthGuard>
        );

        await waitFor(() => {
            expect(screen.getByText('Protected Content')).toBeInTheDocument();
        });
    });

    it('should redirect to login when user is not authenticated', async () => {
        vi.mocked(authService.getCurrentUser).mockResolvedValue(null);

        renderWithRouter(
            <AuthGuard>
                <div>Protected Content</div>
            </AuthGuard>
        );

        await waitFor(() => {
            expect(screen.getByTestId('navigate-to')).toHaveTextContent('/login');
        });
    });

    it('should redirect to custom path when specified', async () => {
        vi.mocked(authService.getCurrentUser).mockResolvedValue(null);

        renderWithRouter(
            <AuthGuard redirectTo="/custom-login">
                <div>Protected Content</div>
            </AuthGuard>
        );

        await waitFor(() => {
            expect(screen.getByTestId('navigate-to')).toHaveTextContent('/custom-login');
        });
    });

    it('should handle auth service errors gracefully', async () => {
        vi.mocked(authService.getCurrentUser).mockRejectedValue(new Error('Auth failed'));

        renderWithRouter(
            <AuthGuard>
                <div>Protected Content</div>
            </AuthGuard>
        );

        await waitFor(() => {
            expect(screen.getByTestId('navigate-to')).toHaveTextContent('/login');
        });
    });

    it('should set up auth state change listener', () => {
        const mockUnsubscribe = vi.fn();
        vi.mocked(authService.onAuthStateChange).mockReturnValue(mockUnsubscribe);
        vi.mocked(authService.getCurrentUser).mockResolvedValue(null);

        const { unmount } = renderWithRouter(
            <AuthGuard>
                <div>Protected Content</div>
            </AuthGuard>
        );

        expect(authService.onAuthStateChange).toHaveBeenCalled();

        // Cleanup should call unsubscribe
        unmount();
        expect(mockUnsubscribe).toHaveBeenCalled();
    });
});