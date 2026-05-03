-- ============================================
-- MELEYS DATABASE SCHEMA - SUPABASE SQL
-- ============================================
-- Execute these queries in your Supabase SQL Editor

-- 1. USERS TABLE
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. NOTES TABLE
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(500) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_deleted BOOLEAN DEFAULT FALSE
);

-- 3. TRASH TABLE
CREATE TABLE trash (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  note_id UUID NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(500) NOT NULL,
  content TEXT NOT NULL,
  deleted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  original_note_id UUID
);

-- 4. CREATE INDEXES FOR PERFORMANCE
CREATE INDEX idx_notes_user_id ON notes(user_id);
CREATE INDEX idx_notes_is_deleted ON notes(is_deleted);
CREATE INDEX idx_trash_user_id ON trash(user_id);
CREATE INDEX idx_trash_original_note_id ON trash(original_note_id);

-- ============================================
-- NEXT STEPS:
-- 1. Go to https://supabase.com and create a project
-- 2. Copy your PROJECT URL and ANON KEY
-- 3. Go to SQL Editor and run the above queries
-- 4. Fill in .env.local with your credentials
-- 5. Run: npm install in Meleys-Server
-- 6. Run: npm run dev to start server
-- ============================================
