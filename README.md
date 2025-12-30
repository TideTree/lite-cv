# Resume Builder

A modern, responsive resume builder application built with React, TypeScript, and Tailwind CSS. Create, edit, and export professional resumes with multiple templates.

## Features

### ✅ Completed Features

- **Authentication System**
  - User registration and login
  - Session management with Supabase Auth
  - Protected routes with AuthGuard
  - Form validation and error handling

- **Resume Management**
  - Create, edit, delete, and duplicate resumes
  - Real-time auto-save functionality
  - User-specific resume storage with RLS (Row Level Security)

- **Resume Editor**
  - Intuitive tabbed interface for different sections
  - Personal information editing
  - Work experience management with drag-and-drop reordering
  - Education background editing
  - Skills management with tag-based interface
  - Real-time preview with template switching

- **Professional Templates**
  - Classic template - Traditional, professional layout
  - Modern template - Contemporary design with color accents
  - Minimal template - Clean, minimalist approach
  - Responsive design for all screen sizes

- **PDF Export**
  - Browser-based PDF generation
  - Print-optimized layouts
  - Selectable text in exported PDFs

- **User Experience**
  - Toast notifications for user feedback
  - Confirmation dialogs for destructive actions
  - Error boundaries for graceful error handling
  - Loading states and progress indicators
  - Responsive design for mobile and desktop

- **Technical Excellence**
  - 78 passing tests with comprehensive coverage
  - Property-based testing with fast-check
  - TypeScript for type safety
  - Modular component architecture
  - Clean separation of concerns

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, RLS)
- **Build Tool**: Vite
- **Testing**: Vitest, React Testing Library, fast-check
- **Deployment**: Netlify (configured)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd resume-builder
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials:
```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

4. Set up the database:
   - Run the migration script in `database/migration.sql` in your Supabase SQL editor
   - This creates the `resumes` table with proper RLS policies

5. Start the development server:
```bash
npm run dev
```

### Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── auth/           # Authentication components
│   ├── common/         # Reusable UI components
│   ├── dashboard/      # Dashboard and resume list
│   ├── resume/         # Resume editor components
│   └── templates/      # Resume templates
├── contexts/           # React contexts
├── pages/              # Page components
├── services/           # API services
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## Database Schema

The application uses a single `resumes` table with the following structure:

```sql
CREATE TABLE resumes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    content JSONB NOT NULL,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

Row Level Security (RLS) ensures users can only access their own resumes.

## Deployment

The project is configured for Netlify deployment:

1. Connect your repository to Netlify
2. Set environment variables in Netlify dashboard
3. Deploy automatically on push to main branch

Configuration is in `netlify.toml`.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Built with modern React patterns and best practices
- Comprehensive testing strategy with property-based testing
- Responsive design with Tailwind CSS
- Secure backend with Supabase RLS policies