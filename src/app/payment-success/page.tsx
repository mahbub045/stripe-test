"use client";
import { useSearchParams } from "next/navigation";

export default function PaymentSuccess() {
  const searchParams = useSearchParams();
  const amount = searchParams?.get("amount") ?? "0";

  return (
    <main className="max-w-6xl mx-auto p-10 text-white text-center border m-10 rounded-md bg-linear-to-tr from-blue-500 to-purple-500">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-4">Payment Successful!</h1>
        <p className="text-lg">
          Thank you for your payment of{" "}
          <span className="font-bold">${amount}</span>.
        </p>
        <button
          className="mt-4 px-4 py-2 bg-blue-600 rounded text-white cursor-pointer"
          onClick={() => (window.location.href = "/")}
        >
          Return to Home
        </button>
      </div>
    </main>
  );
}
