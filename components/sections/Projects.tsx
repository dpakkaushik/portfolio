"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, GitBranch, X, TrendingUp, BarChart3, Users, Zap, ChevronRight, Star } from "lucide-react";

const PROJECTS = [
  {
    id: "logistics",
    title: "Logistics Cost Optimization",
    subtitle: "ML-Driven Route & Transport Analytics",
    description:
      "End-to-end machine learning system that optimizes logistics routing and transportation costs using historical trip data, fuel consumption patterns, and route efficiency metrics.",
    longDesc:
      "Built a comprehensive ML pipeline that ingests millions of transport records, engineers features around route efficiency, load factors, and fuel consumption, then applies gradient boosting models to predict optimal routing decisions. Integrated with live fleet management APIs for real-time recommendations.",
    icon: "🚛",
    color: "violet",
    featured: true,
    category: "Machine Learning",
    metrics: [
      { label: "Cost Reduction", value: "18%", icon: TrendingUp },
      { label: "Routes Optimized", value: "1,200+", icon: BarChart3 },
      { label: "Accuracy", value: "94%", icon: Zap },
    ],
    tech: ["Python", "scikit-learn", "XGBoost", "pandas", "SQL", "Power BI", "Azure"],
    architecture: ["Data Ingestion", "Feature Engineering", "ML Training", "REST API", "BI Dashboard"],
    github: "#",
    demo: "#",
  },
  {
    id: "forecasting",
    title: "Demand Forecasting Engine",
    subtitle: "Time-Series ML for Supply Chain",
    description:
      "Production-grade time-series forecasting system combining ARIMA, Prophet, and LSTM models to predict retail demand and supply chain requirements across multiple SKUs.",
    longDesc:
      "Developed an ensemble forecasting platform that automatically selects the best model per SKU based on historical accuracy. Features automated retraining pipelines, anomaly detection, and confidence interval reporting. Deployed as a microservice with a REST API consumed by ERP systems.",
    icon: "📈",
    color: "indigo",
    featured: true,
    category: "Forecasting",
    metrics: [
      { label: "Forecast Accuracy", value: "91%", icon: TrendingUp },
      { label: "SKUs Covered", value: "5,000+", icon: BarChart3 },
      { label: "Planning Horizon", value: "90 days", icon: Zap },
    ],
    tech: ["Python", "Prophet", "LSTM", "ARIMA", "scikit-learn", "FastAPI", "PostgreSQL"],
    architecture: ["Data Collection", "Model Selection", "Ensemble Layer", "API Service", "Monitoring"],
    github: "#",
    demo: "#",
  },
  {
    id: "segmentation",
    title: "Customer Intelligence Platform",
    subtitle: "KMeans Clustering & Marketing Analytics",
    description:
      "Advanced customer segmentation and behavioral analytics platform using unsupervised learning to identify high-value customer clusters and power personalized marketing campaigns.",
    longDesc:
      "Built a full-stack analytics platform processing 2M+ customer records with automated KMeans segmentation, RFM analysis, and churn prediction. Features interactive Tableau dashboards with drill-down capability and automated segment-based email trigger integration.",
    icon: "🎯",
    color: "cyan",
    featured: true,
    category: "Analytics",
    metrics: [
      { label: "Customers Segmented", value: "2M+", icon: Users },
      { label: "Churn Precision", value: "87%", icon: TrendingUp },
      { label: "Revenue Lift", value: "23%", icon: BarChart3 },
    ],
    tech: ["Python", "scikit-learn", "pandas", "Tableau", "SQL", "matplotlib", "seaborn"],
    architecture: ["RFM Calculation", "KMeans Clustering", "Churn Model", "Dashboard", "Campaign API"],
    github: "#",
    demo: "#",
  },
  {
    id: "automation",
    title: "AI Data Automation Agent",
    subtitle: "Intelligent ETL & Reporting Workflows",
    description:
      "AI-powered automation agent that handles end-to-end data pipeline orchestration, automated reporting generation, and anomaly alerts — eliminating manual data work.",
    longDesc:
      "Designed an intelligent workflow automation system using LLM-based agents for natural language report generation, automated data quality checks, and exception-based alerting. Reduced analyst reporting time by 70% while improving data freshness from daily to hourly updates.",
    icon: "🤖",
    color: "amber",
    featured: false,
    category: "AI Automation",
    metrics: [
      { label: "Time Saved", value: "70%", icon: Zap },
      { label: "Reports Automated", value: "40+", icon: BarChart3 },
      { label: "Data Freshness", value: "Hourly", icon: TrendingUp },
    ],
    tech: ["Python", "LLM APIs", "Apache Airflow", "SQL", "Power BI", "REST APIs", "Azure"],
    architecture: ["Data Sources", "Orchestration", "AI Agent Layer", "Quality Checks", "Report Generation"],
    github: "#",
    demo: "#",
  },
];

const COLOR_MAP: Record<string, Record<string, string>> = {
  violet: {
    border: "border-violet-500/25",
    glow: "hover:shadow-violet-500/20",
    badge: "bg-violet-500/15 text-violet-300",
    accent: "text-violet-400",
    bg: "bg-violet-500/10",
    gradient: "from-violet-600/20 to-violet-900/10",
    bar: "bg-violet-500",
  },
  indigo: {
    border: "border-indigo-500/25",
    glow: "hover:shadow-indigo-500/20",
    badge: "bg-indigo-500/15 text-indigo-300",
    accent: "text-indigo-400",
    bg: "bg-indigo-500/10",
    gradient: "from-indigo-600/20 to-indigo-900/10",
    bar: "bg-indigo-500",
  },
  cyan: {
    border: "border-cyan-500/25",
    glow: "hover:shadow-cyan-500/20",
    badge: "bg-cyan-500/15 text-cyan-300",
    accent: "text-cyan-400",
    bg: "bg-cyan-500/10",
    gradient: "from-cyan-600/20 to-cyan-900/10",
    bar: "bg-cyan-500",
  },
  amber: {
    border: "border-amber-500/25",
    glow: "hover:shadow-amber-500/20",
    badge: "bg-amber-500/15 text-amber-300",
    accent: "text-amber-400",
    bg: "bg-amber-500/10",
    gradient: "from-amber-600/20 to-amber-900/10",
    bar: "bg-amber-500",
  },
};

function ProjectModal({
  project,
  onClose,
}: {
  project: (typeof PROJECTS)[0];
  onClose: () => void;
}) {
  const c = COLOR_MAP[project.color];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className={`glass-strong border ${c.border} rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl ${c.bg} flex items-center justify-center text-2xl`}>
              {project.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{project.title}</h3>
              <p className={`text-sm ${c.accent}`}>{project.subtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-slate-300 leading-relaxed mb-6">{project.longDesc}</p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {project.metrics.map((m) => (
            <div key={m.label} className={`${c.bg} rounded-xl p-4 text-center`}>
              <div className={`text-2xl font-black ${c.accent} mb-1`}>{m.value}</div>
              <div className="text-xs text-slate-400">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Architecture flow */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            System Architecture
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            {project.architecture.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className={`px-3 py-1.5 rounded-lg text-xs font-medium ${c.badge}`}>
                  {step}
                </span>
                {i < project.architecture.length - 1 && (
                  <ChevronRight className="w-3 h-3 text-slate-600" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="px-3 py-1 rounded-lg glass border border-white/8 text-slate-300 text-xs">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <a
            href={project.github}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl glass border border-white/10 text-slate-300 text-sm font-semibold hover:border-white/20 transition-colors"
          >
            <GitBranch className="w-4 h-4" />
            GitHub
          </a>
          <a
            href={project.demo}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold"
          >
            <ExternalLink className="w-4 h-4" />
            Live Demo
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
  onClick: () => void;
}) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });
  const c = COLOR_MAP[project.color];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.01 }}
      onClick={onClick}
      className={`relative group glass border ${c.border} rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl ${c.glow}`}
    >
      {/* Gradient top bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${c.gradient.replace("/20", "").replace("/10", "")} opacity-80`}
        style={{ background: `linear-gradient(to right, var(--${project.color}-500, #8b5cf6), transparent)` }}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center text-xl`}>
            {project.icon}
          </div>
          <div className="flex gap-2">
            {project.featured && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-bold">
                <Star className="w-3 h-3" />
                Featured
              </span>
            )}
            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${c.badge}`}>
              {project.category}
            </span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-1 group-hover:gradient-text transition-all">
          {project.title}
        </h3>
        <p className={`text-sm font-medium ${c.accent} mb-3`}>{project.subtitle}</p>
        <p className="text-slate-400 text-sm leading-relaxed mb-5 line-clamp-3">
          {project.description}
        </p>

        {/* Metrics mini */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {project.metrics.map((m) => (
            <div key={m.label} className={`${c.bg} rounded-lg p-3 text-center`}>
              <div className={`text-lg font-black ${c.accent}`}>{m.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Tech pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="px-2 py-0.5 rounded-md glass border border-white/6 text-slate-400 text-xs">
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-2 py-0.5 rounded-md glass border border-white/6 text-slate-500 text-xs">
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="flex gap-3">
            <button
              onClick={(e) => { e.stopPropagation(); }}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white text-xs font-medium transition-colors"
            >
              <GitBranch className="w-3.5 h-3.5" />
              Code
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); }}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white text-xs font-medium transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Demo
            </button>
          </div>
          <span className={`text-xs ${c.accent} font-medium group-hover:underline`}>
            View Details →
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState<(typeof PROJECTS)[0] | null>(null);

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-violet-600/6 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-cyan-600/6 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-violet-500/20 text-violet-300 text-sm font-medium mb-4">
            Portfolio
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Featured{" "}
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400">
            Real-world AI and analytics systems that deliver measurable business impact. Click any card for full details.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setActiveProject(project)}
            />
          ))}
        </div>

        {/* More work callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-400 text-sm mb-4">
            More projects on GitHub — including dashboards, notebooks, and automation scripts.
          </p>
          <a
            href="#github"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("github")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 glass border border-white/10 rounded-xl text-slate-300 text-sm font-semibold hover:border-violet-500/30 hover:text-white transition-all"
          >
            <GitBranch className="w-4 h-4" />
            View GitHub Profile
          </a>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
