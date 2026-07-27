"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import {
  Search,
  Sparkles,
  ExternalLink,
  Briefcase,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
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

// ─── Magnetic Pill ─────────────────────────────────────────
function MagneticPill({
  children,
  onClick,
  onHoverStart,
  isActive,
  isPreview,
  categoryId,
  previewCount,
}: {
  children: React.ReactNode;
  onClick: () => void;
  onHoverStart: () => void;
  isActive: boolean;
  isPreview: boolean;
  categoryId: string;
  previewCount?: number;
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
    // ✅ No onHoverEnd — preview persists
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
        isActive
          ? "text-white"
          : isPreview
          ? "text-blue-700"
          : "text-slate-600 hover:text-slate-800"
      }`}
    >
      {isActive && (
        <motion.span
          layoutId="active-pill-bg"
          className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500 rounded-full shadow-sm shadow-blue-500/25 z-0"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}

      {!isActive && (
        <motion.span
          animate={
            isPreview
              ? { backgroundColor: "#DBEAFE", borderColor: "#93C5FD" }
              : { backgroundColor: "#F8FAFC", borderColor: "#E2E8F0" }
          }
          transition={{ duration: 0.25 }}
          className="absolute inset-0 border rounded-full"
        />
      )}

      {!isActive && (
        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-gradient-to-r from-blue-600 to-blue-400 group-hover:w-6 transition-all duration-300 rounded-full z-10" />
      )}

      <span className="relative z-10 flex items-center gap-1.5">
        {children}
        <AnimatePresence>
          {isPreview && previewCount !== undefined && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5, width: 0 }}
              animate={{ opacity: 1, scale: 1, width: "auto" }}
              exit={{ opacity: 0, scale: 0.5, width: 0 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center justify-center bg-blue-600 text-white text-[9px] font-black rounded-full px-1.5 min-w-[16px] h-4 leading-none"
            >
              {previewCount}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  );
}

// ─── Project Card ──────────────────────────────────────────
function ProjectCard({
  project,
  idx,
  getImageUrl,
  prefersReducedMotion,
}: {
  project: Project;
  idx: number;
  getImageUrl: (path?: string) => string | null;
  prefersReducedMotion: boolean | null;
}) {
  const [isHovered, setIsHovered] = useState(false);

  const techTags = project.technology
    ? project.technology.split(",").map((t) => t.trim())
    : [];
  const imageUrl = getImageUrl(project.image);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -15 }}
      transition={{
        duration: 0.3,
        delay: prefersReducedMotion ? 0 : idx * 0.04,
      }}
      whileHover={
        prefersReducedMotion
          ? {}
          : {
              y: -8,
              transition: { type: "spring", stiffness: 300, damping: 20 },
            }
      }
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group bg-white rounded-3xl overflow-hidden border border-slate-200/60
                 shadow-[0_4px_20px_rgba(0,0,0,0.03)]
                 hover:shadow-[0_24px_50px_-12px_rgba(37,99,235,0.18)]
                 hover:border-blue-400/30
                 transition-shadow transition-colors duration-300
                 flex flex-col h-full"
    >
      <div className="relative h-52 w-full overflow-hidden bg-slate-100 cursor-pointer">
        {imageUrl ? (
          <>
            <motion.div
              className="absolute inset-x-0 top-0 w-full"
              style={{ height: "140%" }}
              animate={{ y: isHovered ? "-28.57%" : "0%" }}
              transition={{
                duration: prefersReducedMotion ? 0 : 4,
                ease: "easeInOut",
              }}
            >
              <img
                src={imageUrl}
                alt={project.title}
                className="w-full h-full object-cover object-top"
              />
            </motion.div>

            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-blue-600/15 via-transparent to-transparent pointer-events-none z-10"
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-blue-400/20 flex items-center justify-center">
            <motion.div
              animate={isHovered ? { scale: 1.15 } : { scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Briefcase className="h-10 w-10 text-blue-500/40" />
            </motion.div>
          </div>
        )}

        <motion.div
          className="absolute top-4 left-4 z-20"
          animate={isHovered ? { y: -2, scale: 1.04 } : { y: 0, scale: 1 }}
          transition={{ duration: 0.25 }}
        >
          <span className="px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full text-[10px] font-black text-slate-800 tracking-wider shadow-sm uppercase">
            {project.category?.name || "General"}
          </span>
        </motion.div>
      </div>

      <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="font-outfit text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors duration-300 line-clamp-1">
            {project.title}
          </h3>

          <motion.div
            className="h-[2px] bg-gradient-to-r from-blue-600 to-blue-400 rounded-full"
            animate={{ width: isHovered ? "100%" : "0%" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />

          <p className="text-slate-500 text-xs leading-relaxed font-normal line-clamp-3 pt-1">
            {project.description}
          </p>
        </div>

        <div className="space-y-4 pt-2">
          {techTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {techTags.map((tech, techIdx) => (
                <motion.span
                  key={tech}
                  animate={
                    isHovered
                      ? {
                          y: -2,
                          backgroundColor: "#EFF6FF",
                          borderColor: "#BFDBFE",
                          color: "#1D4ED8",
                        }
                      : {
                          y: 0,
                          backgroundColor: "#F8FAFC",
                          borderColor: "#E2E8F0",
                          color: "#475569",
                        }
                  }
                  transition={{
                    duration: 0.25,
                    delay: isHovered ? techIdx * 0.05 : 0,
                  }}
                  className="px-2.5 py-1 border rounded-md text-[9px] font-black tracking-wider uppercase"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          )}

          <motion.a
            href={project.domain}
            target="_blank"
            rel="noopener noreferrer"
            animate={
              isHovered
                ? {
                    backgroundColor: "#2563EB",
                    color: "#FFFFFF",
                    borderColor: "rgba(37,99,235,0)",
                    boxShadow: "0 8px 24px -4px rgba(37,99,235,0.35)",
                  }
                : {
                    backgroundColor: "#F8FAFC",
                    color: "#374151",
                    borderColor: "#F1F5F9",
                    boxShadow: "0 0px 0px 0px rgba(37,99,235,0)",
                  }
            }
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full py-3 rounded-2xl text-xs font-bold border
                       flex items-center justify-center gap-1.5 cursor-pointer"
          >
            Visit Website
            <motion.span
              animate={isHovered ? { x: 3, y: -3 } : { x: 0, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </motion.span>
          </motion.a>
        </div>
      </div>
    </motion.div>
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
  const pillGroupRef = useRef<HTMLDivElement>(null);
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

  // ✅ Clear preview when clicking anywhere outside the pill group
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        pillGroupRef.current &&
        !pillGroupRef.current.contains(e.target as Node)
      ) {
        setHoveredCategory(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getImageUrl = (imagePath?: string): string | null => {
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
        projects.map((p) => p.category?.name || "General").filter(Boolean)
      )
    ),
  ];

  const activeDisplayCategory = hoveredCategory ?? selectedCategory;
  const isHoverPreviewActive =
    hoveredCategory !== null && hoveredCategory !== selectedCategory;

  const displayedProjects = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return projects.filter((project) => {
      const matchesSearch =
        project.title?.toLowerCase().includes(q) ||
        project.description?.toLowerCase().includes(q) ||
        project.technology?.toLowerCase().includes(q);
      const projectCat = project.category?.name || "General";
      const matchesCategory =
        activeDisplayCategory === "All" || projectCat === activeDisplayCategory;
      return matchesSearch && matchesCategory;
    });
  }, [projects, searchQuery, activeDisplayCategory]);

  const getCategoryCount = (cat: string) => {
    const q = searchQuery.toLowerCase();
    return projects.filter((p) => {
      const matchesSearch =
        p.title?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.technology?.toLowerCase().includes(q);
      const projectCat = p.category?.name || "General";
      const matchesCat = cat === "All" || projectCat === cat;
      return matchesSearch && matchesCat;
    }).length;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 via-white to-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2563eb05_1px,transparent_1px),linear-gradient(to_bottom,#2563eb05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-blue-500/10 to-transparent rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-gradient-to-bl from-blue-400/10 via-blue-300/5 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 relative z-10">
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
            className="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed"
          >
            Explore our curated showcase of premium custom software development,
            mobile application launches, and enterprise e-commerce portals.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-sm mb-6 flex flex-col md:flex-row gap-6 justify-between items-center"
        >
          {/* ✅ Pill group with ref for outside-click detection */}
          <div
            ref={pillGroupRef}
            className="flex flex-wrap gap-2 w-full md:w-auto"
          >
            {categoriesList.map((cat) => {
              const isActive = selectedCategory === cat;
              const isPreview =
                hoveredCategory === cat && hoveredCategory !== selectedCategory;

              return (
                <MagneticPill
                  key={cat}
                  categoryId={cat}
                  isActive={isActive}
                  isPreview={isPreview}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setHoveredCategory(null);
                  }}
                  onHoverStart={() => setHoveredCategory(cat)}
                  previewCount={isPreview ? getCategoryCount(cat) : undefined}
                >
                  {cat}
                </MagneticPill>
              );
            })}
          </div>

          <div className="relative w-full md:w-80 group">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setHoveredCategory(null); // clear preview when searching
              }}
              placeholder="Search by technology, name..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-xs font-medium"
            />
          </div>
        </motion.div>

        <div className="h-6 mb-4 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {isHoverPreviewActive ? (
              <motion.div
                key={`hover-${hoveredCategory}`}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="text-[11px] font-semibold text-blue-600"
              >
                Previewing{" "}
                <span className="font-black">{hoveredCategory}</span>
                <span className="text-blue-400 font-medium">
                  {" "}— click pill to apply
                </span>
              </motion.div>
            ) : (
              <motion.div
                key={`count-${selectedCategory}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.18 }}
                className="text-[11px] font-semibold text-slate-400"
              >
                Showing{" "}
                <span className="text-slate-700 font-bold">
                  {displayedProjects.length}
                </span>{" "}
                project{displayedProjects.length !== 1 ? "s" : ""}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, idx) => (
              <ProjectCard
                key={project._id}
                project={project}
                idx={idx}
                getImageUrl={getImageUrl}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </AnimatePresence>
        </div>

        {displayedProjects.length === 0 && (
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