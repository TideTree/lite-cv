# Database Setup

This directory contains the database migration scripts and setup instructions for the Resume Builder application.

## Files

- `migration.sql` - Complete database schema migration script
- `README.md` - This file

## Quick Setup

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note down your project URL and anon key

2. **Configure Environment Variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your Supabase credentials
   ```

3. **Run Migration**
   - Open Supabase SQL Editor
   - Copy and paste the contents of `migration.sql`
   - Execute the script

4. **Verify Setup**
   ```bash
   npm run dev
   # Check browser console for any Supabase connection errors
   ```

## Database Schema

### Tables

#### `resumes`
- `id` (UUID, Primary Key) - Unique resume identifier
- `user_id` (UUID, Foreign Key) - References auth.users(id)
- `title` (VARCHAR) - Resume title/name
- `template_id` (VARCHAR) - Template identifier (classic, modern, minimal)
- `personal_info` (JSONB) - Personal information object
- `experiences` (JSONB) - Array of work experience objects
- `education` (JSONB) - Array of education objects
- `skills` (JSONB) - Array of skill strings
- `created_at` (TIMESTAMP) - Creation timestamp
- `updated_at` (TIMESTAMP) - Last update timestamp (auto-updated)

### Indexes

- `idx_resumes_user_id` - Fast user-specific queries
- `idx_resumes_updated_at` - Sorting by last modified
- `idx_resumes_title` - Title-based searches

### Row Level Security (RLS)

The database uses RLS policies to ensure data isolation:

- **SELECT**: Users can only view their own resumes
- **INSERT**: Users can only create resumes for themselves
- **UPDATE**: Users can only update their own resumes
- **DELETE**: Users can only delete their own resumes

### Triggers

- `update_resumes_updated_at` - Automatically updates `updated_at` timestamp on row changes

## Data Validation

The schema includes constraints for:
- Title length (1-255 characters)
- Template ID length (1-50 characters)

## JSON Schema

### Personal Info
```json
{
  "full_name": "string",
  "email": "string",
  "phone": "string",
  "location": "string", 
  "summary": "string"
}
```

### Experience
```json
[{
  "id": "string",
  "company": "string",
  "position": "string",
  "start_date": "YYYY-MM-DD",
  "end_date": "YYYY-MM-DD | null",
  "description": "string",
  "order": "number"
}]
```

### Education
```json
[{
  "id": "string",
  "school": "string",
  "degree": "string",
  "field": "string",
  "start_date": "YYYY-MM-DD",
  "end_date": "YYYY-MM-DD | null",
  "order": "number"
}]
```

### Skills
```json
["skill1", "skill2", "skill3"]
```

## Backup and Restore

To backup your data:
```sql
-- Export all resumes for a user
SELECT * FROM resumes WHERE user_id = 'your-user-id';
```

## Troubleshooting

### Common Issues

1. **RLS Policy Errors**
   - Ensure you're authenticated when testing
   - Check that policies are enabled and correctly configured

2. **JSON Validation Errors**
   - Verify JSON structure matches expected schema
   - Use proper data types in JSONB fields

3. **Foreign Key Constraints**
   - Ensure user exists in auth.users before creating resumes
   - Check that user_id matches authenticated user

### Useful Queries

```sql
-- Check RLS policies
SELECT * FROM pg_policies WHERE tablename = 'resumes';

-- View table structure
\d resumes

-- Check indexes
SELECT indexname, indexdef FROM pg_indexes WHERE tablename = 'resumes';

-- Count resumes per user
SELECT user_id, COUNT(*) FROM resumes GROUP BY user_id;
```