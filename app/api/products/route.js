import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';
import { DEFAULT_PRODUCTS } from '../../../lib/constants';

export async function GET() {
  try {
    const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (error || !data || !data.length) {
      return NextResponse.json(DEFAULT_PRODUCTS);
    }
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(DEFAULT_PRODUCTS);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { data, error } = await supabase.from('products').insert([body]).select();
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    return NextResponse.json({ message: 'Product created successfully', product: data[0] }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
