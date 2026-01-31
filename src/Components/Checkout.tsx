"use client";

import convertToSubCurrency from "@/lib/convertToSubCurrency";
import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";

const Checkout: React.FC<{ amount: number }> = ({ amount }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/create-payment-intent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount: convertToSubCurrency(amount) }),
    })
      .then((res) => res.json())
      .then((data) => {
        setClientSecret(data.clientSecret);
      });
  }, [amount]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    if (!stripe || !elements) {
      return;
    }
    const { error: submitError } = await elements.submit();
    if (submitError) {
      setErrorMessage(submitError.message || "Payment submission failed");
      setLoading(false);
      return;
    }
    const { error } = await stripe.confirmPayment({
      elements,
      clientSecret: clientSecret!,
      confirmParams: {
        return_url: `http://localhost:3000/payment-success?amount=${amount}`,
      },
    });
    if (error) {
      setErrorMessage(error.message || "Payment confirmation failed");
    } else {
      setErrorMessage(null);
    }
    setLoading(false);
  };

  if (!clientSecret && !stripe && !elements) {
    return (
      <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-e-transparent align-[-0.125em] text-surface-700 motion-reduce:animate-[spin_1.5s_linear_infinite] dark:text-white">
        <span className="absolute -m-px h-px overflow-hidden whitespace-nowrap border-0 p-0 [clip:rect(0,0,0,0)]">
          Loading...
        </span>
      </div>
    );
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="bg-emerald-300 p-2 rounded-md w-2xl"
      >
        {clientSecret && <PaymentElement />}
        {errorMessage && <div>{errorMessage}</div>}
        <button
          className="mt-4 w-full rounded-md bg-emerald-800 p-2 font-bold text-white disabled:bg-emerald-200 cursor-pointer disabled:cursor-not-allowed"
          disabled={loading}
        >
          {loading ? "Processing..." : `Pay $${amount}`}
        </button>
        {errorMessage && (
          <div className="mt-4 text-red-600">Error: {errorMessage}</div>
        )}
      </form>
    </div>
  );
};

export default Checkout;
