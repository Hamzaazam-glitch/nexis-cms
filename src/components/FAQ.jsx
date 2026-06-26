"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is a Headless CMS and how does NexisCMS work?",
      answer: "A Headless CMS separates the content repository (the 'body') from the presentation layer (the 'head', like your website). NexisCMS stores your blogs, services, and careers in a secure database and delivers them instantly via a global GraphQL/REST API. This allows developers to build any frontend they want while letting marketers write content without editing code.",
    },
    {
      question: "Can I integrate NexisCMS with Next.js or React?",
      answer: "Yes, absolutely! NexisCMS is optimized for React frameworks, especially Next.js. You can fetch content using our lightweight JavaScript SDK, or directly through standard fetch requests. It supports Next.js Server Components, Static Site Generation (SSG), Incremental Static Regeneration (ISR), and Server-Side Rendering (SSR) out of the box.",
    },
    {
      question: "How does Role-Based Access Control (RBAC) work?",
      answer: "RBAC allows you to restrict workspace features based on a user's role. For example, 'Admins' have full read/write/delete access to settings and APIs. 'Editors' can edit and publish blogs or job listings, but cannot view API keys. 'Creators' can write drafts, but cannot publish changes live. This keeps your production website secure.",
    },
    {
      question: "Is there an API rate limit on standard plans?",
      answer: "Starter plans include 20,000 monthly requests with a soft limit. Professional plans support 500,000 requests. If you exceed your limits, we do not shut down your site; we simply alert you and charge a nominal overage fee ($0.05 per 1,000 requests). Enterprise plans feature customized high-throughput SLAs.",
    },
    {
      question: "Can I export my data if I decide to leave?",
      answer: "Yes, you own 100% of your data. You can download your entire content database as structured JSON or CSV files at any time with a single click from the settings panel. Our open API also allows you to perform batch exports programmatically.",
    },
  ];

  const toggleAccordion = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section id="faq" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Decors */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[80px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold tracking-widest uppercase text-brand-blue bg-blue-500/10 px-3 py-1 rounded-full inline-block">
            FAQ
          </h2>
          <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </p>
          <p className="text-lg text-slate-600 font-sans">
            Got questions about NexisCMS? We've got answers.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200/60 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:border-slate-350"
              >
                {/* Header Toggle */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className="h-5 w-5 text-brand-blue shrink-0" />
                    <span className="font-heading font-bold text-slate-900 text-base">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? "transform rotate-180 text-brand-blue" : ""
                    }`}
                  />
                </button>

                {/* Sliding Content */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-96 border-t border-slate-100" : "max-h-0"
                  }`}
                >
                  <div className="p-6 text-sm text-slate-600 leading-relaxed font-sans">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
