"use client";
import Checkout from "@/Components/Checkout";
import convertToSubCurrency from "@/lib/convertToSubCurrency";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
  throw new Error("Missing NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY env var");
}

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
);

export default function Home() {
  const amount = 50;
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center p-4">
        <div className="bg-emerald-500 p-4 rounded-md text-center text-white">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">
            Sony
          </h1>
          <h2 className="text-2xl">
            Has requested
            <span className="font-bold"> ${amount}</span>
          </h2>
        </div>
        <Elements
          stripe={stripePromise}
          options={{
            mode: "payment",
            amount: convertToSubCurrency(amount),
            currency: "usd",
          }}
        >
          <Checkout amount={amount} />
        </Elements>
        <div className="mt-6 text-sm text-zinc-500">
          Version: {process.env.NEXT_PUBLIC_APP_VERSION ?? "dev"}
        </div>
      </main>
    </div>
  );
}
