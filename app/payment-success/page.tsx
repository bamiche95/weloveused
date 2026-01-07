"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BASE_URL } from "@/app/config";
import { useCart } from "@/app/context/CartContext";

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const paymentIntent = searchParams.get("payment_intent");
  const { clearCart } = useCart();

  const [loading, setLoading] = useState(true);
  const [orderUpdated, setOrderUpdated] = useState(false);

  useEffect(() => {
    async function verifyPayment() {
      if (!paymentIntent) return;

      try {
        const res = await fetch(`${BASE_URL}api/orders/payment-success`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ paymentIntent }),
        });

        const data = await res.json();

        if (res.ok) {
          setOrderUpdated(true);
          clearCart(); // Clear cart after confirmed payment
        }
      } catch (err) {
        console.error(err);
      }

      setLoading(false);
    }

    verifyPayment();
  }, [paymentIntent]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Verifying Payment...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-4xl font-bold text-green-600 mb-4">Payment Successful 🎉</h1>

      {orderUpdated ? (
        <>
          <p className="text-lg mb-3">Thank you! Your payment has been confirmed.</p>
          <p className="text-gray-600 mb-8">You will receive an email shortly with your order details.</p>
        </>
      ) : (
        <p className="text-red-600 mb-8">We could not update your order, but your payment succeeded.</p>
      )}

      <a
        href="/shop?sort=newest&page=1"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold"
      >
        Continue Shopping
      </a>
    </div>
  );
}
