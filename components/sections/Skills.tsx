"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const CATEGORIES = [
  {
    id: "analytics",
    label: "Data Analytics",
    icon: "📊",
    color: "violet",
    skills: [
      { name: "Python", level: 92, icon: "🐍" },
      { name: "SQL", level: 95, icon: "🗄️" },
      { name: "Pandas / NumPy", level: 90, icon: "🔢" },
      { name: "Statistical Analysis", level: 88, icon: "📈" },
      { name: "ETL Pipelines", level: 85, icon: "⚙️" },
    ],
  },
  {
    id: "ml",
    label: "Machine Learning",
    icon: "🧠",
    color: "indigo",
    skills: [
      { name: "scikit-learn", level: 88, icon: "🤖" },
      { name: "TensorFlow", level: 75, icon: "⚡" },
      { name: "Time-Series Forecasting", level: 90, icon: "📉" },
      { name: "Clustering / Segmentation", level: 87, icon: "🎯" },
      { name: "Feature Engineering", level: 85, icon: "🔬" },
    ],
  },
  {
    id: "ai",
    label: "AI Automation",
    icon: "🤖",
    color: "cyan",
    skills: [
      { name: "AI Agents", level: 80, icon: "🦾" },
      { name: "Workflow Automation", level: 88, icon: "🔄" },
      { name: "API Integration", level: 85, icon: "🔌" },
      { name: "NLP & LLM Applications", level: 72, icon: "💬" },
      { name: "Optimization Algorithms", level: 83, icon: "🧮" },
    ],
  },
  {
    id: "viz",
    label: "Visualization",
    icon: "🎨",
    color: "pink",
    skills: [
      { name: "Power BI", level: 93, icon: "📊" },
      { name: "Tableau", level: 88, icon: "📋" },
      { name: "Dashboard Design", level: 90, icon: "🖥️" },
      { name: "Data Storytelling", level: 87, icon: "📖" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Modern Stack",
    icon: "☁️",
    color: "amber",
    skills: [
      { name: "Microsoft Fabric", level: 85, icon: "🏗️" },
      { name: "Azure Data Services", level: 78, icon: "☁️" },
      { name: "Git / Version Control", level: 80, icon: "🌿" },
      { name: "REST APIs", level: 83, icon: "🔗" },
    ],
  },
];

const COLOR_MAP: Record<string, Record<string, string>> = {
  violet: {
    tab: "border-violet-500 text-violet-300 bg-violet-500/10",
    bar: "from-violet-600 to-violet-400",
    glow: "shadow-violet-500/30",
    badge: "bg-violet-500/10 text-violet-300 border-violet-500/20",
  },
  indigo: {
    tab: "border-indigo-500 text-indigo-300 bg-indigo-500/10",
    bar: "from-indigo-600 to-indigo-400",
    glow: "shadow-indigo-500/30",
    badge: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
  },
  cyan: {
    tab: "border-cyan-500 text-cyan-300 bg-cyan-500/10",
    bar: "from-cyan-600 to-cyan-400",
    glow: "shadow-cyan-500/30",
    badge: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
  },
  pink: {
    tab: "border-pink-500 text-pink-300 bg-pink-500/10",
    bar: "from-pink-600 to-pink-400",
    glow: "shadow-pink-500/30",
    badge: "bg-pink-500/10 text-pink-300 border-pink-500/20",
  },
  amber: {
    tab: "border-amber-500 text-amber-300 bg-amber-500/10",
    bar: "from-amber-600 to-amber-400",
    glow: "shadow-amber-500/30",
    badge: "bg-amber-500/10 text-amber-300 border-amber-500/20",
  },
};

function SkillBar({
  skill,
  color,
  index,
  isVisible,
}: {
  skill: { name: string; level: number; icon: string };
  color: string;
  index: number;
  isVisible: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isVisible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{skill.icon}</span>
          <span className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
            {skill.name}
          </span>
        </div>
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${COLOR_MAP[color].badge}`}>
          {skill.level}%
        </span>
      </div>
      <div className="relative h-2 rounded-full bg-slate-800 overflow-hidden">
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${COLOR_MAP[color].bar} shadow-lg ${COLOR_MAP[color].glow}`}
          initial={{ width: "0%" }}
          animate={isVisible ? { width: `${skill.level}%` } : { width: "0%" }}
          transition={{ duration: 1.2, delay: index * 0.08 + 0.2, ease: "easeOut" }}
        />
        {/* Shimmer */}
        <motion.div
          className="absolute inset-y-0 w-8 bg-white/20 skew-x-12 blur-sm"
          animate={isVisible ? { x: [-40, 300] } : {}}
          transition={{ duration: 1.5, delay: index * 0.08 + 0.8, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState("analytics");
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const activeCategory = CATEGORIES.find((c) => c.id === active)!;

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-indigo-600/8 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-4">
            Technical Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Skills &{" "}
            <span className="gradient-text">Technologies</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400">
            A curated stack of tools and technologies I use to build intelligent analytics systems.
          </p>
        </motion.div>

        {/* Tab selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                active === cat.id
                  ? COLOR_MAP[cat.color].tab + " border-opacity-100"
                  : "glass border-white/8 text-slate-400 hover:text-slate-200 hover:border-white/15"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skills panel */}
        <motion.div
          key={active}
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass border border-white/6 rounded-3xl p-8 sm:p-10 max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">{activeCategory.icon}</span>
            <div>
              <h3 className="text-xl font-bold text-white">{activeCategory.label}</h3>
              <p className="text-slate-400 text-sm">{activeCategory.skills.length} core technologies</p>
            </div>
          </div>

          <div className="space-y-6">
            {activeCategory.skills.map((skill, i) => (
              <SkillBar
                key={skill.name}
                skill={skill}
                color={activeCategory.color}
                index={i}
                isVisible={inView}
              />
            ))}
          </div>
        </motion.div>

        {/* All tech pills */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-slate-500 text-sm mb-6 font-medium uppercase tracking-wider">
            Also proficient in
          </p>
          <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
            {[
              "R", "Excel", "Jupyter", "VS Code", "Airflow", "FastAPI",
              "Matplotlib", "Seaborn", "Plotly", "ARIMA", "XGBoost",
              "LightGBM", "Power Query", "DAX", "M Language",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg glass border border-white/6 text-slate-400 text-xs font-medium hover:text-slate-200 hover:border-white/12 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
