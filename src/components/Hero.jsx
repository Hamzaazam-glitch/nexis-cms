"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Play, CheckCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32 bg-white">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[120px] -z-10 animate-drift" />
      <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-purple-400/10 rounded-full blur-[100px] -z-10 animate-drift" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Promo Tag */}
            <div className="inline-flex items-center space-x-2 bg-slate-50 border border-slate-200/60 px-3.5 py-1.5 rounded-full shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-brand-blue animate-ping" />
              <span className="text-xs font-semibold text-slate-600 tracking-wide">
                Next-Gen CMS v4.0 is Live
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] md:leading-[1.05]">
              Powerful Content <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-brand-blue via-brand-purple to-indigo-600 bg-clip-text text-transparent">
                Management System
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg text-slate-600 font-sans max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Manage Blogs, Services, Careers and Website Content from one place. Integrate seamlessly with your codebase using our modern API.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#pricing"
                className="group w-full sm:w-auto inline-flex items-center justify-center font-semibold bg-gradient-to-r from-brand-blue to-brand-purple hover:from-blue-700 hover:to-purple-700 text-white px-7 py-3.5 rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all duration-200"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#preview"
                className="group w-full sm:w-auto inline-flex items-center justify-center font-semibold bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50 px-7 py-3.5 rounded-xl shadow-sm active:scale-[0.98] transition-all duration-200"
              >
                <Play className="mr-2 h-4.5 w-4.5 fill-slate-700 text-slate-700 group-hover:fill-brand-blue group-hover:text-brand-blue transition-colors" />
                Live Demo
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 pt-6 border-t border-slate-100">
              <div className="flex items-center text-slate-500 text-sm">
                <CheckCircle className="h-4.5 w-4.5 text-emerald-500 mr-2" />
                No Credit Card Required
              </div>
              <div className="flex items-center text-slate-500 text-sm">
                <CheckCircle className="h-4.5 w-4.5 text-emerald-500 mr-2" />
                14-Day Free Trial
              </div>
            </div>
          </div>

          {/* Right Mockup Column */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[580px] p-2 bg-slate-100/50 border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-200/50 animate-float-slow">
              <div className="overflow-hidden rounded-xl bg-white border border-slate-200/60 aspect-[4/3] relative">
                <Image
                  src="/dashboard_mockup.png"
                  alt="NexisCMS Dashboard Preview"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Floating Decorative Glass Badges */}
              <div className="absolute -bottom-4 -left-4 glass-card px-4 py-3 rounded-xl flex items-center space-x-3 shadow-md shadow-slate-200/40">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-semibold text-slate-700">API Sync: Active</span>
              </div>
              <div className="absolute -top-4 -right-4 bg-slate-900 text-white px-4 py-3 rounded-xl flex items-center space-x-2 shadow-lg shadow-slate-900/10">
                <span className="text-xs font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  99.9% Uptime
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
