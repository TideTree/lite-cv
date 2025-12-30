/**
 * Validation utilities for form inputs
 */

export interface ValidationResult {
    isValid: boolean;
    error?: string;
}

/**
 * Validate email address format
 */
export function validateEmail(email: string): ValidationResult {
    if (!email) {
        return { isValid: false, error: 'Email is required' };
    }

    // More comprehensive email validation
    // Check for basic structure first
    const basicRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!basicRegex.test(email)) {
        return { isValid: false, error: 'Please enter a valid email address' };
    }

    // Check for consecutive dots
    if (email.includes('..')) {
        return { isValid: false, error: 'Please enter a valid email address' };
    }

    // Check for dots at the beginning or end of local part
    const [localPart, domain] = email.split('@');
    if (localPart.startsWith('.') || localPart.endsWith('.')) {
        return { isValid: false, error: 'Please enter a valid email address' };
    }

    // Check for dots at the beginning or end of domain
    if (domain.startsWith('.') || domain.endsWith('.')) {
        return { isValid: false, error: 'Please enter a valid email address' };
    }

    return { isValid: true };
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): ValidationResult {
    if (!password) {
        return { isValid: false, error: 'Password is required' };
    }

    if (password.length < 8) {
        return { isValid: false, error: 'Password must be at least 8 characters long' };
    }

    if (password.length > 128) {
        return { isValid: false, error: 'Password must be less than 128 characters' };
    }

    // Check for at least one letter and one number
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);

    if (!hasLetter || !hasNumber) {
        return { isValid: false, error: 'Password must contain at least one letter and one number' };
    }

    return { isValid: true };
}

/**
 * Validate password confirmation
 */
export function validatePasswordConfirmation(password: string, confirmPassword: string): ValidationResult {
    if (!confirmPassword) {
        return { isValid: false, error: 'Please confirm your password' };
    }

    if (password !== confirmPassword) {
        return { isValid: false, error: 'Passwords do not match' };
    }

    return { isValid: true };
}

/**
 * Validate required field
 */
export function validateRequired(value: string, fieldName: string): ValidationResult {
    if (!value || value.trim().length === 0) {
        return { isValid: false, error: `${fieldName} is required` };
    }

    return { isValid: true };
}

/**
 * Validate form data
 */
export interface FormValidation {
    isValid: boolean;
    errors: Record<string, string>;
}

export function validateForm(data: Record<string, string>, rules: Record<string, (value: string) => ValidationResult>): FormValidation {
    const errors: Record<string, string> = {};
    let isValid = true;

    for (const [field, validator] of Object.entries(rules)) {
        const result = validator(data[field] || '');
        if (!result.isValid) {
            errors[field] = result.error || 'Invalid value';
            isValid = false;
        }
    }

    return { isValid, errors };
}