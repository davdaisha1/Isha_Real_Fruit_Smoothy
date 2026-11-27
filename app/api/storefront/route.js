import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';
import { DEFAULT_PRODUCTS, DEFAULT_REVIEWS } from '../../../lib/constants';

export async function GET() {
  try {
    const [productsRes, reviewsRes, offersRes] = await Promise.all([
      supabase.from('products').select('*').order('created_at', { ascending: false }),
      supabase.from('reviews').select('*').eq('is_approved', true).order('created_at', { ascending: false }),
      supabase.from('offers').select('*').eq('is_active', true)
    ]);

    const products = productsRes.data && productsRes.data.length ? productsRes.data : DEFAULT_PRODUCTS;
    const reviews = reviewsRes.data && reviewsRes.data.length ? reviewsRes.data : DEFAULT_REVIEWS;
    const offers = offersRes.data && offersRes.data.length ? offersRes.data : [
      { code: 'ISHA15', discount_percent: 15, title: 'Get 15% Off Your First Chilled Box' }
    ];

    return NextResponse.json({ products, reviews, offers });
  } catch (error) {
    return NextResponse.json({
      products: DEFAULT_PRODUCTS,
      reviews: DEFAULT_REVIEWS,
      offers: [{ code: 'ISHA15', discount_percent: 15, title: 'Get 15% Off Your First Chilled Box' }]
    });
  }
}
