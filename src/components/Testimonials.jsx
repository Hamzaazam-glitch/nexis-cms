"use client";

import React from "react";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Marcus Aurelius",
      role: "Lead Frontend Engineer",
      company: "Acme Corp",
      initials: "MA",
      color: "from-blue-500 to-indigo-500",
      quote: "NexisCMS transformed our publishing workflow. We migrated our entire documentation and blog in a weekend. The GraphQL API speed is absolutely phenomenal.",
    },
    {
      name: "Diana Prince",
      role: "Head of Marketing",
      company: "Vanguard Retail",
      initials: "DP",
      color: "from-purple-500 to-pink-500",
      quote: "As a marketer, I used to rely on developers for every landing page tweak. Now, I can publish services and careers directly. The UI is incredibly user-friendly.",
    },
    {
      name: "Arthur Dent",
      role: "VP of Product",
      company: "Galaxy Group",
      initials: "AD",
      color: "from-amber-500 to-orange-500",
      quote: "Role-based access and API versioning solved our security concerns instantly. We've scaled to millions of views without experiencing a single millisecond of downtime.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-18 space-y-4">
          <h2 className="text-xs font-bold tracking-widest uppercase text-brand-blue bg-blue-500/10 px-3 py-1 rounded-full inline-block">
            Social Proof
          </h2>
          <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Loved by Product & Marketing Teams
          </p>
          <p className="text-lg text-slate-600 font-sans">
            Hear from industry leaders who have scaled their web publishing with NexisCMS.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="relative p-8 bg-white border border-slate-200/60 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-slate-200/30 hover:border-slate-300 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Quote Mark Decoration */}
              <Quote className="absolute top-6 right-6 h-10 w-10 text-slate-100 -z-0" />

              <div className="space-y-4 relative z-10">
                {/* 5 Stars */}
                <div className="flex items-center space-x-0.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 italic text-sm leading-relaxed font-sans">
                  "{review.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center space-x-3.5 pt-6 border-t border-slate-100 mt-6 relative z-10">
                {/* Avatar Placeholder */}
                <div className={`h-11 w-11 rounded-full bg-gradient-to-tr ${review.color} flex items-center justify-center text-white font-bold text-sm tracking-wider shadow-sm`}>
                  {review.initials}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 leading-tight">
                    {review.name}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {review.role} &middot; <span className="font-semibold">{review.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
