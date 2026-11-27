# Isha Real Fruit Smoothies — Next.js 14 + React + Supabase

A full-stack cold-pressed smoothie e-commerce store with an interactive **Storefront + Admin Management Dashboard** connected to **Supabase PostgreSQL**.

---

## 📁 Clean Unified Project Structure (એક જ યુનિફાઇડ પ્રોજેક્ટ સ્ટ્રક્ચર)

```
Isha_Real_Fruit_Smoothy/
│
├── package.json              # Next.js 14, React 18, @supabase/supabase-js
├── next.config.js            # Image CDN domain proxies
├── .env.local                # Supabase URL, Key & Token
├── .env.example              # Environment variables template
├── README.md                 # Project documentation
│
├── app/                      # Next.js App Router
│   ├── layout.jsx            # Global HTML shell & StoreProvider
│   ├── page.jsx              # Main Storefront (Hero, Shop, Lab, Reviews, Newsletter)
│   ├── globals.css           # Global typography, colors & CSS animations
│   │
│   ├── admin/
│   │   └── page.jsx          # ⚡ Full Admin Management Panel (/admin)
│   │
│   └── api/                  # Serverless API endpoints
│       ├── storefront/       # GET: Hydrate store from Supabase
│       ├── products/         # GET, POST: Smoothie catalog & inventory
│       ├── orders/           # GET, POST: Orders with UPI/Card/COD
│       └── reviews/          # GET, POST: Customer ratings & reviews
│
├── components/               # Modular React UI Components
│   ├── Header.jsx            # Adaptive glassmorphic navbar with Admin button
│   ├── HeroSlider.jsx        # 100vh full-screen wipe slider + fruit sprites
│   ├── Marquee.jsx           # Infinite real fruit ticker
│   ├── ShopSection.jsx       # Smoothie grid with category filter pills
│   ├── NutritionLab.jsx      # Inside every bottle nutrition & macro lab
│   ├── StorySection.jsx      # 3-step cold-press process
│   ├── ReviewsSection.jsx    # Verified review cards + Star rating submission form
│   ├── Newsletter.jsx        # VIP Harvest Club + ISHA15 promo banner
│   ├── Footer.jsx            # Footer links & Admin Portal shortcut
│   ├── CartDrawer.jsx        # Slide-over cart + free shipping meter + payment selector
│   ├── AuthModal.jsx         # Sign up / Sign in popup with flavour selector
│   └── QuickViewModal.jsx    # Instant nutrition details popup
│
├── context/
│   └── StoreContext.jsx      # Global React Context (Cart, Auth, Theme, Notifications)
│
├── lib/
│   ├── constants.js          # Sprite CDN, bounding boxes & coordinates
│   └── supabase.js           # Supabase client connected with .env.local
│
├── models/                   # Optional Mongoose models (if using MongoDB)
│   ├── Product.js
│   ├── Order.js
│   ├── Review.js
│   └── Offer.js
│
├── prisma/
│   └── schema.prisma         # Prisma Schema for PostgreSQL
│
├── public/                   # Static public assets
│
└── supabase/                 # 🗄️ Supabase Migrations (અલગ અલગ ટેબલ માઈગ્રેશન ફાઈલો)
    ├── README.md             # How to run migrations in Supabase SQL editor
    └── migrations/
        ├── 01_create_products_table.sql
        ├── 02_create_orders_table.sql
        ├── 03_create_reviews_table.sql
        ├── 04_create_offers_table.sql
        ├── 05_create_profiles_table.sql
        ├── 06_enable_rls_and_policies.sql
        └── 07_seed_initial_catalog.sql
```

---

## 🚀 How to Run the App (કેવી રીતે ચલાવવું)

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run database migrations in Supabase**:
   - Open Supabase Dashboard: [https://supabase.com/dashboard/project/kgawbokrfxqmavkgeirm](https://supabase.com/dashboard/project/kgawbokrfxqmavkgeirm)
   - Click **`>_` SQL Editor** in the left sidebar.
   - Run the files in `supabase/migrations/` (from `01` to `07`).

3. **Start Next.js development server**:
   ```bash
   npm run dev
   ```

4. **Open in your browser**:
   - Storefront: [http://localhost:3000](http://localhost:3000)
   - Admin Panel: [http://localhost:3000/admin](http://localhost:3000/admin)
