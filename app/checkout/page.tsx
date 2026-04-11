'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'motion/react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';

interface AddressForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-script')) return resolve(true);
    const script = document.createElement('script');
    script.id = 'razorpay-script';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart, totalPrice } = useCartStore();
  const { user } = useAuthStore();

  const [form, setForm] = useState<AddressForm>({
    fullName: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [errors, setErrors] = useState<Partial<AddressForm>>({});
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = totalPrice();
  const shipping = 0;
  const total = subtotal + shipping;

  function validate(): boolean {
    const e: Partial<AddressForm> = {};
    if (!form.fullName.trim()) e.fullName = 'Required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) e.phone = '10-digit phone required';
    if (!form.address.trim()) e.address = 'Required';
    if (!form.city.trim()) e.city = 'Required';
    if (!form.state.trim()) e.state = 'Required';
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode)) e.pincode = '6-digit pincode required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handlePayment() {
    if (!validate()) return;
    if (items.length === 0) return;

    setIsProcessing(true);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) throw new Error('Failed to load Razorpay SDK');

      // Create order on server
      const orderRes = await fetch('/api/checkout/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total, receipt: `order_${Date.now()}` }),
      });
      if (!orderRes.ok) throw new Error('Could not create order');
      const order = await orderRes.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Roshni Creations',
        description: `Order of ${items.length} item(s)`,
        order_id: order.id,
        prefill: {
          name: form.fullName,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: '#5C2E2E' },
        handler: async (response: any) => {
          // Verify on server + save order
          const verifyRes = await fetch('/api/checkout/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...response,
              userId: user?.id ?? '',
              totalAmount: total,
              shippingAddress: `${form.address}, ${form.city}, ${form.state} - ${form.pincode}`,
              items,
            }),
          });
          const result = await verifyRes.json();

          if (result.verified) {
            clearCart();
            router.push(`/checkout/success?paymentId=${result.paymentId}&orderId=${order.id}`);
          } else {
            alert('Payment verification failed. Please contact support.');
          }
        },
        modal: {
          ondismiss: () => setIsProcessing(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (response: any) => {
        console.error('Payment failed:', response.error);
        alert(`Payment failed: ${response.error.description}`);
        setIsProcessing(false);
      });
      rzp.open();
    } catch (err: any) {
      console.error(err);
      alert(err.message ?? 'Something went wrong');
      setIsProcessing(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center bg-neutral-cream">
        <div className="text-center">
          <p className="text-xl font-serif text-primary-maroon mb-4">Your cart is empty</p>
          <button
            onClick={() => router.push('/products')}
            className="px-6 py-3 bg-primary-maroon text-white text-sm font-bold tracking-widest hover:bg-primary-burgundy transition-colors"
          >
            SHOP NOW
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-10 bg-neutral-cream">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          className="display-font text-3xl md:text-4xl text-primary-dark mb-10"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Checkout
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left — Address Form */}
          <motion.div
            className="lg:col-span-3 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="bg-white border border-neutral-gray/30 p-6">
              <h2 className="text-lg font-serif text-primary-maroon mb-6">Delivery Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Full Name" error={errors.fullName}>
                  <input
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className={input(errors.fullName)}
                    placeholder="Priya Sharma"
                  />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={input(errors.email)}
                    placeholder="priya@example.com"
                  />
                </Field>
                <Field label="Phone" error={errors.phone}>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={input(errors.phone)}
                    placeholder="9876543210"
                    maxLength={10}
                  />
                </Field>
                <Field label="Pincode" error={errors.pincode}>
                  <input
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    className={input(errors.pincode)}
                    placeholder="400001"
                    maxLength={6}
                  />
                </Field>
                <Field label="Address" error={errors.address} className="sm:col-span-2">
                  <input
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className={input(errors.address)}
                    placeholder="House no., Street, Area"
                  />
                </Field>
                <Field label="City" error={errors.city}>
                  <input
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className={input(errors.city)}
                    placeholder="Mumbai"
                  />
                </Field>
                <Field label="State" error={errors.state}>
                  <input
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className={input(errors.state)}
                    placeholder="Maharashtra"
                  />
                </Field>
              </div>
            </div>
          </motion.div>

          {/* Right — Order Summary */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="bg-white border border-neutral-gray/30 p-6 sticky top-28">
              <h2 className="text-lg font-serif text-primary-maroon mb-5">Order Summary</h2>

              <div className="space-y-3 mb-5 max-h-64 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden border border-neutral-gray/20">
                      {item.image && (
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-primary-dark line-clamp-1">{item.name}</p>
                      <p className="text-xs text-neutral-dark/50">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-bold text-primary-maroon shrink-0">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-neutral-gray/30 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-neutral-dark/70">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-neutral-dark/70">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-base font-bold text-primary-maroon pt-2 border-t border-neutral-gray/30">
                  <span>Total</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="mt-6 w-full bg-linear-to-r from-[#5C2E2E] to-[#6B3838] text-white py-4 text-sm font-bold tracking-widest hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    PROCESSING...
                  </>
                ) : (
                  <>
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    PAY ₹{total.toLocaleString('en-IN')}
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-xs text-neutral-dark/40">
                Secured by Razorpay · 256-bit SSL
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Helpers
function input(err?: string) {
  return `w-full border ${err ? 'border-red-400' : 'border-neutral-gray/40'} px-3 py-2.5 text-sm text-primary-dark bg-neutral-cream focus:outline-none focus:border-primary-maroon transition-colors`;
}

function Field({
  label,
  error,
  children,
  className = '',
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-xs font-bold tracking-widest text-neutral-dark/60 uppercase mb-1.5">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
