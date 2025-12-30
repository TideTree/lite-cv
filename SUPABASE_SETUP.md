# Supabase Setup Guide

This guide will help you set up Supabase for the Resume Builder application.

## 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - Name: `resume-builder`
   - Database Password: Generate a strong password
   - Region: Choose closest to your users
5. Click "Create new project"
6. Wait for the project to be ready (usually 1-2 minutes)

## 2. Get Project Credentials

1. In your Supabase dashboard, go to Settings > API
2. Copy the following values:
   - **Project URL**: `https://your-project-id.supabase.co`
   - **anon/public key**: `eyJ...` (long string starting with eyJ)

## 3. Configure Environment Variables

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

## 4. Run Database Migration

1. In your Supabase dashboard, go to SQL Editor
2. Copy the contents of `database/migration.sql`
3. Paste it into the SQL Editor
4. Click "Run" to execute the migration
5. Verify the `resumes` table was created in the Table Editor

## 5. Configure Authentication

1. In Supabase dashboard, go to Authentication > Settings
2. Configure the following:
   - **Site URL**: `http://localhost:5173` (for development)
   - **Redirect URLs**: Add `http://localhost:5173/**` for development
3. Enable email authentication (enabled by default)
4. Optionally configure email templates in Authentication > Templates

## 6. Test the Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. The application should connect to Supabase without errors
3. Check the browser console for any connection issues

## 7. Row Level Security (RLS) Verification

The migration script automatically sets up RLS policies that ensure:
- Users can only see their own resumes
- Users can only create resumes for themselves
- Users can only update/delete their own resumes

You can verify these policies in the Supabase dashboard under Authentication > Policies.

## 8. Production Setup

For production deployment:

1. Update environment variables with production URLs
2. Configure proper redirect URLs in Supabase Auth settings
3. Set up custom SMTP for email authentication (optional)
4. Enable additional security features as needed

## Troubleshooting

### Common Issues

1. **"Missing Supabase environment variables" error**
   - Ensure `.env.local` exists and contains correct values
   - Restart the development server after adding environment variables

2. **Connection refused errors**
   - Verify your Supabase project URL is correct
   - Check if your project is paused (free tier projects pause after inactivity)

3. **Authentication errors**
   - Verify the anon key is correct
   - Check if RLS policies are properly configured

4. **Database errors**
   - Ensure the migration script ran successfully
   - Check the Supabase logs in the dashboard

### Getting Help

- Check the [Supabase documentation](https://supabase.com/docs)
- Visit the [Supabase community](https://github.com/supabase/supabase/discussions)
- Review the application logs in the browser console