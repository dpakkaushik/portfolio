"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, TrendingUp, Globe, Zap, Award, Users, Target, Lightbulb } from "lucide-react";

const JOURNEY = [
  {
    year: "2011",
    title: "Engineering Foundation",
    desc: "B.Tech in Electronics & Instrumentation — built deep analytical thinking and problem-solving skills.",
    color: "from-slate-500 to-slate-400",
    icon: "🎓",
  },
  {
    year: "2013",
    title: "Industrial Analytics",
    desc: "Began career in manufacturing, analysing process data and operational efficiency metrics.",
    color: "from-blue-600 to-blue-400",
    icon: "🏭",
  },
  {
    year: "2021",
    title: "Full Data Analyst",
    desc: "Transitioned to pure data analytics at InKnowTech, mastering SQL, Python, and BI tools.",
    color: "from-indigo-600 to-indigo-400",
    icon: "📊",
  },
  {
    year: "2022",
    title: "Retail & eCommerce Intelligence",
    desc: "At Patch InfoTech, built predictive models and customer segmentation for retail clients.",
    color: "from-violet-600 to-violet-400",
    icon: "🛒",
  },
  {
    year: "2023",
    title: "AI & Automation Era",
    desc: "Joined Pallia Trans — now building AI agents, forecasting systems, and logistics optimization.",
    color: "from-purple-600 to-pink-400",
    icon: "🤖",
  },
];

const HIGHLIGHTS = [
  {
    icon: Brain,
    title: "AI-First Mindset",
    desc: "Designing intelligent pipelines that combine ML models with automation workflows for maximum business impact.",
    color: "violet",
  },
  {
    icon: TrendingUp,
    title: "Data-Driven Decisions",
    desc: "Translating complex datasets into clear narratives and actionable insights for executive stakeholders.",
    color: "indigo",
  },
  {
    icon: Globe,
    title: "Cross-Industry Expertise",
    desc: "Logistics, Retail, Telecom, Marketing — diverse domain knowledge delivering proven results.",
    color: "cyan",
  },
  {
    icon: Zap,
    title: "Automation Specialist",
    desc: "Building end-to-end automated analytics pipelines that eliminate manual work and accelerate reporting.",
    color: "amber",
  },
];

function TimelineItem({
  item,
  index,
}: {
  item: (typeof JOURNEY)[0];
  index: number;
}) {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className={`relative flex items-center gap-8 ${isLeft ? "flex-row" : "flex-row-reverse"} mb-12`}>
      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="flex-1 glass border border-white/6 rounded-2xl p-6 hover:border-violet-500/30 transition-all group"
        whileHover={{ y: -4 }}
      >
        <div className="text-2xl mb-2">{item.icon}</div>
        <div className={`text-sm font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-1`}>
          {item.year}
        </div>
        <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
      </motion.div>

      {/* Center dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
        className={`relative z-10 w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center bg-gradient-to-br ${item.color} shadow-lg`}
      >
        <span className="text-white text-xs font-bold">{item.year.slice(-2)}</span>
      </motion.div>

      {/* Spacer */}
      <div className="flex-1 hidden sm:block" />
    </div>
  );
}

function HighlightCard({
  item,
  index,
}: {
  item: (typeof HIGHLIGHTS)[0];
  index: number;
}) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });
  const colorMap: Record<string, string> = {
    violet: "from-violet-600/20 to-violet-600/5 border-violet-500/20 group-hover:border-violet-500/40",
    indigo: "from-indigo-600/20 to-indigo-600/5 border-indigo-500/20 group-hover:border-indigo-500/40",
    cyan: "from-cyan-600/20 to-cyan-600/5 border-cyan-500/20 group-hover:border-cyan-500/40",
    amber: "from-amber-600/20 to-amber-600/5 border-amber-500/20 group-hover:border-amber-500/40",
  };
  const iconColorMap: Record<string, string> = {
    violet: "text-violet-400",
    indigo: "text-indigo-400",
    cyan: "text-cyan-400",
    amber: "text-amber-400",
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className={`group relative rounded-2xl p-6 bg-gradient-to-br border transition-all duration-300 ${colorMap[item.color]}`}
    >
      <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${iconColorMap[item.color]}`}>
        <item.icon className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
    </motion.div>
  );
}

export default function About() {
  const [headerRef, headerInView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-violet-600/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-violet-500/20 text-violet-300 text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            The Analytics{" "}
            <span className="gradient-text">Journey</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed">
            From industrial engineering to AI-powered analytics — a 7-year journey of turning data into intelligent systems that drive real business outcomes.
          </p>
        </motion.div>

        {/* Highlights grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {HIGHLIGHTS.map((item, i) => (
            <HighlightCard key={item.title} item={item} index={i} />
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-violet-500/30 to-transparent hidden sm:block" />

          {JOURNEY.map((item, i) => (
            <TimelineItem key={item.year} item={item} index={i} />
          ))}
        </div>

        {/* Quote card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 glass border border-violet-500/20 rounded-3xl p-10 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 to-indigo-600/5" />
          <Lightbulb className="w-10 h-10 text-violet-400 mx-auto mb-4 relative z-10" />
          <blockquote className="text-xl sm:text-2xl font-light text-slate-200 italic leading-relaxed relative z-10 max-w-3xl mx-auto">
            "I don't just analyze data — I build the intelligent systems that make data{" "}
            <span className="gradient-text font-semibold">continuously deliver value</span>
            {" "}without human bottlenecks."
          </blockquote>
          <p className="mt-4 text-slate-400 font-medium relative z-10">— Deepak Kaushik</p>
        </motion.div>
      </div>
    </section>
  );
}
