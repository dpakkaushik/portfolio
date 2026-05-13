"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, MapPin, Calendar, ChevronDown, ExternalLink } from "lucide-react";

const EXPERIENCES = [
  {
    id: "pallia",
    company: "Pallia Trans Pvt Ltd",
    role: "Senior Data Analyst",
    period: "Oct 2023 – Present",
    duration: "1.5+ yrs",
    location: "Faridabad, India",
    domain: "Logistics & Transportation",
    color: "violet",
    logo: "🚛",
    featured: true,
    highlights: [
      "Built ML-driven logistics cost optimization reducing transport spend by 18%",
      "Developed demand forecasting models with 94% accuracy for route planning",
      "Designed real-time Power BI & Tableau dashboards for ops leadership",
      "Created AI automation agents for ETL pipelines, reducing reporting time by 70%",
      "Integrated REST APIs for live data feeds from 5+ operational systems",
      "Architected Microsoft Fabric data lakehouse for unified analytics",
    ],
    tech: ["Python", "SQL", "Power BI", "Tableau", "Microsoft Fabric", "AI Agents", "Azure"],
  },
  {
    id: "patch",
    company: "Patch InfoTech",
    role: "Senior Data Analyst",
    period: "Feb 2022 – Oct 2023",
    duration: "1 yr 8 mo",
    location: "Remote",
    domain: "Retail & eCommerce",
    color: "indigo",
    logo: "🛒",
    featured: true,
    highlights: [
      "Led customer segmentation using KMeans clustering for 2M+ customer base",
      "Built predictive churn models achieving 87% precision",
      "Developed eCommerce analytics dashboards tracking GMV, AOV, and CLV",
      "Delivered A/B testing framework for marketing campaign optimization",
      "Automated weekly/monthly reporting saving 25+ analyst hours per month",
    ],
    tech: ["Python", "SQL", "scikit-learn", "Tableau", "pandas", "matplotlib"],
  },
  {
    id: "inknow",
    company: "InKnowTech Pvt. Ltd.",
    role: "Data Analyst",
    period: "Feb 2021 – Feb 2022",
    duration: "1 yr",
    location: "India",
    domain: "Technology Consulting",
    color: "cyan",
    logo: "💡",
    featured: false,
    highlights: [
      "Performed end-to-end data analysis for enterprise clients across multiple verticals",
      "Built SQL-based reporting pipelines and data transformation workflows",
      "Designed executive-level dashboards for KPI monitoring",
      "Collaborated with cross-functional teams to define analytics requirements",
    ],
    tech: ["Python", "SQL", "Power BI", "Excel", "Tableau"],
  },
  {
    id: "tox",
    company: "TOX Presotechnik",
    role: "Process / Data Analyst",
    period: "Jan 2013 – Aug 2018",
    duration: "5 yrs 7 mo",
    location: "India",
    domain: "Manufacturing",
    color: "slate",
    logo: "⚙️",
    featured: false,
    highlights: [
      "Analyzed operational process data to improve manufacturing efficiency",
      "Built Excel-based reporting tools for production metrics",
      "Identified quality bottlenecks through statistical process control",
    ],
    tech: ["Excel", "SQL", "Statistical Analysis"],
  },
  {
    id: "auto",
    company: "Auto Ignition Ltd",
    role: "Instrumentation & Data Engineer",
    period: "Jan 2011 – Jan 2013",
    duration: "2 yrs",
    location: "India",
    domain: "Automotive Manufacturing",
    color: "slate",
    logo: "🔧",
    featured: false,
    highlights: [
      "Maintained instrumentation systems and collected production data",
      "Supported process optimization through data logging and trend analysis",
    ],
    tech: ["Excel", "Process Monitoring"],
  },
];

const COLOR_MAP: Record<string, Record<string, string>> = {
  violet: {
    border: "border-violet-500/30",
    bg: "bg-violet-500/10",
    text: "text-violet-300",
    dot: "bg-violet-500",
    badge: "bg-violet-500/15 text-violet-300 border-violet-500/25",
    glow: "shadow-violet-500/20",
  },
  indigo: {
    border: "border-indigo-500/30",
    bg: "bg-indigo-500/10",
    text: "text-indigo-300",
    dot: "bg-indigo-500",
    badge: "bg-indigo-500/15 text-indigo-300 border-indigo-500/25",
    glow: "shadow-indigo-500/20",
  },
  cyan: {
    border: "border-cyan-500/30",
    bg: "bg-cyan-500/10",
    text: "text-cyan-300",
    dot: "bg-cyan-500",
    badge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
    glow: "shadow-cyan-500/20",
  },
  slate: {
    border: "border-slate-500/20",
    bg: "bg-slate-500/10",
    text: "text-slate-400",
    dot: "bg-slate-500",
    badge: "bg-slate-500/15 text-slate-400 border-slate-500/25",
    glow: "shadow-slate-500/10",
  },
};

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof EXPERIENCES)[0];
  index: number;
}) {
  const [expanded, setExpanded] = useState(exp.featured);
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });
  const c = COLOR_MAP[exp.color];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative glass border rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl ${c.border} ${c.glow}`}
    >
      {/* Featured badge */}
      {exp.featured && (
        <div className={`absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-bold border ${c.badge}`}>
          Current
        </div>
      )}

      {/* Header */}
      <div
        className="p-6 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start gap-4">
          <div className={`w-14 h-14 rounded-2xl ${c.bg} flex items-center justify-center text-2xl flex-shrink-0`}>
            {exp.logo}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-white mb-0.5">{exp.role}</h3>
            <p className={`font-semibold ${c.text} mb-2`}>{exp.company}</p>
            <div className="flex flex-wrap gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {exp.period}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {exp.location}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="w-3 h-3" />
                {exp.domain}
              </span>
            </div>
          </div>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="text-slate-500 flex-shrink-0 mt-1"
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </div>
      </div>

      {/* Expandable content */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className={`mx-6 mb-6 pt-4 border-t ${c.border}`}>
              {/* Highlights */}
              <ul className="space-y-2 mb-5">
                {exp.highlights.map((h, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-2 text-sm text-slate-300"
                  >
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${c.dot} flex-shrink-0`} />
                    {h}
                  </motion.li>
                ))}
              </ul>
              {/* Tech badges */}
              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${c.badge}`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-violet-600/6 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-violet-500/20 text-violet-300 text-sm font-medium mb-4">
            Work History
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Professional{" "}
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400">
            7+ years of building data systems across Logistics, Retail, Technology, and Manufacturing industries.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-6">
          {/* Vertical line */}
          <div className="absolute left-7 top-8 bottom-8 w-px bg-gradient-to-b from-violet-500/40 via-indigo-500/20 to-transparent hidden lg:block" />

          {EXPERIENCES.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>

        {/* Total experience badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 glass border border-violet-500/20 rounded-full">
            <Briefcase className="w-5 h-5 text-violet-400" />
            <span className="text-white font-semibold">7+ Years Total Experience</span>
            <span className="text-slate-400">across 5 companies & 4 industries</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
