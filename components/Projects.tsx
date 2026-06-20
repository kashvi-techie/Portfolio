"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Sortedd",
    subtitle: "Luxury Concierge Platform",
    description:
      "Led migration of a luxury concierge platform to Next.js 15 and Tailwind CSS v4 while preserving premium brand identity, typography systems, and motion design standards.",
    tech: ["Next.js 15", "TypeScript", "Tailwind CSS v4", "Framer Motion"],
    metrics: [
      { label: "PageSpeed", value: "65 → 92" },
      { label: "Bundle Reduced", value: "30%" },
    ],
    link: "https://www.sortedd.in/",
    gradient: "from-[#13241C] via-[#0F4C5C]/20 to-[#0B1612]",
  },
  {
    title: "OmniPost AI",
    subtitle: "AI Content Distribution",
    description:
      "Built an AI-assisted content management dashboard enabling automated content workflows and real-time activity monitoring with glassmorphic interface design.",
    tech: ["Next.js 15", "TypeScript", "Gemini API", "VectorShift"],
    metrics: [
      { label: "AI Workflows", value: "Integrated" },
      { label: "Real-time", value: "Dashboard" },
    ],
    link: "https://omni-post-ai-beryl.vercel.app/",
    gradient: "from-[#0B1612] via-[#13241C] to-[#0F4C5C]/20",
  },
  {
    title: "LuxeGen",
    subtitle: "AI Design-to-Code Workspace",
    description:
      "Built an AI-powered design-to-code platform that transforms user prompts into production-ready React UI components using Gemini APIs with real-time visual feedback.",
    tech: ["Next.js 15", "TypeScript", "Gemini API", "Vercel"],
    metrics: [
      { label: "AI-Powered", value: "Generation" },
      { label: "Real-time", value: "Preview" },
    ],
    link: "https://ai-image-to-saa-s-product-generator-izfz4ehkq.vercel.app/",
    gradient: "from-[#0F4C5C]/20 via-[#0B1612] to-[#13241C]",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0B1612]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C8A96B]/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#C8A96B]" />
            <span className="text-sm text-[#C8A96B] tracking-[0.2em] uppercase">
              Featured Work
            </span>
            <div className="w-12 h-px bg-[#C8A96B]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#F8F3EB]">
            Selected Projects
          </h2>
          <p className="mt-6 text-lg text-[#F8F3EB]/60 max-w-2xl mx-auto">
            A curated collection of luxury digital experiences, each crafted with 
            precision engineering and thoughtful design.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group"
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="project-card">
                  {/* Project Content */}
                  <div className={`relative p-8 md:p-12 lg:p-16 bg-gradient-to-br ${project.gradient}`}>
                    <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                      {/* Left - Info */}
                      <div className="space-y-6">
                        {/* Project Number */}
                        <div className="flex items-center gap-4">
                          <span className="font-serif text-6xl text-[#C8A96B]/30">
                            0{index + 1}
                          </span>
                          <div className="w-16 h-px bg-[#C8A96B]/30" />
                        </div>

                        {/* Title */}
                        <div>
                          <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#F8F3EB] group-hover:text-[#C8A96B] transition-colors duration-500">
                            {project.title}
                          </h3>
                          <p className="text-[#C8A96B] mt-2 tracking-wide">
                            {project.subtitle}
                          </p>
                        </div>

                        {/* Description */}
                        <p className="text-[#F8F3EB]/70 leading-relaxed">
                          {project.description}
                        </p>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="px-3 py-1 text-xs text-[#F8F3EB]/60 border border-[#C8A96B]/20 rounded-full"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right - Metrics & Visual */}
                      <div className="space-y-8">
                        {/* Metrics */}
                        <div className="grid grid-cols-2 gap-4">
                          {project.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="glass-card p-6 text-center"
                            >
                              <div className="font-serif text-2xl text-[#C8A96B]">
                                {metric.value}
                              </div>
                              <div className="text-xs text-[#F8F3EB]/50 mt-2">
                                {metric.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Visual Placeholder */}
                        <div className="aspect-video rounded-2xl overflow-hidden border border-[#C8A96B]/10">
                          <div className={`w-full h-full bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                            <div className="text-center">
                              <div className="w-16 h-16 mx-auto rounded-full bg-[#C8A96B]/10 flex items-center justify-center mb-4">
                                <svg
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  className="text-[#C8A96B]"
                                >
                                  <path
                                    d="M10 6L16 12L10 18"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                  />
                                </svg>
                              </div>
                              <span className="text-sm text-[#F8F3EB]/40">
                                View Live Project
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Hover Arrow */}
                    <div className="absolute top-8 right-8 w-12 h-12 rounded-full border border-[#C8A96B]/30 flex items-center justify-center group-hover:border-[#C8A96B] group-hover:bg-[#C8A96B]/10 transition-all duration-500">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="text-[#C8A96B] transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500"
                      >
                        <path
                          d="M7 17L17 7M17 7H7M17 7V17"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
