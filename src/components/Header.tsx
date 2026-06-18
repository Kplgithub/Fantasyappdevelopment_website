"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const services = [
    { name: "Cricket App Development", desc: "IPL, BBL, and international matches", href: "#lobby" },
    { name: "Football App Development", desc: "EPL, La Liga, and World Cup leagues", href: "#lobby" },
    { name: "Basketball App Development", desc: "NBA and EuroLeague integration", href: "#lobby" },
    { name: "White-Label Software", desc: "Pre-built, ready-to-launch solutions", href: "#lobby" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-200/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-outfit text-2xl font-extrabold tracking-tight text-slate-900">
                FANTASY<span className="text-brand-indigo">APP</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200">
              Home
            </Link>
            <a href="#about" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200">
              About Us
            </a>

            {/* Dropdown Menu */}
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200 focus:outline-none py-2 cursor-pointer"
              >
                Fantasy Sports <ChevronDown className="h-4 w-4" />
              </button>

              {/* Dropdown Content */}
              {isServicesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-80 bg-white border border-slate-200/80 rounded-2xl p-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.08)] space-y-1 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 border-8 border-transparent border-b-white" />
                  {services.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="block p-3 rounded-xl hover:bg-slate-50 group transition-colors"
                    >
                      <span className="block text-sm font-semibold text-slate-900 group-hover:text-brand-indigo transition-colors">
                        {item.name}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5">
                        {item.desc}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a href="#portfolio" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200">
              Portfolio
            </a>
            <a href="#features" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200">
              Blog
            </a>
            <a href="#contact" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200">
              Contact Us
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-brand-indigo hover:bg-indigo-700 hover:scale-[1.02] shadow-[0_4px_15px_rgba(99,91,255,0.15)] transition-all duration-200"
            >
              Book Demo
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-50 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100 border-b border-slate-200" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="px-2 pt-2 pb-4 space-y-1 bg-white sm:px-3">
          <Link href="/" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50">
            Home
          </Link>
          <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50">
            About Us
          </a>

          {/* Mobile Dropdown Collapsible */}
          <div>
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="w-full flex items-center justify-between px-3 py-3 rounded-md text-base font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 focus:outline-none"
            >
              <span>Fantasy Sports</span>
              <ChevronDown className={`h-4 w-4 transform transition-transform ${isServicesOpen ? "rotate-180" : ""}`} />
            </button>
            {isServicesOpen && (
              <div className="pl-6 space-y-1">
                {services.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => {
                      setIsOpen(false);
                      setIsServicesOpen(false);
                    }}
                    className="block px-3 py-2 rounded-md text-sm font-medium text-slate-500 hover:text-brand-indigo"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="#portfolio" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50">
            Portfolio
          </a>
          <a href="#features" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50">
            Blog
          </a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-md text-base font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50">
            Contact Us
          </a>
          
          <div className="pt-4 pb-2 px-3">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-3 rounded-full text-base font-semibold text-white bg-brand-indigo hover:bg-indigo-700 shadow-[0_4px_15px_rgba(99,91,255,0.15)] transition-all"
            >
              Book Demo
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
