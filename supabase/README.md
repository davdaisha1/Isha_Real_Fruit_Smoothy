# Isha Real Fruit Smoothies - Supabase Setup & Migrations

All tables, indexes, Row Level Security (RLS) policies, and sample data for the project.

---

## 🚀 Quick Setup (1-Click in Supabase SQL Editor)

1. Open your [Supabase Dashboard](https://supabase.com/dashboard/project/kgawbokrfxqmavkgeirm)
2. On the left navigation bar, click on **SQL Editor** (icon `>_` terminal/document)
3. Click **+ New Query**
4. Copy the entire contents of [supabase/full_schema_migration.sql](file:///e:/Isha_Real_Fruit_Smoothy/supabase/full_schema_migration.sql)
5. Paste it into the SQL editor and click the green **Run** button (or press `Ctrl + Enter`)
6. Done! All 5 tables (`products`, `orders`, `reviews`, `offers`, `profiles`) and starter seed items are created.
7. Go back to **Table Editor** on the left menu: you will now see all your tables and data populated!

---

## 📂 Step-by-Step Individual Migrations

If you prefer executing migration files one by one:

1. **`01_create_products_table.sql`**: Product catalog with flavour, pricing, stock, badge, and images.
2. **`02_create_orders_table.sql`**: Orders table with customer info, order number, line items (JSONB), status.
3. **`03_create_reviews_table.sql`**: Verified customer reviews with ratings (1-5) and approval flags.
4. **`04_create_offers_table.sql`**: Promo codes (`ISHA15`, `FREESHIP`) and discounts.
5. **`05_create_profiles_table.sql`**: Customer accounts and admin roles.
6. **`06_enable_rls_and_policies.sql`**: Configures Row Level Security and access rules.
7. **`07_seed_initial_catalog.sql`**: Populates products, reviews, offers, and sample orders.

---

## 🔑 Environment Variables (.env.local)

Make sure your root `.env.local` contains:

```env
NEXT_PUBLIC_SUPABASE_URL=https://kgawbokrfxqmavkgeirm.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_uP3dswvMCay1Q-w0ccEFGA_1BMgkoN8
```
