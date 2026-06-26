"use client";

import React from "react";
import { ArrowRight, Mail } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Glow wrapper box */}
        <div className="relative bg-slate-950 rounded-3xl border border-slate-900 overflow-hidden px-8 py-16 md:p-20 text-center shadow-2xl">
          {/* Glowing gradients inside the box */}
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-blue/20 rounded-full blur-[100px]" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-purple/20 rounded-full blur-[100px]" />

          {/* Grid Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] -z-0" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Ready to manage your <br className="hidden sm:inline" />
              content effortlessly?
            </h2>
            <p className="text-slate-400 text-base md:text-lg leading-relaxed font-sans">
              Join thousands of developers and content editors who trust NexisCMS to deliver lightning-fast digital experiences. Try it free today.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href="#pricing"
                className="group w-full sm:w-auto inline-flex items-center justify-center font-semibold bg-gradient-to-r from-brand-blue to-brand-purple hover:from-blue-700 hover:to-purple-700 text-white px-7 py-3.5 rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all duration-200"
              >
                Start Free
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="mailto:support@nexiscms.com"
                className="group w-full sm:w-auto inline-flex items-center justify-center font-semibold bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 text-slate-300 hover:text-white px-7 py-3.5 rounded-xl active:scale-[0.98] transition-all duration-200"
              >
                <Mail className="mr-2 h-4.5 w-4.5" />
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
