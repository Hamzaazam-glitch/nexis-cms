"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Users,
  Settings,
  Bell,
  Search,
  Plus,
  Copy,
  Check,
  TrendingUp,
  Globe,
  ExternalLink,
  ChevronDown,
} from "lucide-react";

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [copiedKey, setCopiedKey] = useState(false);

  const copyApiKey = () => {
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  // Mock data
  const blogs = [
    {
      id: 1,
      title: "Building Modern Interfaces with Tailwind v4",
      category: "Design",
      author: "Sarah Connor",
      status: "Published",
      date: "Jun 24, 2026",
    },
    {
      id: 2,
      title: "Next.js 16 Server Components Architecture",
      category: "Engineering",
      author: "Alex Mercer",
      status: "Published",
      date: "Jun 18, 2026",
    },
    {
      id: 3,
      title: "Optimizing Web Performance for Core Web Vitals",
      category: "Marketing",
      author: "Helena Rostova",
      status: "Draft",
      date: "Jun 14, 2026",
    },
    {
      id: 4,
      title: "How to Build a Seamless SaaS Checkout Flow",
      category: "Guides",
      author: "Dave Grohl",
      status: "Scheduled",
      date: "Jul 01, 2026",
    },
  ];

  const services = [
    {
      id: 1,
      name: "Authentication & Authorization API",
      type: "Microservice",
      calls: "482,109",
      status: "Active",
    },
    {
      id: 2,
      name: "Stripe Billing Integrations",
      type: "Payment Gateway",
      calls: "128,490",
      status: "Active",
    },
    {
      id: 3,
      name: "Auto-Image Compression CDN",
      type: "Storage Service",
      calls: "983,124",
      status: "Active",
    },
    {
      id: 4,
      name: "Legacy Analytics Aggregator",
      type: "Monitoring",
      calls: "3,401",
      status: "Deprecated",
    },
  ];

  const careers = [
    {
      id: 1,
      role: "Senior React Developer",
      dept: "Frontend Engineering",
      location: "Remote (US/Canada)",
      applicants: 142,
      status: "Open",
    },
    {
      id: 2,
      role: "Lead Product Designer",
      dept: "UX / UI Design",
      location: "Hybrid (New York)",
      applicants: 89,
      status: "Open",
    },
    {
      id: 3,
      role: "DevOps Engineer",
      dept: "Infrastructure",
      location: "Remote (Europe)",
      applicants: 61,
      status: "Open",
    },
    {
      id: 4,
      role: "Sales Account Executive",
      dept: "Growth / Sales",
      location: "Onsite (San Francisco)",
      applicants: 114,
      status: "Closed",
    },
  ];

  return (
    <section id="preview" className="py-24 bg-white relative overflow-hidden">
      {/* Glow ambient backgrounds */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold tracking-widest uppercase text-brand-purple bg-purple-500/10 px-3 py-1 rounded-full inline-block">
            Dashboard Preview
          </h2>
          <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            See the Platform in Action
          </p>
          <p className="text-lg text-slate-600 font-sans">
            Try switching tabs to preview the powerful CMS interface. Real data, real flexibility, no complexity.
          </p>
        </div>

        {/* Dashboard Shell Container (Macbook Window) */}
        <div className="w-full bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-800 p-1.5 md:p-3 relative z-10">
          
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800/80 bg-slate-900/90">
            {/* Window controls */}
            <div className="flex items-center space-x-2">
              <span className="h-3 w-3 rounded-full bg-rose-500 inline-block" />
              <span className="h-3 w-3 rounded-full bg-amber-500 inline-block" />
              <span className="h-3 w-3 rounded-full bg-emerald-500 inline-block" />
            </div>
            
            {/* Browser search address bar */}
            <div className="hidden sm:flex items-center justify-center bg-slate-800/50 text-slate-400 text-xs px-24 py-1.5 rounded-lg border border-slate-700/50 space-x-2 font-mono">
              <Globe className="h-3.5 w-3.5" />
              <span>dashboard.nexiscms.com/crm-workspace</span>
            </div>

            <div className="flex items-center space-x-3 text-slate-400">
              <Bell className="h-4 w-4 hover:text-white cursor-pointer" />
              <span className="h-5 w-px bg-slate-800" />
              <div className="h-6 w-6 rounded-full bg-gradient-to-tr from-brand-blue to-brand-purple" />
            </div>
          </div>

          {/* Main App Layout */}
          <div className="flex flex-col lg:flex-row bg-slate-950 min-h-[580px] text-slate-100 rounded-b-xl overflow-hidden">
            
            {/* 1. Sidebar Navigation */}
            <aside className="w-full lg:w-60 bg-slate-900/40 p-4 border-r border-slate-800/80 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search cms..."
                    className="w-full bg-slate-950 border border-slate-850 pl-9 pr-4 py-2 text-xs rounded-xl focus:outline-none focus:border-brand-blue text-slate-300 placeholder-slate-500"
                    disabled
                  />
                </div>

                {/* Nav list */}
                <nav className="space-y-1.5">
                  <button
                    onClick={() => setActiveTab("dashboard")}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      activeTab === "dashboard"
                        ? "bg-brand-blue text-white shadow-md shadow-blue-500/10"
                        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                    }`}
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Dashboard</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("blogs")}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      activeTab === "blogs"
                        ? "bg-brand-blue text-white shadow-md shadow-blue-500/10"
                        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                    }`}
                  >
                    <FileText className="h-4 w-4" />
                    <span>Blog Posts</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("services")}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      activeTab === "services"
                        ? "bg-brand-blue text-white shadow-md shadow-blue-500/10"
                        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                    }`}
                  >
                    <Briefcase className="h-4 w-4" />
                    <span>Services</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("careers")}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      activeTab === "careers"
                        ? "bg-brand-blue text-white shadow-md shadow-blue-500/10"
                        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                    }`}
                  >
                    <Users className="h-4 w-4" />
                    <span>Careers</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("settings")}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      activeTab === "settings"
                        ? "bg-brand-blue text-white shadow-md shadow-blue-500/10"
                        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                    }`}
                  >
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </button>
                </nav>
              </div>

              {/* User Profile Card */}
              <div className="flex items-center space-x-3 p-2 bg-slate-950/40 rounded-xl border border-slate-900">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center font-heading font-extrabold text-sm text-white">
                  JD
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">John Doe</h4>
                  <p className="text-[10px] text-slate-500">Project Admin</p>
                </div>
              </div>
            </aside>

            {/* 2. Main content area */}
            <main className="flex-1 p-6 space-y-6 overflow-y-auto custom-scrollbar">
              
              {/* Header inside dashboard */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-4">
                <div>
                  <h3 className="text-lg font-bold font-heading text-slate-100 capitalize">
                    {activeTab === "dashboard" ? "System Overview" : `${activeTab} Management`}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Manage and review database content models in real-time.
                  </p>
                </div>
                <div>
                  <button className="inline-flex items-center bg-brand-blue hover:bg-blue-600 text-white text-xs font-bold px-3 py-2 rounded-lg transition-colors">
                    <Plus className="mr-1.5 h-3.5 w-3.5" />
                    Create New
                  </button>
                </div>
              </div>

              {/* DYNAMIC VIEWS */}
              {activeTab === "dashboard" && (
                <div className="space-y-6">
                  {/* Analytics Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-slate-900/40 border border-slate-850 p-4.5 rounded-xl space-y-2">
                      <p className="text-xs text-slate-400 font-medium">Pageviews Today</p>
                      <h4 className="text-2xl font-extrabold font-heading text-white">128,430</h4>
                      <p className="text-[10px] text-emerald-400 flex items-center">
                        <TrendingUp className="mr-1 h-3 w-3" />
                        +12.3% vs yesterday
                      </p>
                    </div>
                    <div className="bg-slate-900/40 border border-slate-850 p-4.5 rounded-xl space-y-2">
                      <p className="text-xs text-slate-400 font-medium">Total Articles</p>
                      <h4 className="text-2xl font-extrabold font-heading text-white">48</h4>
                      <p className="text-[10px] text-emerald-400 flex items-center">
                        <TrendingUp className="mr-1 h-3 w-3" />
                        +4 new this week
                      </p>
                    </div>
                    <div className="bg-slate-900/40 border border-slate-850 p-4.5 rounded-xl space-y-2">
                      <p className="text-xs text-slate-400 font-medium">API Requests (Month)</p>
                      <h4 className="text-2xl font-extrabold font-heading text-white">1.2M</h4>
                      <p className="text-[10px] text-slate-400 flex items-center">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />
                        99.99% system health
                      </p>
                    </div>
                    <div className="bg-slate-900/40 border border-slate-850 p-4.5 rounded-xl space-y-2">
                      <p className="text-xs text-slate-400 font-medium">Active Applications</p>
                      <h4 className="text-2xl font-extrabold font-heading text-white">35</h4>
                      <p className="text-[10px] text-indigo-400 flex items-center">
                        <TrendingUp className="mr-1 h-3 w-3" />
                        12 pending review
                      </p>
                    </div>
                  </div>

                  {/* SVG Chart Panel */}
                  <div className="bg-slate-900/30 border border-slate-850 rounded-xl p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                          Traffic Metrics (Monthly Page Views)
                        </h4>
                        <p className="text-[10px] text-slate-500">Analytics calculated in Eastern Standard Time</p>
                      </div>
                      <div className="flex items-center space-x-2 text-[10px] bg-slate-900 border border-slate-850 px-2.5 py-1 rounded-md text-slate-300">
                        <span>Jan - Jun 2026</span>
                        <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                      </div>
                    </div>

                    {/* SVG Line/Area Chart */}
                    <div className="relative h-48 w-full">
                      <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {/* Grid lines */}
                        <line x1="0" y1="40" x2="500" y2="40" stroke="#1e293b" strokeDasharray="3" strokeWidth="0.5" />
                        <line x1="0" y1="90" x2="500" y2="90" stroke="#1e293b" strokeDasharray="3" strokeWidth="0.5" />
                        <line x1="0" y1="140" x2="500" y2="140" stroke="#1e293b" strokeDasharray="3" strokeWidth="0.5" />
                        
                        {/* Area gradient under line */}
                        <path
                          d="M 0 170 C 80 150, 120 70, 200 90 C 280 110, 320 30, 400 45 C 450 50, 500 10, 500 10 L 500 200 L 0 200 Z"
                          fill="url(#chartGradient)"
                        />
                        {/* Smooth Line path */}
                        <path
                          d="M 0 170 C 80 150, 120 70, 200 90 C 280 110, 320 30, 400 45 C 450 50, 500 10, 500 10"
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="2.5"
                        />
                        {/* Coordinate points */}
                        <circle cx="200" cy="90" r="4" fill="#60a5fa" stroke="#1e3a8a" strokeWidth="2" />
                        <circle cx="400" cy="45" r="4" fill="#60a5fa" stroke="#1e3a8a" strokeWidth="2" />
                        <circle cx="500" cy="10" r="4" fill="#60a5fa" stroke="#1e3a8a" strokeWidth="2" />
                      </svg>
                      {/* Months labels */}
                      <div className="flex justify-between text-[9px] text-slate-500 mt-2 font-mono">
                        <span>JAN (32K)</span>
                        <span>FEB (45K)</span>
                        <span>MAR (72K)</span>
                        <span>APR (85K)</span>
                        <span>MAY (110K)</span>
                        <span>JUN (128K)</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "blogs" && (
                <div className="overflow-x-auto custom-scrollbar">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-900 text-slate-400 font-semibold uppercase tracking-wider">
                        <th className="pb-3 pr-4">Title</th>
                        <th className="pb-3 px-4">Category</th>
                        <th className="pb-3 px-4">Author</th>
                        <th className="pb-3 px-4">Status</th>
                        <th className="pb-3 px-4">Date</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900/60">
                      {blogs.map((blog) => (
                        <tr key={blog.id} className="text-slate-300 hover:bg-slate-900/10">
                          <td className="py-3.5 pr-4 font-bold text-slate-100 max-w-[200px] truncate">
                            {blog.title}
                          </td>
                          <td className="py-3.5 px-4 text-slate-400">{blog.category}</td>
                          <td className="py-3.5 px-4">{blog.author}</td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                blog.status === "Published"
                                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                                  : blog.status === "Draft"
                                  ? "bg-slate-800 text-slate-400 border border-slate-700"
                                  : "bg-blue-500/15 text-blue-400 border border-blue-500/20"
                              }`}
                            >
                              {blog.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-400 font-mono">{blog.date}</td>
                          <td className="py-3.5 text-right font-medium text-slate-400 hover:text-white cursor-pointer">
                            Edit
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === "services" && (
                <div className="overflow-x-auto custom-scrollbar">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-900 text-slate-400 font-semibold uppercase tracking-wider">
                        <th className="pb-3 pr-4">Service Name</th>
                        <th className="pb-3 px-4">Category</th>
                        <th className="pb-3 px-4">Monthly API Calls</th>
                        <th className="pb-3 px-4">Status</th>
                        <th className="pb-3 text-right">Settings</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900/60">
                      {services.map((service) => (
                        <tr key={service.id} className="text-slate-300 hover:bg-slate-900/10">
                          <td className="py-3.5 pr-4 font-bold text-slate-100">
                            {service.name}
                          </td>
                          <td className="py-3.5 px-4 text-slate-400">{service.type}</td>
                          <td className="py-3.5 px-4 font-mono">{service.calls}</td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                service.status === "Active"
                                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                                  : "bg-rose-500/15 text-rose-400 border border-rose-500/20"
                              }`}
                            >
                              {service.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right text-slate-400 hover:text-white cursor-pointer">
                            <ExternalLink className="inline h-3.5 w-3.5" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === "careers" && (
                <div className="overflow-x-auto custom-scrollbar">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-900 text-slate-400 font-semibold uppercase tracking-wider">
                        <th className="pb-3 pr-4">Job Title</th>
                        <th className="pb-3 px-4">Department</th>
                        <th className="pb-3 px-4">Location</th>
                        <th className="pb-3 px-4">Applicants</th>
                        <th className="pb-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900/60">
                      {careers.map((career) => (
                        <tr key={career.id} className="text-slate-300 hover:bg-slate-900/10">
                          <td className="py-3.5 pr-4 font-bold text-slate-100">
                            {career.role}
                          </td>
                          <td className="py-3.5 px-4 text-slate-400">{career.dept}</td>
                          <td className="py-3.5 px-4 text-slate-400">{career.location}</td>
                          <td className="py-3.5 px-4 font-mono">{career.applicants}</td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                career.status === "Open"
                                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                                  : "bg-rose-500/15 text-rose-400 border border-rose-500/20"
                              }`}
                            >
                              {career.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === "settings" && (
                <div className="space-y-6">
                  {/* API Credentials */}
                  <div className="bg-slate-900/40 border border-slate-850 p-5 rounded-xl space-y-4">
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">API Credentials</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Use this token to query your content schemas remotely.</p>
                    </div>

                    <div className="flex items-center space-x-3 bg-slate-950 p-3 rounded-lg border border-slate-900">
                      <code className="text-xs text-slate-300 font-mono flex-1 overflow-hidden truncate">
                        nexis_pk_live_d8a4f9104b281f6217c093a8
                      </code>
                      <button
                        onClick={copyApiKey}
                        className="p-1.5 rounded-md hover:bg-slate-900 text-slate-400 hover:text-white transition-colors"
                      >
                        {copiedKey ? <Check className="h-4.5 w-4.5 text-emerald-400" /> : <Copy className="h-4.5 w-4.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Webhook Configuration */}
                  <div className="bg-slate-900/40 border border-slate-850 p-5 rounded-xl space-y-4">
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">Webhooks</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Send payloads to your deployment server automatically on updates.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Webhook URL</label>
                        <input
                          type="text"
                          value="https://api.mywebsite.com/v1/nexis-webhook"
                          className="w-full bg-slate-950 border border-slate-850 px-3 py-2 text-xs rounded-lg text-slate-400"
                          disabled
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1.5">Active Events</label>
                        <div className="flex items-center space-x-2 bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-400 text-xs">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          <span>Content Publish, Post Delete</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </section>
  );
}
