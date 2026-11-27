-- ========================================================================
-- MIGRATION 05: CREATE PROFILES TABLE
-- ========================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    favourite_flavour TEXT DEFAULT 'Berry',
    role TEXT DEFAULT 'customer', -- customer or admin
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Index for email lookup
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);
