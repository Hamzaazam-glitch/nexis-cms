"use client";

import React from "react";
import { Shield, FastForward, Heart, Search, Cpu, Smartphone } from "lucide-react";

export default function WhyChooseUs() {
  const highlights = [
    {
      title: "Enterprise Security",
      description: "Encrypted data layers, role restrictions, audit logs, and automatic vulnerability patching.",
      icon: Shield,
      bg: "bg-blue-50 text-blue-600",
    },
    {
      title: "Lightning Fast API",
      description: "Delivered from global edge servers with response times averaging under 40 milliseconds.",
      icon: FastForward,
      bg: "bg-purple-50 text-purple-600",
    },
    {
      title: "Intuitive Interface",
      description: "Zero training required. Marketing, design, and product managers can collaborate seamlessly.",
      icon: Heart,
      bg: "bg-rose-50 text-rose-600",
    },
    {
      title: "SEO Friendly",
      description: "Auto-generated meta schemas, sitemaps, semantic markups, and microdata integrations.",
      icon: Search,
      bg: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Modern Architecture",
      description: "Built on headless, serverless microservices that scale automatically with traffic.",
      icon: Cpu,
      bg: "bg-violet-50 text-violet-600",
    },
    {
      title: "100% Mobile Fluidity",
      description: "Fully responsive layouts designed for on-the-go content editing and updates.",
      icon: Smartphone,
      bg: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative gradient sphere */}
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-18 space-y-4">
          <h2 className="text-xs font-bold tracking-widest uppercase text-brand-purple bg-purple-500/10 px-3 py-1 rounded-full inline-block">
            Why Us
          </h2>
          <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Designed to Scale Your Business
          </p>
          <p className="text-lg text-slate-600 font-sans">
            Our CMS combines absolute developer freedom with robust tools that allow marketing teams to create, edit, and publish content instantly.
          </p>
        </div>

        {/* Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group p-8 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white hover:border-slate-200/80 hover:shadow-xl hover:shadow-slate-200/30 transition-all duration-300"
              >
                {/* Icon bubble */}
                <div className={`inline-flex p-3 rounded-xl ${item.bg} group-hover:scale-105 transition-transform duration-300`}>
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="font-heading font-bold text-lg text-slate-900 mt-6 mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
