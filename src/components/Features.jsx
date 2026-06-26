"use client";

import React from "react";
import {
  BookOpen,
  Briefcase,
  UserPlus,
  Lock,
  UserCheck,
  Zap,
  Smartphone,
  Code,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Blog Management",
      description: "Draft, edit, organize and schedule articles with a rich text editor and SEO fields.",
      icon: BookOpen,
      color: "from-blue-500 to-indigo-500",
    },
    {
      title: "Service Management",
      description: "Manage product descriptions, service catalogs, features and pricing tiers easily.",
      icon: Briefcase,
      color: "from-violet-500 to-purple-500",
    },
    {
      title: "Career Management",
      description: "Publish job listings, view application forms, and manage departments dynamically.",
      icon: UserPlus,
      color: "from-fuchsia-500 to-pink-500",
    },
    {
      title: "Secure Authentication",
      description: "State-of-the-art authentication with MFA, social logins, and token verification.",
      icon: Lock,
      color: "from-emerald-500 to-teal-500",
    },
    {
      title: "Role-Based Access",
      description: "Grant precise permissions for admins, editors, creators, and analysts.",
      icon: UserCheck,
      color: "from-amber-500 to-orange-500",
    },
    {
      title: "Fast Performance",
      description: "Optimized server responses, instant image CDN compression, and edge caching.",
      icon: Zap,
      color: "from-yellow-500 to-amber-500",
    },
    {
      title: "Responsive Design",
      description: "A dashboard designed for fluid navigation across mobile, tablet, and desktop.",
      icon: Smartphone,
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "API Ready",
      description: "Query content via GraphQL, REST APIs, or SDKs with auto-generated docs.",
      icon: Code,
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <section id="features" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Decors */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-18 space-y-4">
          <h2 className="text-xs font-bold tracking-widest uppercase text-brand-blue bg-blue-500/10 px-3 py-1 rounded-full inline-block">
            Features
          </h2>
          <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Designed for Modern Web Creators
          </p>
          <p className="text-lg text-slate-600 font-sans leading-relaxed">
            Everything you need to publish content, customize schemas, configure access controls, and speed up website deployment.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group relative glass-card p-6 rounded-2xl hover:bg-white hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Icon Container with gradient background */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-tr ${feature.color} text-white shadow-md shadow-slate-100 group-hover:scale-105 transition-transform duration-300`}>
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="font-heading font-bold text-lg text-slate-900 mt-5 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 font-sans leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
