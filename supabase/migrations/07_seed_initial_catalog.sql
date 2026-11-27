-- ========================================================================
-- MIGRATION 07: SEED INITIAL CATALOG DATA
-- ========================================================================

-- 1. Insert Initial 6 Signature Smoothies
INSERT INTO public.products (name, flavour, category, price, stock, badge, description, bg)
VALUES
    ('Wild Forest Berry', 'Berry', 'single', 149.00, 64, 'Bestseller', 'Strawberry, blueberry, blackberry & cold-pressed apple (250 ml).', '#C2B0DC'),
    ('Orchard Kiwi Splash', 'Kiwi', 'single', 149.00, 52, 'Vitamin C+', 'Green kiwi, Bartlett pear & fresh garden mint leaf (250 ml).', '#B4D58A'),
    ('Velvet Banana Oat', 'Banana', 'single', 139.00, 48, 'Post-Workout', 'Ripe banana, gluten-free oat cream & Madagascar vanilla (250 ml).', '#F3DA8A'),
    ('Sunburst Strawberry', 'Strawberry', 'single', 149.00, 70, 'Most Loved', 'Vine-ripened strawberries & crisp orchard apple (250 ml).', '#F2AFC0'),
    ('4-Flavour Tasting Box', 'Berry', 'pack', 549.00, 30, 'Save ₹47', 'One chilled 250 ml glass bottle of Berry, Kiwi, Banana & Strawberry.', '#E3D7F4'),
    ('Weekly Harvest 6-Pack', 'Strawberry', 'pack', 799.00, 25, 'Free Delivery', 'Six assorted morning smoothies packed in insulated ice-wrap.', '#FAD4DF')
ON CONFLICT DO NOTHING;

-- 2. Insert Initial Verified Reviews
INSERT INTO public.reviews (customer_name, flavour, rating, comment, is_approved)
VALUES
    ('Riya Kapoor', 'Strawberry', 5, 'Tastes like biting straight into chilled strawberries—zero artificial syrup taste and super velvety!', true),
    ('Devansh Shah', 'Kiwi', 5, 'The Orchard Kiwi Splash is my 7 AM post-run ritual. Super crisp, zesty, and genuinely pulpy.', true),
    ('Ananya Nair', 'Banana', 5, 'Velvet Banana Oat feels like a dessert milkshake without a single gram of refined sugar.', true)
ON CONFLICT DO NOTHING;

-- 3. Insert Initial Promo Codes
INSERT INTO public.offers (code, title, description, badge, discount_percent, is_active)
VALUES
    ('ISHA15', 'First Order Discount', 'Get 15% off your first chilled smoothie box.', 'VIP Harvest Club', 15, true),
    ('FREESHIP', 'Free Chilled Delivery', 'Free chilled doorstep delivery on all orders over ₹499.', 'Express Delivery', 100, true)
ON CONFLICT (code) DO NOTHING;

-- 4. Insert Initial Sample Orders for Admin Dashboard
INSERT INTO public.orders (order_number, customer_name, customer_email, items, total_amount, discount_amount, promo_code, payment_method, payment_status, order_status)
VALUES
    ('ORD-1082', 'Aarav Patel', 'aarav@example.com', '[{"name": "Wild Forest Berry", "quantity": 2, "price": 149}]'::jsonb, 298.00, 0, NULL, 'UPI', 'paid', 'delivered'),
    ('ORD-1083', 'Sneha Rao', 'sneha@example.com', '[{"name": "4-Flavour Tasting Box", "quantity": 1, "price": 549}]'::jsonb, 549.00, 0, NULL, 'Card', 'paid', 'processing'),
    ('ORD-1084', 'Rohan Mehta', 'rohan@example.com', '[{"name": "Orchard Kiwi Splash", "quantity": 3, "price": 149}]'::jsonb, 447.00, 0, NULL, 'COD', 'pending', 'pending')
ON CONFLICT (order_number) DO NOTHING;
