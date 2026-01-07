"use client";

import { Elements } from "@stripe/react-stripe-js";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { stripePromise } from "@/app/stripe";
import { useState } from "react";

// TYPES
interface StripeSectionProps {
  clientSecret: string;
  amount: number;
}

export default function StripePaymentSection({ clientSecret, amount }: StripeSectionProps) {
  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <PaymentForm amount={amount} />
    </Elements>
  );
}

// PAYMENT FORM
interface PaymentFormProps {
  amount: number;
}

function PaymentForm({ amount }: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!stripe || !elements) return;

    setLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/payment-success`,
      },
    });

    if (error) {
      alert(error.message);
    }

    setLoading(false);
  };

  return (
    <div>
      <PaymentElement />

      <button
        onClick={handlePayment}
        disabled={!stripe}
        className="mt-4 w-full bg-green-600 text-white py-3 rounded-xl font-bold"
      >
        {loading ? "Processing..." : `Pay £${amount.toFixed(2)}`}
      </button>
    </div>
  );
}
