"use client";

import React, { useState } from "react";
import { Check, ArrowRight } from "lucide-react";

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState("monthly"); // "monthly" or "yearly"

  const plans = [
    {
      name: "Starter",
      description: "Ideal for personal projects, portfolios, and small blogs.",
      priceMonthly: 19,
      priceYearly: 15,
      features: [
        "1 Active Project",
        "5 Team Members",
        "20,000 API Requests / mo",
        "Community Support",
        "Pre-built Page Templates",
        "Shared CDN assets",
      ],
      cta: "Start Free Trial",
      highlighted: false,
    },
    {
      name: "Professional",
      description: "Best for growing businesses, startups, and marketing teams.",
      priceMonthly: 49,
      priceYearly: 39,
      features: [
        "5 Active Projects",
        "25 Team Members",
        "500,000 API Requests / mo",
        "Priority Email Support (24hr)",
        "Custom Content Schemas",
        "Role-Based Access Control",
        "Private Image Optimization CDN",
        "Webhook Notifications",
      ],
      cta: "Go Professional",
      highlighted: true, // highlighted/featured card
    },
    {
      name: "Enterprise",
      description: "Tailored for heavy enterprise traffic and custom compliance.",
      priceMonthly: "Custom",
      priceYearly: "Custom",
      features: [
        "Unlimited Projects",
        "Unlimited Team Members",
        "Multi-Region Edge Routing",
        "24/7 Dedicated Slack/Phone SLA",
        "SSO & SAML Authentication",
        "Audit Log Reporting APIs",
        "Custom Contracts & Billing",
        "Dedicated Solutions Engineer",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative gradient glowing spheres */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-5">
          <h2 className="text-xs font-bold tracking-widest uppercase text-brand-purple bg-purple-500/10 px-3 py-1 rounded-full inline-block">
            Pricing
          </h2>
          <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Transparent Pricing for Everyone
          </p>
          <p className="text-lg text-slate-600 font-sans">
            Start free on any plan with a 14-day trial. No credit card required. Cancel anytime.
          </p>

          {/* Monthly / Yearly Toggle */}
          <div className="flex items-center justify-center pt-4">
            <div className="relative flex items-center bg-slate-100 p-1.5 rounded-2xl border border-slate-200/50">
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
                  billingPeriod === "monthly"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod("yearly")}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all flex items-center space-x-1.5 ${
                  billingPeriod === "yearly"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <span>Yearly</span>
                <span className="bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-full text-[9px] font-bold">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => {
            const isCustom = typeof plan.priceMonthly === "string";
            const price =
              billingPeriod === "monthly" ? plan.priceMonthly : plan.priceYearly;

            return (
              <div
                key={idx}
                className={`relative flex flex-col justify-between p-8 rounded-3xl transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-slate-900 text-white shadow-xl shadow-slate-900/10 lg:scale-[1.03] lg:-translate-y-2 border border-slate-800"
                    : "bg-slate-50 text-slate-900 border border-slate-200/60 hover:bg-white hover:border-slate-350 hover:shadow-lg hover:shadow-slate-200/30"
                }`}
              >
                {/* Popularity Badge */}
                {plan.highlighted && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-blue to-brand-purple text-white text-[10px] font-bold uppercase tracking-widest px-3.5 py-1 rounded-full shadow-md">
                    Most Popular
                  </span>
                )}

                {/* Plan Header */}
                <div className="space-y-4">
                  <h3 className={`font-heading font-extrabold text-xl ${plan.highlighted ? "text-white" : "text-slate-900"}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-xs leading-relaxed font-sans ${plan.highlighted ? "text-slate-400" : "text-slate-500"}`}>
                    {plan.description}
                  </p>
                  
                  {/* Price */}
                  <div className="pt-2">
                    <span className="font-heading text-4xl font-extrabold">
                      {isCustom ? price : `$${price}`}
                    </span>
                    {!isCustom && (
                      <span className={`text-xs font-semibold ${plan.highlighted ? "text-slate-400" : "text-slate-500"} ml-1`}>
                        / user / month
                      </span>
                    )}
                  </div>
                  {billingPeriod === "yearly" && !isCustom && (
                    <p className="text-[10px] font-semibold text-emerald-500">
                      Billed annually (save ${(plan.priceMonthly - plan.priceYearly) * 12} / yr)
                    </p>
                  )}
                </div>

                {/* Features List */}
                <ul className="space-y-3.5 my-8 flex-1">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start text-xs font-sans">
                      <Check className={`h-4.5 w-4.5 shrink-0 mr-2.5 ${plan.highlighted ? "text-brand-purple" : "text-brand-blue"}`} />
                      <span className={plan.highlighted ? "text-slate-300" : "text-slate-700"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`group w-full font-semibold px-6 py-3.5 rounded-xl text-xs active:scale-[0.98] transition-all flex items-center justify-center space-x-2 ${
                    plan.highlighted
                      ? "bg-white text-slate-900 hover:bg-slate-100 shadow-lg shadow-white/5"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
