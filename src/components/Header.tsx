"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const services = [
    {
      name: "Cricket App Development",
      desc: "IPL, BBL, and international matches",
      href: "/services/fantasy-cricket-app-development",
    },
    {
      name: "Football App Development",
      desc: "EPL, La Liga, and World Cup leagues",
      href: "/services/fantasy-football-app-development",
    },
    {
      name: "Basketball App Development",
      desc: "NBA and EuroLeague integration",
      href: "/services/fantasy-basketball-app-development",
    },
    {
      name: "Hockey App Development",
      desc: "NHL and international league setups",
      href: "/services/fantasy-hockey-app-development",
    },
    {
      name: "Baseball App Development",
      desc: "MLB and local league configurations",
      href: "/services/fantasy-baseball-app-development",
    },
    {
      name: "Kabaddi App Development",
      desc: "PKL and regional tournament setups",
      href: "/services/fantasy-kabaddi-app-development",
    },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-200/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/fantasy-logo.webp"
                alt="Fantasy App Development"
                width={612}
                height={408}
                className="h-24 w-auto object-contain"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200"
            >
              Home
            </Link>
            <a
              href="/about-us"
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200"
            >
              About Us
            </a>

            {/* Dropdown Menu */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200 focus:outline-none py-2 cursor-pointer">
                Fantasy Sports <ChevronDown className="h-4 w-4" />
              </button>

              {/* Dropdown Content */}
              {isServicesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-80 bg-white border border-slate-200/80 rounded-2xl p-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.08)] space-y-1 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 border-8 border-transparent border-b-white" />
                  {services.map((item) => (
                    <Link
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
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/portfolio"
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200"
            >
              Portfolio
            </Link>
            <Link
              href="/blogs"
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors duration-200"
            >
              Contact Us
            </Link>
          </nav>

          {/* Book Demo Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-brand-indigo hover:bg-indigo-700 shadow-[0_10px_25px_rgba(16,120,248,0.15)] hover:scale-[1.02] transition-all duration-200 cursor-pointer"
            >
              Book a Free Demo
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close main menu" : "Open main menu"}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none transition-colors"
            >
              <svg
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[500px] border-b border-slate-200/50 bg-white" : "max-h-0"}`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-3 rounded-md text-base font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50"
          >
            Home
          </Link>
          <Link
            href="/about-us"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-3 rounded-md text-base font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50"
          >
            About Us
          </Link>

          {/* Mobile Dropdown Collapsible */}
          <div>
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="w-full flex items-center justify-between px-3 py-3 rounded-md text-base font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 focus:outline-none"
            >
              <span>Fantasy Sports</span>
              <ChevronDown
                className={`h-4 w-4 transform transition-transform ${isServicesOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isServicesOpen && (
              <div className="pl-6 space-y-1">
                {services.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => {
                      setIsOpen(false);
                      setIsServicesOpen(false);
                    }}
                    className="block px-3 py-2 rounded-md text-sm font-medium text-slate-500 hover:text-brand-indigo"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/portfolio"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-3 rounded-md text-base font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50"
          >
            Portfolio
          </Link>
          <Link
            href="/blogs"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-3 rounded-md text-base font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-3 rounded-md text-base font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50"
          >
            Contact Us
          </Link>

          <div className="pt-4 pb-2 px-3">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-3 rounded-full text-base font-semibold text-white bg-brand-indigo hover:bg-indigo-700 shadow-[0_4px_15px_rgba(16,120,248,0.15)] transition-all"
            >
              Book a Free Demo
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
