import React, { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import { Resume } from '../types/database';

interface ResumeState {
    resume: Resume | null;
    isLoading: boolean;
    isDirty: boolean;
    error: string | null;
}

type ResumeAction =
    | { type: 'SET_RESUME'; payload: Resume }
    | { type: 'UPDATE_RESUME'; payload: Partial<Resume> }
    | { type: 'SET_LOADING'; payload: boolean }
    | { type: 'SET_ERROR'; payload: string | null }
    | { type: 'SET_DIRTY'; payload: boolean }
    | { type: 'RESET' };

const initialState: ResumeState = {
    resume: null,
    isLoading: false,
    isDirty: false,
    error: null,
};

function resumeReducer(state: ResumeState, action: ResumeAction): ResumeState {
    switch (action.type) {
        case 'SET_RESUME':
            return {
                ...state,
                resume: action.payload,
                isLoading: false,
                isDirty: false,
                error: null,
            };
        case 'UPDATE_RESUME':
            return {
                ...state,
                resume: state.resume ? { ...state.resume, ...action.payload } : null,
                isDirty: true,
            };
        case 'SET_LOADING':
            return {
                ...state,
                isLoading: action.payload,
            };
        case 'SET_ERROR':
            return {
                ...state,
                error: action.payload,
                isLoading: false,
            };
        case 'SET_DIRTY':
            return {
                ...state,
                isDirty: action.payload,
            };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
}

interface ResumeContextType {
    state: ResumeState;
    dispatch: React.Dispatch<ResumeAction>;
    updateResumeContent: (content: any) => void;
    updateResumeTitle: (title: string) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const useResumeContext = () => {
    const context = useContext(ResumeContext);
    if (!context) {
        throw new Error('useResumeContext must be used within a ResumeProvider');
    }
    return context;
};

interface ResumeProviderProps {
    children: ReactNode;
}

export const ResumeProvider: React.FC<ResumeProviderProps> = ({ children }) => {
    const [state, dispatch] = useReducer(resumeReducer, initialState);

    const updateResumeContent = (content: any) => {
        dispatch({ type: 'UPDATE_RESUME', payload: { content } });
    };

    const updateResumeTitle = (title: string) => {
        dispatch({ type: 'UPDATE_RESUME', payload: { title } });
    };

    const value = {
        state,
        dispatch,
        updateResumeContent,
        updateResumeTitle,
    };

    return (
        <ResumeContext.Provider value={value}>
            {children}
        </ResumeContext.Provider>
    );
};