"use client";

import React from "react";
import { LogIn, FileEdit, Send, RefreshCw } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      stepNum: "01",
      title: "Login Securely",
      description: "Sign in to your dashboard using multi-factor authentication or SSO integration.",
      icon: LogIn,
      gradient: "from-blue-500 to-indigo-500",
    },
    {
      stepNum: "02",
      title: "Manage Content",
      description: "Add, edit, or customize schemas for blogs, products, careers, or custom pages.",
      icon: FileEdit,
      gradient: "from-indigo-500 to-violet-500",
    },
    {
      stepNum: "03",
      title: "Publish Changes",
      description: "Preview drafts and hit publish. Changes undergo auto-optimization checks.",
      icon: Send,
      gradient: "from-violet-500 to-purple-500",
    },
    {
      stepNum: "04",
      title: "Website Updates",
      description: "API calls reload instantly. Edge webhooks rebuild static frameworks automatically.",
      icon: RefreshCw,
      gradient: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Visual gradients */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-xs font-bold tracking-widest uppercase text-brand-blue bg-blue-500/10 px-3 py-1 rounded-full inline-block">
            Workflow
          </h2>
          <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            How It Works in 4 Steps
          </p>
          <p className="text-lg text-slate-600 font-sans">
            A seamless content publishing pipeline that keeps your developers and marketing team aligned.
          </p>
        </div>

        {/* Steps Flow Grid */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[68px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-blue-200 via-indigo-300 to-purple-200 -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="relative group text-center lg:text-left space-y-4">
                  
                  {/* Step Card Inner */}
                  <div className="flex flex-col items-center lg:items-start space-y-4">
                    {/* Icon container */}
                    <div className="relative flex items-center justify-center">
                      {/* Step Number Badge */}
                      <span className="absolute -top-3.5 -right-3.5 bg-slate-900 text-white font-mono text-xs font-bold px-2 py-0.5 rounded-md shadow-md">
                        {step.stepNum}
                      </span>
                      {/* Circle Wrapper */}
                      <div className={`h-16 w-16 rounded-2xl bg-gradient-to-tr ${step.gradient} text-white flex items-center justify-center shadow-lg shadow-indigo-500/15 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>

                    <h3 className="font-heading font-extrabold text-xl text-slate-900 pt-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-sans max-w-xs mx-auto lg:mx-0">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
