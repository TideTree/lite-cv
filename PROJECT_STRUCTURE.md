# Resume Builder - Project Structure

## Overview
A lightweight resume builder web application built with React, TypeScript, Tailwind CSS, and Supabase.

## Technology Stack
- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4
- **Backend**: Supabase (PostgreSQL + Auth)
- **Routing**: React Router DOM
- **Testing**: Vitest + fast-check (property-based testing)
- **Build Tool**: Vite (with Rolldown)
- **Deployment**: Netlify

## Directory Structure

```
src/
├── components/
│   ├── auth/           # Authentication components (login, signup, auth guard)
│   ├── resume/         # Resume editing components
│   ├── templates/      # Resume template components
│   ├── dashboard/      # Dashboard and resume list components
│   └── common/         # Reusable UI components (buttons, inputs, modals)
├── pages/              # Page-level components
├── services/           # API services (Supabase, auth, resume CRUD, PDF export)
├── types/              # TypeScript type definitions
└── utils/              # Utility functions (validation, formatting)
```

## Core Types

The application uses the following core data types defined in `src/types/resume.ts`:

- **Resume**: Main resume document with all sections
- **PersonalInfo**: User's personal information
- **Experience**: Work experience entries
- **Education**: Education background entries
- **User**: Authentication user data
- **AuthService**: Authentication service interface
- **ResumeService**: Resume CRUD operations interface
- **PDFService**: PDF export interface

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests once
- `npm run test:watch` - Run tests in watch mode
- `npm run test:ui` - Run tests with UI
- `npm run lint` - Lint code
- `npm run preview` - Preview production build

## Next Steps

1. Set up Supabase project and configure database
2. Implement authentication service
3. Build resume CRUD operations
4. Create UI components
5. Implement PDF export
6. Deploy to Netlify

## Testing Strategy

- **Unit Tests**: Test individual functions and components
- **Property-Based Tests**: Use fast-check to test properties across many inputs (minimum 100 iterations)
- **Integration Tests**: Test component interactions
- **E2E Tests**: Test complete user workflows

Each property test should reference its design document property using the format:
```typescript
// Feature: resume-builder, Property N: [Property description]
```
