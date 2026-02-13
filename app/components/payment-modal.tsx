"use client";

import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useState } from "react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: "Pro" | "Team";
}

export function PaymentModal({ isOpen, onClose, plan }: PaymentModalProps) {
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const initialOptions = {
    clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test", // Fallback for dev without env
    currency: "USD",
    intent: "capture",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in zoom-in duration-200">
      <div className="relative w-full max-w-md bg-white p-6 rounded-2xl shadow-xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <button
          className="absolute top-4 right-4 p-2 text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors"
          onClick={onClose}
          aria-label="Close"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <h2 className="text-xl font-bold mb-2 text-black dark:text-white">
          Upgrade to {plan}
        </h2>
        <p className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">
          Secure payment via PayPal. Total:{" "}
          <span className="font-semibold text-black dark:text-white">
            {plan === "Pro" ? "$29.00" : "$99.00"}
          </span>
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 rounded-lg text-sm border border-red-100 dark:border-red-900/30">
            Error: {error}
          </div>
        )}

        <div className="min-h-[150px] flex items-center justify-center">
          <PayPalScriptProvider options={initialOptions}>
            <PayPalButtons
              className="w-full"
              style={{
                layout: "vertical",
                color: "black",
                shape: "rect",
                label: "pay",
                height: 48,
              }}
              createOrder={async () => {
                setError(null);
                try {
                  const res = await fetch("/api/pay/orders", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ plan }),
                  });
                  const order = await res.json();
                  throw new Error(order.error || "Order creation failed");
                } catch (err: unknown) {
                  const errorMsg =
                    err instanceof Error ? err.message : "Failed to initialize payment";
                  setError(errorMsg);
                  throw err;
                }
              }}
              onApprove={async (data) => {
                try {
                  const res = await fetch(
                    `/api/pay/orders/${data.orderID}/capture`,
                    {
                      method: "POST",
                    }
                  );
                  const result = await res.json();
                  if (result.ok) {
                    alert(
                      `Payment Successful! Order ID: ${result.payment.orderId}`
                    );
                    onClose();
                  } else {
                    throw new Error(result.error || "Capture failed");
                  }
                } catch (err: unknown) {
                  const errorMsg =
                    err instanceof Error ? err.message : "Failed to capture payment";
                  setError(errorMsg);
                }
              }}
              onError={(err) => {
                console.error("PayPal Button Error:", err);
                setError("PayPal encountered an error. Please try again.");
              }}
            />
          </PayPalScriptProvider>
        </div>

        <p className="mt-4 text-xs text-center text-zinc-400 dark:text-zinc-500">
          Powered by PayPal &bull; Secure Checkout
        </p>
      </div>
    </div>
  );
}
