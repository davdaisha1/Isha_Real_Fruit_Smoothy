-- ========================================================================
-- ISHA REAL FRUIT SMOOTHIES - COMPLETE DATABASE MIGRATION SCRIPT
-- Execute this entire script in Supabase Dashboard -> SQL Editor
-- ========================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    flavour TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'single',
    price NUMERIC(10, 2) NOT NULL,
    discount_price NUMERIC(10, 2),
    stock INT NOT NULL DEFAULT 50,
    badge TEXT DEFAULT 'Fresh Batch',
    description TEXT NOT NULL,
    bg TEXT DEFAULT '#C2B0DC',
    images TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_products_flavour ON public.products(flavour);
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category);

-- 2. ORDERS TABLE
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    items JSONB NOT NULL DEFAULT '[]'::jsonb,
    total_amount NUMERIC(10, 2) NOT NULL,
    discount_amount NUMERIC(10, 2) DEFAULT 0,
    promo_code TEXT,
    payment_method TEXT NOT NULL DEFAULT 'UPI',
    payment_status TEXT NOT NULL DEFAULT 'paid',
    order_status TEXT NOT NULL DEFAULT 'processing',
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_orders_order_number ON public.orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON public.orders(customer_email);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders(created_at DESC);

-- 3. REVIEWS TABLE
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name TEXT NOT NULL,
    flavour TEXT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5) DEFAULT 5,
    comment TEXT NOT NULL,
    is_approved BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_reviews_is_approved ON public.reviews(is_approved);
CREATE INDEX IF NOT EXISTS idx_reviews_flavour ON public.reviews(flavour);

-- 4. OFFERS TABLE
CREATE TABLE IF NOT EXISTS public.offers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    badge TEXT DEFAULT 'VIP Harvest Club',
    discount_percent INT NOT NULL DEFAULT 15,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_offers_code ON public.offers(code);
CREATE INDEX IF NOT EXISTS idx_offers_is_active ON public.offers(is_active);

-- 5. PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    favourite_flavour TEXT DEFAULT 'Berry',
    role TEXT DEFAULT 'customer',
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

-- 6. ROW LEVEL SECURITY (RLS) & ACCESS POLICIES
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Products Policies
DROP POLICY IF EXISTS "Allow public read access to products" ON public.products;
CREATE POLICY "Allow public read access to products" ON public.products FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow all modifications to products" ON public.products;
CREATE POLICY "Allow all modifications to products" ON public.products FOR ALL USING (true) WITH CHECK (true);

-- Orders Policies
DROP POLICY IF EXISTS "Allow public read access to orders" ON public.orders;
CREATE POLICY "Allow public read access to orders" ON public.orders FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert to orders" ON public.orders;
CREATE POLICY "Allow public insert to orders" ON public.orders FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow order status updates" ON public.orders;
CREATE POLICY "Allow order status updates" ON public.orders FOR UPDATE USING (true) WITH CHECK (true);

-- Reviews Policies
DROP POLICY IF EXISTS "Allow public read to reviews" ON public.reviews;
CREATE POLICY "Allow public read to reviews" ON public.reviews FOR SELECT USING (is_approved = true);

DROP POLICY IF EXISTS "Allow public submit to reviews" ON public.reviews;
CREATE POLICY "Allow public submit to reviews" ON public.reviews FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow admin modify reviews" ON public.reviews;
CREATE POLICY "Allow admin modify reviews" ON public.reviews FOR ALL USING (true) WITH CHECK (true);

-- Offers Policies
DROP POLICY IF EXISTS "Allow public read to active offers" ON public.offers;
CREATE POLICY "Allow public read to active offers" ON public.offers FOR SELECT USING (is_active = true);

DROP POLICY IF EXISTS "Allow modify offers" ON public.offers;
CREATE POLICY "Allow modify offers" ON public.offers FOR ALL USING (true) WITH CHECK (true);

-- Profiles Policies
DROP POLICY IF EXISTS "Allow public read and write profiles" ON public.profiles;
CREATE POLICY "Allow public read and write profiles" ON public.profiles FOR ALL USING (true) WITH CHECK (true);

-- 7. SEED DATA
INSERT INTO public.products (name, flavour, category, price, stock, badge, description, bg)
VALUES
    ('Wild Forest Berry', 'Berry', 'single', 149.00, 64, 'Bestseller', 'Strawberry, blueberry, blackberry & cold-pressed apple (250 ml).', '#C2B0DC'),
    ('Orchard Kiwi Splash', 'Kiwi', 'single', 149.00, 52, 'Vitamin C+', 'Green kiwi, Bartlett pear & fresh garden mint leaf (250 ml).', '#B4D58A'),
    ('Velvet Banana Oat', 'Banana', 'single', 139.00, 48, 'Post-Workout', 'Ripe banana, gluten-free oat cream & Madagascar vanilla (250 ml).', '#F3DA8A'),
    ('Sunburst Strawberry', 'Strawberry', 'single', 149.00, 70, 'Most Loved', 'Vine-ripened strawberries & crisp orchard apple (250 ml).', '#F2AFC0'),
    ('4-Flavour Tasting Box', 'Berry', 'pack', 549.00, 30, 'Save ₹47', 'One chilled 250 ml glass bottle of Berry, Kiwi, Banana & Strawberry.', '#E3D7F4'),
    ('Weekly Harvest 6-Pack', 'Strawberry', 'pack', 799.00, 25, 'Free Delivery', 'Six assorted morning smoothies packed in insulated ice-wrap.', '#FAD4DF')
ON CONFLICT DO NOTHING;

INSERT INTO public.reviews (customer_name, flavour, rating, comment, is_approved)
VALUES
    ('Riya Kapoor', 'Strawberry', 5, 'Tastes like biting straight into chilled strawberries—zero artificial syrup taste and super velvety!', true),
    ('Devansh Shah', 'Kiwi', 5, 'The Orchard Kiwi Splash is my 7 AM post-run ritual. Super crisp, zesty, and genuinely pulpy.', true),
    ('Ananya Nair', 'Banana', 5, 'Velvet Banana Oat feels like a dessert milkshake without a single gram of refined sugar.', true)
ON CONFLICT DO NOTHING;

INSERT INTO public.offers (code, title, description, badge, discount_percent, is_active)
VALUES
    ('ISHA15', 'First Order Discount', 'Get 15% off your first chilled smoothie box.', 'VIP Harvest Club', 15, true),
    ('FREESHIP', 'Free Chilled Delivery', 'Free chilled doorstep delivery on all orders over ₹499.', 'Express Delivery', 100, true)
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.orders (order_number, customer_name, customer_email, items, total_amount, discount_amount, promo_code, payment_method, payment_status, order_status)
VALUES
    ('ORD-1082', 'Aarav Patel', 'aarav@example.com', '[{"name": "Wild Forest Berry", "quantity": 2, "price": 149}]'::jsonb, 298.00, 0, NULL, 'UPI', 'paid', 'delivered'),
    ('ORD-1083', 'Sneha Rao', 'sneha@example.com', '[{"name": "4-Flavour Tasting Box", "quantity": 1, "price": 549}]'::jsonb, 549.00, 0, NULL, 'Card', 'paid', 'processing'),
    ('ORD-1084', 'Rohan Mehta', 'rohan@example.com', '[{"name": "Orchard Kiwi Splash", "quantity": 3, "price": 149}]'::jsonb, 447.00, 0, NULL, 'COD', 'pending', 'pending')
ON CONFLICT (order_number) DO NOTHING;
