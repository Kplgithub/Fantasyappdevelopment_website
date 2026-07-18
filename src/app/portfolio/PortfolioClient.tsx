"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Search,
  Sparkles,
  ExternalLink,
  Briefcase,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { getApiBase } from "@/utils/api";

// ─── Brand Blue Palette (Matching Logo) ──────────────────────
// Logo primary:  #2563EB (blue-600)
// Logo accent:   #3B82F6 (blue-500)
// Logo light:    #60A5FA (blue-400)
// Logo glow:     #93C5FD (blue-300)
// Logo bg tint:  #DBEAFE (blue-100)
// Logo bg wash:  #EFF6FF (blue-50)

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

// ─── Magnetic Pill Wrapper ─────────────────────────────────
function MagneticPill({
  children,
  onClick,
  onHoverStart,
  onHoverEnd,
  isActive,
  categoryId,
}: {
  children: React.ReactNode;
  onClick: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  isActive: boolean;
  categoryId: string;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion) return;
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
    onHoverEnd();
  };

  return (
    <motion.button
      ref={btnRef}
      layoutId={`pill-${categoryId}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={onHoverStart}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 300, damping: 20, mass: 0.5 }}
      className={`relative px-4 py-2 rounded-full text-xs font-bold transition-colors duration-300 cursor-pointer overflow-hidden group ${
        isActive ? "text-white" : "text-slate-600 hover:text-slate-800"
      }`}
    >
      {/* Sliding active indicator — Apple-style (Logo Blue) */}
      {isActive && (
        <motion.span
          layoutId="active-pill-bg"
          className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500 rounded-full shadow-sm shadow-blue-500/25 z-0"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}

      {/* Idle background */}
      {!isActive && (
        <span className="absolute inset-0 bg-slate-50 border border-slate-200/80 rounded-full group-hover:bg-blue-50/50 transition-colors" />
      )}

      {/* Hover underline slide — blue */}
      {!isActive && (
        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-gradient-to-r from-blue-600 to-blue-400 group-hover:w-6 transition-all duration-300 rounded-full z-10" />
      )}

      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

// ─── Main Component ────────────────────────────────────────
export default function PortfolioClient({
  initialProjects,
}: PortfolioClientProps) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (initialProjects.length === 0) {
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

  const getImageUrl = (imagePath?: string) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
      return imagePath;
    }
    const cleanPath = imagePath.startsWith("/")
      ? imagePath.slice(1)
      : imagePath;
    return `${getApiBase()}/portfolio/${cleanPath}`;
  };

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

  // Active filter — hovered takes priority
  const activeCategory = hoveredCategory || selectedCategory;

  const filteredProjects = projects.filter((project) => {
    const titleMatch = project.title
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());
    const descMatch = project.description
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());
    const techMatch = project.technology
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesSearch = titleMatch || descMatch || techMatch;

    const projectCat = project.category?.name || "General";
    const matchesCategory =
      activeCategory === "All" || projectCat === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const isPreviewing =
    hoveredCategory && hoveredCategory !== selectedCategory;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 via-white to-slate-50 relative overflow-hidden">
      {/* Decorative Background — Blue themed */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2563eb05_1px,transparent_1px),linear-gradient(to_bottom,#2563eb05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-blue-500/10 to-transparent rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-bl from-blue-400/10 via-blue-300/5 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100/80 text-xs font-bold text-blue-600 mb-6"
          >
            <Sparkles className="h-3.5 w-3.5" /> Innovation & Engineering
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-outfit text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]"
          >
            Our Work{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400">
              Portfolio
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed font-normal"
          >
            Explore our curated showcase of premium custom software
            development, mobile application launches, and enterprise
            e-commerce portals.
          </motion.p>
        </div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-sm mb-6 flex flex-col md:flex-row gap-6 justify-between items-center"
        >
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categoriesList.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <MagneticPill
                  key={cat}
                  categoryId={cat}
                  isActive={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  onHoverStart={() => setHoveredCategory(cat)}
                  onHoverEnd={() => setHoveredCategory(null)}
                >
                  {cat}
                </MagneticPill>
              );
            })}
          </div>

          {/* Search — Blue focus ring */}
          <div className="relative w-full md:w-80 group">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by technology, name..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-xs font-medium"
            />
          </div>
        </motion.div>

        {/* Preview Indicator — Blue themed */}
        <div className="h-8 mb-4 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {isPreviewing && (
              <motion.div
                key={hoveredCategory}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[11px] font-semibold text-blue-600"
              >
                <motion.span
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-blue-500"
                />
                Previewing:{" "}
                <span className="font-bold">{hoveredCategory}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 250, damping: 25 }
          }
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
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
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  transition={{
                    duration: 0.35,
                    delay: prefersReducedMotion ? 0 : idx * 0.04,
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? {}
                      : { y: -6, transition: { duration: 0.25 } }
                  }
                  className="group bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-[0_10px_30px_rgba(0,0,0,0.015)] hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] hover:border-blue-500/20 transition-all duration-300 flex flex-col h-full"
                >
                  {/* Image */}
                  <div className="h-52 w-full overflow-hidden bg-slate-100 relative group-hover:cursor-pointer">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover object-top transition-all duration-[4s] ease-in-out group-hover:object-bottom"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        unoptimized
                        priority={idx < 3}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-blue-400/20 flex items-center justify-center">
                        <Briefcase className="h-10 w-10 text-blue-500/40" />
                      </div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full text-[10px] font-black text-slate-800 tracking-wider shadow-sm uppercase">
                        {project.category?.name || "General"}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-outfit text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors duration-200 line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="text-slate-500 text-xs leading-relaxed font-normal line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-2">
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

                      {/* CTA Button — Blue themed */}
                      <a
                        href={project.domain}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 bg-slate-50 hover:bg-blue-600 hover:text-white rounded-2xl text-xs font-bold text-slate-700 transition-all duration-300 flex items-center justify-center gap-1.5 border border-slate-100 hover:border-transparent cursor-pointer hover:shadow-md hover:shadow-blue-500/20 group/btn"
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

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white border border-slate-200/40 rounded-3xl shadow-sm max-w-md mx-auto mt-12"
          >
            <Layers className="h-10 w-10 text-slate-400 mx-auto mb-3" />
            <h3 className="font-outfit text-sm font-extrabold text-slate-900">
              No projects found
            </h3>
            <p className="text-slate-500 text-xs mt-1">
              Try adjusting your filters or search keywords.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}