"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Layers, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Preview", href: "#preview" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-slate-200/50 py-3 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2.5 group">
            <div className="bg-gradient-to-tr from-brand-blue to-brand-purple p-2 rounded-xl text-white shadow-md shadow-blue-500/10 group-hover:scale-105 transition-transform duration-200">
              <Layers className="h-5 w-5" />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight text-slate-900">
              Nexis<span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">CMS</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-brand-blue transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#preview"
              className="text-sm font-medium text-slate-700 hover:text-brand-blue px-4 py-2 transition-colors"
            >
              Live Demo
            </a>
            <a
              href="#pricing"
              className="group inline-flex items-center justify-center text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 px-4.5 py-2.5 rounded-xl transition-all duration-200 shadow-sm shadow-slate-950/10 hover:shadow-slate-950/20 active:scale-[0.98]"
            >
              Get Started
              <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:outline-none transition-colors duration-200"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 border-b border-slate-200/80 bg-white/95 backdrop-blur-lg shadow-lg transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-blue transition-all"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3 px-3">
            <a
              href="#preview"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-2.5 font-medium text-slate-700 hover:text-brand-blue transition-colors"
            >
              Live Demo
            </a>
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-3 bg-gradient-to-r from-brand-blue to-brand-purple text-white font-semibold rounded-xl shadow-md shadow-blue-500/10 active:scale-[0.98] transition-all"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
