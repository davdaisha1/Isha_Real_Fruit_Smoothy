import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';

export async function GET() {
  try {
    const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    return NextResponse.json(data || []);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const orderNumber = 'ISHA-' + Math.floor(1000 + Math.random() * 9000);
    
    const orderData = {
      order_number: orderNumber,
      customer_name: body.customerName || body.customer_name || 'Guest Sipper',
      customer_email: body.customerEmail || body.customer_email || 'guest@isha.com',
      items: body.items || [],
      total_amount: Number(body.totalAmount || body.total_amount || 0),
      discount_amount: Number(body.discountAmount || body.discount_amount || 0),
      promo_code: body.promoCode || body.promo_code || null,
      payment_method: body.paymentMethod || body.payment_method || 'UPI',
      payment_status: (body.paymentMethod === 'COD' || body.payment_method === 'COD') ? 'pending' : 'paid',
      order_status: 'processing'
    };

    const { data, error } = await supabase.from('orders').insert([orderData]).select();
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }

    return NextResponse.json({ message: 'Order placed in Supabase', order: data[0] }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
