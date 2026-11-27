-- ========================================================================
-- MIGRATION 06: ENABLE ROW LEVEL SECURITY (RLS) & PUBLIC POLICIES
-- ========================================================================

-- 1. Enable RLS on all tables
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 2. Products Policies
DROP POLICY IF EXISTS "Allow public read access to products" ON public.products;
CREATE POLICY "Allow public read access to products" ON public.products
    FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow all modifications to products" ON public.products;
CREATE POLICY "Allow all modifications to products" ON public.products
    FOR ALL USING (true) WITH CHECK (true);

-- 3. Orders Policies
DROP POLICY IF EXISTS "Allow public read access to orders" ON public.orders;
CREATE POLICY "Allow public read access to orders" ON public.orders
    FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert to orders" ON public.orders;
CREATE POLICY "Allow public insert to orders" ON public.orders
    FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow order status updates" ON public.orders;
CREATE POLICY "Allow order status updates" ON public.orders
    FOR UPDATE USING (true) WITH CHECK (true);

-- 4. Reviews Policies
DROP POLICY IF EXISTS "Allow public read to reviews" ON public.reviews;
CREATE POLICY "Allow public read to reviews" ON public.reviews
    FOR SELECT USING (is_approved = true);

DROP POLICY IF EXISTS "Allow public submit to reviews" ON public.reviews;
CREATE POLICY "Allow public submit to reviews" ON public.reviews
    FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow admin modify reviews" ON public.reviews;
CREATE POLICY "Allow admin modify reviews" ON public.reviews
    FOR ALL USING (true) WITH CHECK (true);

-- 5. Offers Policies
DROP POLICY IF EXISTS "Allow public read to active offers" ON public.offers;
CREATE POLICY "Allow public read to active offers" ON public.offers
    FOR SELECT USING (is_active = true);

DROP POLICY IF EXISTS "Allow modify offers" ON public.offers;
CREATE POLICY "Allow modify offers" ON public.offers
    FOR ALL USING (true) WITH CHECK (true);

-- 6. Profiles Policies
DROP POLICY IF EXISTS "Allow public read and write profiles" ON public.profiles;
CREATE POLICY "Allow public read and write profiles" ON public.profiles
    FOR ALL USING (true) WITH CHECK (true);
