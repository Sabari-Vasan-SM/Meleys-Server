# 🎯 MELEYS SERVER - SETUP GUIDE

## Prerequisites
- Node.js 18+ installed
- Supabase account (free tier available at supabase.com)

## Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up / Log in
3. Create a new project
4. Wait for project initialization

## Step 2: Get Your Credentials
1. In Supabase dashboard, go to **Settings → API**
2. Copy `Project URL`
3. Copy `anon public` key
4. Also copy the `service_role` key (for admin operations)

## Step 3: Setup Database Schema
1. In Supabase, go to **SQL Editor**
2. Click **New query**
3. Copy-paste the entire content from `SUPABASE_SCHEMA.sql`
4. Click **Run** ✅

## Step 4: Configure Environment
Edit `.env.local`:
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
JWT_SECRET=your-secret-key-min-32-characters-long
PORT=5000
NODE_ENV=development
```

## Step 5: Install Dependencies
```bash
npm install
```

## Step 6: Start Development Server
```bash
npm run dev
```

You should see:
```
✅ Meleys Server running on http://localhost:5000
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
  ```json
  { "email": "user@example.com", "password": "pass123", "fullName": "John" }
  ```
- `POST /api/auth/login` - Login
  ```json
  { "email": "user@example.com", "password": "pass123" }
  ```

### Notes (requires JWT token in header)
- `POST /api/notes` - Create note
- `GET /api/notes` - Get all active notes
- `GET /api/notes/:id` - Get single note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Move to trash

### Trash (requires JWT token in header)
- `GET /api/trash` - View trash items
- `POST /api/trash/:id/restore` - Restore note
- `DELETE /api/trash/:id` - Permanently delete

## Header Format
For protected routes, include:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

**Next:** Update Meleys-Client with Supabase integration
