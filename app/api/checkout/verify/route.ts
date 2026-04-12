import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { db } from '@/app/db';
import { orders, orderItems } from '@/app/db/schema';
import { sendOrderConfirmationEmail } from '@/app/lib/email';
import { createClient } from '@supabase/supabase-js';

export interface CartItemPayload {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
}

export interface VerifyPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  userId: string;
  totalAmount: number;
  shippingAddress: string;
  items: CartItemPayload[];
}

export async function POST(req: NextRequest) {
  try {
    const body: VerifyPayload = await req.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      userId,
      totalAmount,
      shippingAddress,
      items,
    } = body;

    // 1. Verify Razorpay signature
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_SECRET_ID!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ verified: false, error: 'Invalid signature' }, { status: 400 });
    }

    // 2. Insert order
    const [order] = await db
      .insert(orders)
      .values({
        userId,
        totalAmount: totalAmount.toString(),
        orderStatus: 'processing',
        paymentStatus: 'paid',
        shippingAddress,
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
      })
      .returning({ id: orders.id });

    // 3. Insert order items
    if (items.length > 0) {
      await db.insert(orderItems).values(
        items.map((item) => ({
          orderId: order.id,
          productId: item.id,
          quantity: item.quantity,
          priceAtPurchase: item.price.toString(),
        }))
      );
    }

    // 4. Get user email from Supabase
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );
    
    const { data: userData, error: userError } = await supabase.auth.admin.getUserById(userId);
    
    if (userError) {
      console.error('Failed to fetch user data:', userError);
    }
    
    // 5. Send order confirmation email
    if (userData?.user?.email) {
      console.log('Sending order confirmation email to:', userData.user.email);
      
      const emailResult = await sendOrderConfirmationEmail({
        customerEmail: userData.user.email,
        customerName: userData.user.user_metadata?.name || userData.user.email.split('@')[0],
        orderId: order.id.toString(),
        orderDate: new Date().toLocaleDateString('en-IN', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        items: items.map(item => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          image: item.image,
        })),
        totalAmount,
        shippingAddress,
        paymentId: razorpay_payment_id,
      });
      
      if (emailResult.success) {
        console.log('Order confirmation email sent successfully');
      } else {
        console.error('Failed to send order confirmation email:', emailResult.error);
      }
    } else {
      console.error('User email not found for userId:', userId);
    }

    return NextResponse.json({ verified: true, paymentId: razorpay_payment_id, orderId: order.id });
  } catch (err: any) {
    console.error('Payment verification / order save failed:', err);
    return NextResponse.json({ verified: false, error: err.message }, { status: 500 });
  }
}
