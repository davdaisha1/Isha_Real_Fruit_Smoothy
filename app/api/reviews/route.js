import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';
import { DEFAULT_REVIEWS } from '../../../lib/constants';

export async function GET() {
  try {
    const { data, error } = await supabase.from('reviews').select('*').eq('is_approved', true).order('created_at', { ascending: false });
    if (error || !data || !data.length) {
      return NextResponse.json(DEFAULT_REVIEWS);
    }
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(DEFAULT_REVIEWS);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const reviewData = {
      customer_name: body.customerName || body.customer_name,
      flavour: body.flavour,
      rating: Number(body.rating) || 5,
      comment: body.comment,
      is_approved: true
    };

    const { data, error } = await supabase.from('reviews').insert([reviewData]).select();
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }

    return NextResponse.json({ message: 'Review submitted to Supabase', review: data[0] }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
