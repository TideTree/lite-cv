import { describe, it, expect } from 'vitest';
import {
    validateEmail,
    validatePassword,
    validatePasswordConfirmation,
    validateRequired,
    validateForm,
} from './validation';

describe('Validation Utilities', () => {
    describe('validateEmail', () => {
        it('should validate correct email addresses', () => {
            const validEmails = [
                'test@example.com',
                'user.name@domain.co.uk',
                'user+tag@example.org',
                'user123@test-domain.com',
            ];

            validEmails.forEach(email => {
                const result = validateEmail(email);
                expect(result.isValid).toBe(true);
                expect(result.error).toBeUndefined();
            });
        });

        it('should reject invalid email addresses', () => {
            const invalidEmails = [
                'invalid',
                'invalid@',
                '@invalid.com',
                'invalid.com',
                'invalid@.com',
                'invalid@com.',
                'invalid..email@example.com',
            ];

            invalidEmails.forEach(email => {
                const result = validateEmail(email);
                expect(result.isValid, `Email "${email}" should be invalid`).toBe(false);
                expect(result.error).toBeDefined();
            });
        });

        it('should require email to be provided', () => {
            const result = validateEmail('');
            expect(result.isValid).toBe(false);
            expect(result.error).toBe('Email is required');
        });
    });

    describe('validatePassword', () => {
        it('should validate strong passwords', () => {
            const validPasswords = [
                'password123',
                'MySecure1Pass',
                'test1234',
                'abcdefgh1',
                '12345678a',
            ];

            validPasswords.forEach(password => {
                const result = validatePassword(password);
                expect(result.isValid).toBe(true);
                expect(result.error).toBeUndefined();
            });
        });

        it('should reject weak passwords', () => {
            const weakPasswords = [
                '',
                'short',
                '1234567', // too short
                'password', // no numbers
                '12345678', // no letters
                'a'.repeat(129), // too long
            ];

            weakPasswords.forEach(password => {
                const result = validatePassword(password);
                expect(result.isValid).toBe(false);
                expect(result.error).toBeDefined();
            });
        });

        it('should require password to be provided', () => {
            const result = validatePassword('');
            expect(result.isValid).toBe(false);
            expect(result.error).toBe('Password is required');
        });

        it('should enforce minimum length', () => {
            const result = validatePassword('short');
            expect(result.isValid).toBe(false);
            expect(result.error).toBe('Password must be at least 8 characters long');
        });

        it('should enforce maximum length', () => {
            const result = validatePassword('a'.repeat(129));
            expect(result.isValid).toBe(false);
            expect(result.error).toBe('Password must be less than 128 characters');
        });

        it('should require letters and numbers', () => {
            const noLetters = validatePassword('12345678');
            expect(noLetters.isValid).toBe(false);
            expect(noLetters.error).toBe('Password must contain at least one letter and one number');

            const noNumbers = validatePassword('password');
            expect(noNumbers.isValid).toBe(false);
            expect(noNumbers.error).toBe('Password must contain at least one letter and one number');
        });
    });

    describe('validatePasswordConfirmation', () => {
        it('should validate matching passwords', () => {
            const result = validatePasswordConfirmation('password123', 'password123');
            expect(result.isValid).toBe(true);
            expect(result.error).toBeUndefined();
        });

        it('should reject non-matching passwords', () => {
            const result = validatePasswordConfirmation('password123', 'different123');
            expect(result.isValid).toBe(false);
            expect(result.error).toBe('Passwords do not match');
        });

        it('should require confirmation password', () => {
            const result = validatePasswordConfirmation('password123', '');
            expect(result.isValid).toBe(false);
            expect(result.error).toBe('Please confirm your password');
        });
    });

    describe('validateRequired', () => {
        it('should validate non-empty values', () => {
            const result = validateRequired('value', 'Field');
            expect(result.isValid).toBe(true);
            expect(result.error).toBeUndefined();
        });

        it('should reject empty values', () => {
            const result = validateRequired('', 'Field');
            expect(result.isValid).toBe(false);
            expect(result.error).toBe('Field is required');
        });

        it('should reject whitespace-only values', () => {
            const result = validateRequired('   ', 'Field');
            expect(result.isValid).toBe(false);
            expect(result.error).toBe('Field is required');
        });
    });

    describe('validateForm', () => {
        it('should validate form with all valid fields', () => {
            const data = {
                email: 'test@example.com',
                password: 'password123',
            };

            const rules = {
                email: validateEmail,
                password: validatePassword,
            };

            const result = validateForm(data, rules);
            expect(result.isValid).toBe(true);
            expect(Object.keys(result.errors)).toHaveLength(0);
        });

        it('should collect all validation errors', () => {
            const data = {
                email: 'invalid-email',
                password: 'weak',
            };

            const rules = {
                email: validateEmail,
                password: validatePassword,
            };

            const result = validateForm(data, rules);
            expect(result.isValid).toBe(false);
            expect(result.errors.email).toBeDefined();
            expect(result.errors.password).toBeDefined();
        });

        it('should handle missing fields', () => {
            const data = {};

            const rules = {
                email: validateEmail,
                password: validatePassword,
            };

            const result = validateForm(data, rules);
            expect(result.isValid).toBe(false);
            expect(result.errors.email).toBeDefined();
            expect(result.errors.password).toBeDefined();
        });
    });
});