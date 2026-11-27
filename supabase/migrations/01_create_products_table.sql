-- ========================================================================
-- MIGRATION 01: CREATE PRODUCTS TABLE
-- ========================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    flavour TEXT NOT NULL, -- Berry, Kiwi, Banana, Strawberry
    category TEXT NOT NULL DEFAULT 'single', -- single or pack
    price NUMERIC(10, 2) NOT NULL,
    discount_price NUMERIC(10, 2),
    stock INT NOT NULL DEFAULT 50,
    badge TEXT DEFAULT 'Fresh Batch',
    description TEXT NOT NULL,
    bg TEXT DEFAULT '#C2B0DC',
    images TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Index for fast lookup by flavour and category
CREATE INDEX IF NOT EXISTS idx_products_flavour ON public.products(flavour);
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category);
