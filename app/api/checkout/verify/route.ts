import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { db } from '@/app/db';
import { orders, orderItems } from '@/app/db/schema';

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

    return NextResponse.json({ verified: true, paymentId: razorpay_payment_id, orderId: order.id });
  } catch (err: any) {
    console.error('Payment verification / order save failed:', err);
    return NextResponse.json({ verified: false, error: err.message }, { status: 500 });
  }
}
