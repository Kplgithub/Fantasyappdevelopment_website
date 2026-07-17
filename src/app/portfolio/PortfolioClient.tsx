"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Sparkles, ExternalLink, Briefcase, Code, Layers, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getApiBase } from "@/utils/api";

interface Category {
  id: string;
  categoryId: string;
  name: string;
  description: string;
}

interface Project {
  _id: string;
  domain: string;
  title: string;
  description: string;
  technology: string;
  image: string;
  category: Category;
  createdAt: string;
  updatedAt: string;
}

interface PortfolioClientProps {
  initialProjects: Project[];
}

export default function PortfolioClient({ initialProjects }: PortfolioClientProps) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Fallback default mock projects if API fails or returns empty data in dev
  useEffect(() => {
    if (initialProjects.length === 0) {
      // Fetch dynamic portfolio list on client mount as fallback
      async function fetchPortfolio() {
        try {
          const response = await fetch(`${getApiBase()}/portfolio`);
          if (response.ok) {
            const resJson = await response.json();
            if (resJson.status && Array.isArray(resJson.data)) {
              setProjects(resJson.data);
            }
          }
        } catch (err) {
          console.error("Client-side fallback portfolio fetch error:", err);
        }
      }
      fetchPortfolio();
    }
  }, [initialProjects]);

  // Construct absolute image URLs correctly
  const getImageUrl = (imagePath?: string) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
      return imagePath;
    }
    const cleanPath = imagePath.startsWith("/") ? imagePath.slice(1) : imagePath;
    return `${getApiBase()}/portfolio/${cleanPath}`;
  };

  // Get dynamic categories list from projects list
  const categoriesList = [
    "All",
    ...Array.from(
      new Set(
        projects
          .map((p) => p.category?.name || "General")
          .filter(Boolean)
      )
    ),
  ];

  // Filtering Logic
  const filteredProjects = projects.filter((project) => {
    const titleMatch = project.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const descMatch = project.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const techMatch = project.technology?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSearch = titleMatch || descMatch || techMatch;

    const projectCat = project.category?.name || "General";
    const matchesCategory = selectedCategory === "All" || projectCat === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Decorative Background Accents */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a03_1px,transparent_1px),linear-gradient(to_bottom,#0f172a03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-brand-indigo/10 to-transparent rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-bl from-brand-violet/10 via-brand-cyan/5 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 relative z-10">
        
        {/* Header Hero Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100/80 text-xs font-bold text-brand-indigo mb-6"
          >
            <Sparkles className="h-3.5 w-3.5" /> Innovation & Engineering
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-outfit text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]"
          >
            Our Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan">Portfolio</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed font-normal"
          >
            Explore our curated showcase of premium custom software development, mobile application launches, and enterprise e-commerce portals.
          </motion.p>
        </div>

        {/* Filter and Search controls wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-sm mb-12 flex flex-col md:flex-row gap-6 justify-between items-center"
        >
          {/* Categories Filter Pills */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categoriesList.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-brand-indigo text-white shadow-sm shadow-brand-indigo/15"
                    : "bg-slate-50 border border-slate-200/80 text-slate-600 hover:bg-slate-100 hover:text-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Field Box */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by technology, name..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/20 focus:border-brand-indigo transition-all text-xs font-medium"
            />
          </div>
        </motion.div>

        {/* Portfolio Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const techTags = project.technology
                ? project.technology.split(",").map((t) => t.trim())
                : [];
              const imageUrl = getImageUrl(project.image);

              return (
                <motion.div
                  key={project._id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="group bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-[0_10px_30px_rgba(0,0,0,0.015)] hover:shadow-[0_20px_40px_-15px_rgba(79,70,229,0.12)] hover:border-brand-indigo/20 transition-all duration-300 flex flex-col h-full"
                >
                  {/* Card Banner Image Section */}
                  <div className="h-52 w-full overflow-hidden bg-slate-100 relative group-hover:cursor-pointer">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover object-top transition-all duration-[4s] ease-in-out group-hover:object-bottom"
                        sizes="(max-w-768px) 100vw, 33vw"
                        unoptimized
                        priority={idx < 3}
                      />
                    ) : (
                      // Dynamic gradient if card image is missing
                      <div className="absolute inset-0 bg-gradient-to-tr from-brand-indigo/20 to-brand-violet/20 flex items-center justify-center">
                        <Briefcase className="h-10 w-10 text-brand-indigo/40" />
                      </div>
                    )}
                    {/* Category Label Overlay */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full text-[10px] font-black text-slate-800 tracking-wider shadow-sm uppercase">
                        {project.category?.name || "General"}
                      </span>
                    </div>
                  </div>

                  {/* Card Main Body */}
                  <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-outfit text-lg font-extrabold text-slate-900 group-hover:text-brand-indigo transition-colors duration-200 line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="text-slate-500 text-xs leading-relaxed font-normal line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-2">
                      {/* Tech stack capsules */}
                      {techTags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {techTags.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 bg-slate-50 border border-slate-200/50 rounded-md text-[9px] font-black text-slate-600 tracking-wider uppercase"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Card Button footer link */}
                      <a
                        href={project.domain}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 bg-slate-50 hover:bg-brand-indigo hover:text-white rounded-2xl text-xs font-bold text-slate-700 transition-all duration-300 flex items-center justify-center gap-1.5 border border-slate-100 hover:border-transparent cursor-pointer hover:shadow-md hover:shadow-brand-indigo/15 group/btn"
                      >
                        Visit Website
                        <ExternalLink className="h-3.5 w-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search Result Indicator */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white border border-slate-200/40 rounded-3xl shadow-sm max-w-md mx-auto mt-12"
          >
            <Layers className="h-10 w-10 text-slate-400 mx-auto mb-3" />
            <h3 className="font-outfit text-sm font-extrabold text-slate-900">No projects found</h3>
            <p className="text-slate-500 text-xs mt-1">
              Try adjusting your filters or search keywords.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
