"use client";

import { useState } from "react";
import { PaymentModal } from "./payment-modal";

export const PricingSection = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<"Pro" | "Team">("Pro");

  const handleCta = (planName: string) => {
    if (planName === "Free") {
      document
        .getElementById("waitlist")
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (planName === "Pro" || planName === "Team") {
      setSelectedPlan(planName as "Pro" | "Team");
      setModalOpen(true);
    }
  };
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Basic features for individuals.",
      features: [
        "Basic features",
        "Community support",
        "1 Project",
      ],
      cta: "Get Started",
      ctaStyle: "secondary",
    },
    {
      name: "Pro",
      price: "$29",
      description: "Advanced features for professionals.",
      features: [
        "All Free features",
        "Priority support",
        "Advanced analytics",
        "Unlimited Projects",
      ],
      cta: "Get Started",
      ctaStyle: "primary",
      highlight: true,
    },
    {
      name: "Team",
      price: "$99",
      description: "For teams that need more power.",
      features: [
        "All Pro features",
        "Dedicated account manager",
        "SSO",
        "Team collaboration",
      ],
      cta: "Contact Sales",
      ctaStyle: "secondary",
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-black" id="pricing">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-black dark:text-white">
            Simple, Transparent Pricing
          </h2>
          <p className="max-w-[700px] text-zinc-600 dark:text-zinc-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Choose the plan that fits your needs. No hidden fees.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 mt-12 md:grid-cols-3 md:gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col p-6 bg-white dark:bg-black rounded-2xl border ${plan.highlight
                  ? "border-black dark:border-white shadow-lg scale-105 z-10"
                  : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
                }`}
            >
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-black dark:text-white">{plan.name}</h3>
                <p className="text-zinc-600 dark:text-zinc-400">{plan.description}</p>
              </div>
              <div className="mt-4 flex items-baseline text-4xl font-extrabold text-black dark:text-white">
                {plan.price}
                <span className="ml-1 text-xl font-normal text-zinc-600 dark:text-zinc-400">/mo</span>
              </div>
              <ul className="mt-6 space-y-4 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center text-zinc-600 dark:text-zinc-400">
                    <svg
                      className="w-4 h-4 mr-2 text-black dark:text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      ></path>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleCta(plan.name)}
                className={`mt-8 w-full py-3 px-4 rounded-lg font-medium transition-colors ${plan.ctaStyle === "primary"
                    ? "bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                    : "bg-white text-black border border-zinc-200 hover:bg-zinc-50 dark:bg-black dark:text-white dark:border-zinc-800 dark:hover:bg-zinc-900"
                  }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>

      <PaymentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        plan={selectedPlan}
      />
    </section>
  );
};
