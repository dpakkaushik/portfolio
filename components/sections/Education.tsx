"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap, Award, Calendar, ExternalLink } from "lucide-react";

const EDUCATION = [
  {
    degree: "PG Diploma — AI & Machine Learning",
    institution: "University of Hyderabad",
    period: "2022 – 2023",
    type: "Postgraduate",
    color: "violet",
    icon: "🤖",
    highlights: [
      "Deep Learning & Neural Networks",
      "Natural Language Processing",
      "Computer Vision",
      "Reinforcement Learning",
      "ML Deployment & MLOps",
    ],
  },
  {
    degree: "PG Diploma — Applied Statistics",
    institution: "IGNOU",
    period: "2020 – 2021",
    type: "Postgraduate",
    color: "indigo",
    icon: "📊",
    highlights: [
      "Statistical Inference",
      "Regression Analysis",
      "Time Series Analysis",
      "Probability Theory",
      "Data Mining Techniques",
    ],
  },
  {
    degree: "B.Tech — Electronics & Instrumentation",
    institution: "Apeejay College of Engineering",
    period: "2007 – 2011",
    type: "Undergraduate",
    color: "cyan",
    icon: "⚡",
    highlights: [
      "Signal Processing",
      "Control Systems",
      "Embedded Systems",
      "Process Automation",
      "Analytical Instrumentation",
    ],
  },
];

const CERTIFICATIONS = [
  {
    title: "Python for Data Analysis",
    issuer: "Professional Certification",
    icon: "🐍",
    color: "violet",
    year: "2022",
    skills: ["pandas", "NumPy", "matplotlib", "seaborn"],
  },
  {
    title: "SQL for Data Analytics",
    issuer: "Professional Certification",
    icon: "🗄️",
    color: "indigo",
    year: "2021",
    skills: ["Advanced SQL", "Window Functions", "CTEs", "Optimization"],
  },
  {
    title: "Tableau & Data Visualization",
    issuer: "Professional Certification",
    icon: "📋",
    color: "cyan",
    year: "2022",
    skills: ["Tableau Desktop", "Data Storytelling", "LOD Expressions"],
  },
  {
    title: "Excel for Business Analytics",
    issuer: "Professional Certification",
    icon: "📑",
    color: "green",
    year: "2021",
    skills: ["Power Query", "Pivot Tables", "VBA Macros", "Power Pivot"],
  },
  {
    title: "R Programming",
    issuer: "Professional Certification",
    icon: "📉",
    color: "pink",
    year: "2022",
    skills: ["R Studio", "ggplot2", "tidyverse", "Statistical Computing"],
  },
  {
    title: "Microsoft Fabric Analytics",
    issuer: "Microsoft",
    icon: "🏗️",
    color: "amber",
    year: "2024",
    skills: ["Data Lakehouse", "Synapse", "Power BI Premium", "OneLake"],
  },
];

const COLOR_MAP: Record<string, Record<string, string>> = {
  violet: {
    border: "border-violet-500/25",
    bg: "bg-violet-500/10",
    text: "text-violet-300",
    badge: "bg-violet-500/10 text-violet-300",
    dot: "bg-violet-500",
  },
  indigo: {
    border: "border-indigo-500/25",
    bg: "bg-indigo-500/10",
    text: "text-indigo-300",
    badge: "bg-indigo-500/10 text-indigo-300",
    dot: "bg-indigo-500",
  },
  cyan: {
    border: "border-cyan-500/25",
    bg: "bg-cyan-500/10",
    text: "text-cyan-300",
    badge: "bg-cyan-500/10 text-cyan-300",
    dot: "bg-cyan-500",
  },
  green: {
    border: "border-green-500/25",
    bg: "bg-green-500/10",
    text: "text-green-300",
    badge: "bg-green-500/10 text-green-300",
    dot: "bg-green-500",
  },
  pink: {
    border: "border-pink-500/25",
    bg: "bg-pink-500/10",
    text: "text-pink-300",
    badge: "bg-pink-500/10 text-pink-300",
    dot: "bg-pink-500",
  },
  amber: {
    border: "border-amber-500/25",
    bg: "bg-amber-500/10",
    text: "text-amber-300",
    badge: "bg-amber-500/10 text-amber-300",
    dot: "bg-amber-500",
  },
};

function EduCard({ edu, index }: { edu: (typeof EDUCATION)[0]; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });
  const c = COLOR_MAP[edu.color];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className={`glass border ${c.border} rounded-2xl p-6 transition-all duration-300 hover:shadow-xl`}
    >
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-14 h-14 rounded-2xl ${c.bg} flex items-center justify-center text-2xl flex-shrink-0`}>
          {edu.icon}
        </div>
        <div className="flex-1 min-w-0">
          <span className={`text-xs font-bold uppercase tracking-wider ${c.text}`}>{edu.type}</span>
          <h3 className="text-base font-bold text-white mt-0.5 leading-tight">{edu.degree}</h3>
          <p className="text-slate-400 text-sm font-medium mt-1">{edu.institution}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-3.5 h-3.5 text-slate-500" />
        <span className="text-xs text-slate-400">{edu.period}</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {edu.highlights.map((h) => (
          <span key={h} className={`px-2.5 py-1 rounded-lg text-xs font-medium ${c.badge}`}>
            {h}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function CertCard({ cert, index }: { cert: (typeof CERTIFICATIONS)[0]; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const c = COLOR_MAP[cert.color];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={`glass border ${c.border} rounded-2xl p-5 transition-all duration-300 hover:shadow-lg group`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-2xl">{cert.icon}</span>
        <div className="flex items-center gap-1.5">
          <Award className={`w-4 h-4 ${c.text}`} />
          <span className="text-xs text-slate-500">{cert.year}</span>
        </div>
      </div>
      <h4 className="text-sm font-bold text-white mb-1 group-hover:text-violet-200 transition-colors">
        {cert.title}
      </h4>
      <p className={`text-xs font-medium ${c.text} mb-3`}>{cert.issuer}</p>
      <div className="flex flex-wrap gap-1">
        {cert.skills.map((s) => (
          <span key={s} className={`px-2 py-0.5 rounded-md text-xs ${c.badge}`}>
            {s}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Education() {
  return (
    <section id="education" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute bottom-1/3 left-1/4 w-80 h-80 rounded-full bg-indigo-600/6 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Education header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-4">
            Academic Background
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Education &{" "}
            <span className="gradient-text">Learning</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400">
            A strong academic foundation in engineering and statistics, continuously upgraded with AI/ML specializations.
          </p>
        </motion.div>

        {/* Education cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {EDUCATION.map((edu, i) => (
            <EduCard key={edu.degree} edu={edu} index={i} />
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-amber-500/20 text-amber-300 text-sm font-medium mb-4">
            Certifications
          </span>
          <h3 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Professional{" "}
            <span className="gradient-text-gold">Certifications</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, i) => (
            <CertCard key={cert.title} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
