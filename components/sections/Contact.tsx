"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Mail,
  Link2,
  GitBranch,
  MapPin,
  Send,
  CheckCircle,
  Loader2,
  MessageSquare,
  User,
  AtSign,
  ExternalLink,
} from "lucide-react";

const SOCIALS = [
  {
    label: "Email",
    value: "Deepakkaushikdevtest@gmail.com",
    href: "mailto:Deepakkaushikdevtest@gmail.com",
    icon: Mail,
    color: "violet",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/deepak-kaushik",
    href: "https://linkedin.com/in/dpakkaushik",
    icon: Link2,
    color: "indigo",
  },
  {
    label: "GitHub",
    value: "github.com/deepak-kaushik",
    href: "https://github.com/dpakkaushik",
    icon: GitBranch,
    color: "cyan",
  },
  {
    label: "Location",
    value: "Faridabad, Haryana, India",
    href: "#",
    icon: MapPin,
    color: "slate",
  },
];

const COLOR_MAP: Record<string, Record<string, string>> = {
  violet: { icon: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20" },
  indigo: { icon: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20" },
  cyan: { icon: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
  slate: { icon: "text-slate-400", bg: "bg-slate-500/10", border: "border-slate-500/20" },
};

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("loading");
    // Simulate send — replace with real form submission (Formspree, EmailJS, etc.)
    await new Promise((r) => setTimeout(r, 1500));
    setFormState("success");
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-600/5 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-violet-500/20 text-violet-300 text-sm font-medium mb-4">
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Let&apos;s{" "}
            <span className="gradient-text">Collaborate</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg">
            Open to Senior Data Analyst, AI Engineer, and Analytics Consulting roles. Let&apos;s build intelligent data systems together.
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-5"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Deepak Kaushik</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Senior Data Analyst & AI Engineer based in Faridabad, India.
                Specializing in intelligent analytics systems that transform raw data into business value.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {SOCIALS.map(({ label, value, href, icon: Icon, color }, i) => {
                const c = COLOR_MAP[color];
                return (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                    whileHover={{ x: 4, scale: 1.01 }}
                    className={`flex items-center gap-4 p-4 glass border ${c.border} rounded-xl transition-all duration-200 group`}
                  >
                    <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center ${c.icon} flex-shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 font-medium">{label}</p>
                      <p className="text-sm text-slate-200 font-medium truncate group-hover:text-white transition-colors">
                        {value}
                      </p>
                    </div>
                    {href.startsWith("http") || href.startsWith("mailto") ? (
                      <ExternalLink className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-400 flex-shrink-0 ml-auto transition-colors" />
                    ) : null}
                  </motion.a>
                );
              })}
            </div>

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-3 p-4 glass border border-green-500/20 rounded-xl"
            >
              <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-green-300">Open to Opportunities</p>
                <p className="text-xs text-slate-400">Typically responds within 24 hours</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="glass border border-white/6 rounded-3xl p-8">
              {formState === "success" ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8"
                >
                  <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-slate-400">
                    Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setFormState("idle")}
                    className="mt-6 px-6 py-2.5 rounded-xl glass border border-white/10 text-slate-300 text-sm font-medium hover:text-white transition-colors"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Your Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                          type="text"
                          required
                          placeholder="John Smith"
                          className="w-full pl-10 pr-4 py-3 glass border border-white/8 rounded-xl text-slate-200 text-sm placeholder:text-slate-600 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Email Address
                      </label>
                      <div className="relative">
                        <AtSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                          type="email"
                          required
                          placeholder="you@company.com"
                          className="w-full pl-10 pr-4 py-3 glass border border-white/8 rounded-xl text-slate-200 text-sm placeholder:text-slate-600 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Job Opportunity / Consulting Inquiry / Collaboration"
                      className="w-full px-4 py-3 glass border border-white/8 rounded-xl text-slate-200 text-sm placeholder:text-slate-600 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Message
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell me about the opportunity or project you have in mind..."
                        className="w-full pl-10 pr-4 py-3 glass border border-white/8 rounded-xl text-slate-200 text-sm placeholder:text-slate-600 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={formState === "loading"}
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {formState === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
