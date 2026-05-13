"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GitBranch, Star, GitFork, ExternalLink, Code, Activity } from "lucide-react";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  stars: number;
  forks: number;
  language: string | null;
  topics: string[];
  updated: string;
}

const LANG_COLORS: Record<string, string> = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  SQL: "#e38c00",
  R: "#198CE7",
  Jupyter: "#DA5B0B",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

// Fallback mock repos when GitHub username is not configured
const MOCK_REPOS: Repo[] = [
  {
    id: 1,
    name: "logistics-cost-optimizer",
    description: "ML-driven route optimization and transportation cost analytics using XGBoost and Python",
    url: "#",
    stars: 42,
    forks: 12,
    language: "Python",
    topics: ["machine-learning", "logistics", "optimization"],
    updated: "2024-01-15T00:00:00Z",
  },
  {
    id: 2,
    name: "demand-forecasting-engine",
    description: "Time-series ensemble forecasting with Prophet, ARIMA & LSTM for retail supply chain",
    url: "#",
    stars: 38,
    forks: 9,
    language: "Python",
    topics: ["forecasting", "time-series", "ml"],
    updated: "2024-01-10T00:00:00Z",
  },
  {
    id: 3,
    name: "customer-segmentation-ml",
    description: "KMeans clustering and RFM analysis for 2M+ customer marketing segmentation",
    url: "#",
    stars: 31,
    forks: 7,
    language: "Jupyter",
    topics: ["clustering", "marketing", "analytics"],
    updated: "2023-12-20T00:00:00Z",
  },
  {
    id: 4,
    name: "powerbi-logistics-dashboard",
    description: "Real-time Power BI dashboard template for logistics KPIs and route performance",
    url: "#",
    stars: 27,
    forks: 14,
    language: "SQL",
    topics: ["power-bi", "dashboard", "logistics"],
    updated: "2023-12-01T00:00:00Z",
  },
  {
    id: 5,
    name: "ai-data-agent",
    description: "Automated ETL and reporting agent using LLM APIs and workflow orchestration",
    url: "#",
    stars: 55,
    forks: 18,
    language: "Python",
    topics: ["ai-agent", "automation", "llm"],
    updated: "2024-01-20T00:00:00Z",
  },
  {
    id: 6,
    name: "retail-analytics-toolkit",
    description: "Comprehensive Python toolkit for eCommerce analytics: cohort analysis, LTV, churn prediction",
    url: "#",
    stars: 22,
    forks: 6,
    language: "Python",
    topics: ["retail", "ecommerce", "analytics"],
    updated: "2023-11-15T00:00:00Z",
  },
];

const ACTIVITY_WEEKS = Array.from({ length: 52 }, (_, w) =>
  Array.from({ length: 7 }, (_, d) => {
    const rand = Math.random();
    if (rand < 0.3) return 0;
    if (rand < 0.55) return 1;
    if (rand < 0.75) return 2;
    if (rand < 0.88) return 3;
    return 4;
  })
);

function ContributionHeatmap() {
  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex gap-1 min-w-max">
        {ACTIVITY_WEEKS.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((level, di) => (
              <motion.div
                key={di}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (wi * 7 + di) * 0.001 }}
                title={`${level} contributions`}
                className={`w-3 h-3 rounded-sm transition-transform hover:scale-125 ${
                  level === 0
                    ? "bg-slate-800"
                    : level === 1
                    ? "bg-violet-900/60"
                    : level === 2
                    ? "bg-violet-700/70"
                    : level === 3
                    ? "bg-violet-500/80"
                    : "bg-violet-400"
                }`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function RepoCard({ repo, index }: { repo: Repo; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const langColor = LANG_COLORS[repo.language ?? ""] ?? "#8b949e";
  const timeAgo = (() => {
    const diff = Date.now() - new Date(repo.updated).getTime();
    const days = Math.floor(diff / 86400000);
    if (days < 30) return `${days}d ago`;
    if (days < 365) return `${Math.floor(days / 30)}mo ago`;
    return `${Math.floor(days / 365)}yr ago`;
  })();

  return (
    <motion.a
      ref={ref}
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="group glass border border-white/6 rounded-2xl p-5 hover:border-violet-500/25 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300 block"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Code className="w-4 h-4 text-slate-400" />
          <span className="text-sm font-bold text-violet-300 group-hover:text-violet-200 transition-colors truncate max-w-[160px]">
            {repo.name}
          </span>
        </div>
        <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-slate-400 flex-shrink-0 transition-colors" />
      </div>

      <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">
        {repo.description ?? "No description available"}
      </p>

      {/* Topics */}
      {repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {repo.topics.slice(0, 3).map((t) => (
            <span key={t} className="px-2 py-0.5 rounded-md bg-violet-500/10 text-violet-400 text-xs">
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-slate-500">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: langColor }} />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1">
          <Star className="w-3 h-3" />
          {repo.stars}
        </span>
        <span className="flex items-center gap-1">
          <GitFork className="w-3 h-3" />
          {repo.forks}
        </span>
        <span className="ml-auto">{timeAgo}</span>
      </div>
    </motion.a>
  );
}

export default function GitHubSection() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/github?username=ADD_LATER")
      .then((r) => r.json())
      .then((data) => {
        setRepos(data.repos?.length ? data.repos : MOCK_REPOS);
      })
      .catch(() => setRepos(MOCK_REPOS))
      .finally(() => setLoading(false));
  }, []);

  const totalStars = repos.reduce((sum, r) => sum + r.stars, 0);

  return (
    <section id="github" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 right-1/3 w-80 h-80 rounded-full bg-violet-600/6 blur-[100px] pointer-events-none" />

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
            Open Source
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            GitHub{" "}
            <span className="gradient-text">Activity</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400">
            Public repositories, notebooks, and tools. From ML experiments to production-ready analytics pipelines.
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6 mb-10"
        >
          {[
            { label: "Repositories", value: repos.length + "+", icon: Code },
            { label: "Total Stars", value: totalStars + "+", icon: Star },
            { label: "Languages", value: "5+", icon: Activity },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-3 glass border border-white/6 rounded-xl px-5 py-3">
              <Icon className="w-4 h-4 text-violet-400" />
              <span className="text-white font-bold">{value}</span>
              <span className="text-slate-400 text-sm">{label}</span>
            </div>
          ))}
        </motion.div>

        {/* Contribution heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass border border-white/6 rounded-2xl p-6 mb-10"
        >
          <div className="flex items-center gap-2 mb-5">
            <Activity className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-semibold text-slate-200">Contribution Activity</span>
            <span className="text-xs text-slate-500 ml-auto">Last 52 weeks</span>
          </div>
          <ContributionHeatmap />
          <div className="flex items-center gap-1.5 mt-4 justify-end text-xs text-slate-500">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((l) => (
              <div
                key={l}
                className={`w-3 h-3 rounded-sm ${
                  l === 0 ? "bg-slate-800" : l === 1 ? "bg-violet-900/60" : l === 2 ? "bg-violet-700/70" : l === 3 ? "bg-violet-500/80" : "bg-violet-400"
                }`}
              />
            ))}
            <span>More</span>
          </div>
        </motion.div>

        {/* Repos grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass border border-white/6 rounded-2xl p-5 animate-pulse">
                <div className="h-4 bg-slate-700 rounded mb-3 w-3/4" />
                <div className="h-3 bg-slate-700/60 rounded mb-2 w-full" />
                <div className="h-3 bg-slate-700/60 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {repos.map((repo, i) => (
              <RepoCard key={repo.id} repo={repo} index={i} />
            ))}
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/ADD_LATER"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-sm shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-shadow"
          >
            <GitBranch className="w-4 h-4" />
            View Full GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
