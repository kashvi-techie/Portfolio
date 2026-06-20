"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "Design & Dev Intern",
    company: "Mythaverse",
    period: "Jan 2026 – Apr 2026",
    type: "Internship",
    highlights: [
      "Designed and shipped production-grade SaaS interfaces, reducing developer handoff time by 20%",
      "Engineered end-to-end AI streaming system for incremental UI loading",
      "Built reusable component-driven design systems",
    ],
  },
  {
    role: "Product Designer & Developer",
    company: "Freelance",
    period: "Jan 2026 – Jun 2026",
    type: "Independent",
    highlights: [
      "Crafted end-to-end design systems and production-ready Next.js implementations",
      "Shipped high-end consumer luxury interfaces for startup clients",
      "Built interactive AI-native SaaS products",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1612] via-[#102019] to-[#0B1612]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12">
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
              Journey
            </span>
            <div className="w-12 h-px bg-[#C8A96B]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#F8F3EB]">
            Professional Experience
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C8A96B]/30 to-transparent md:-translate-x-px" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 top-8 w-4 h-4 -translate-x-1/2">
                  <div className="w-full h-full rounded-full bg-[#C8A96B] shadow-[0_0_20px_rgba(200,169,107,0.4)]" />
                  <div className="absolute inset-0 rounded-full bg-[#C8A96B] animate-ping opacity-20" />
                </div>

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}>
                  <div className="glass-card glass-card-hover p-8">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-serif text-2xl text-[#F8F3EB]">
                          {exp.role}
                        </h3>
                        <p className="text-[#C8A96B] mt-1">{exp.company}</p>
                      </div>
                      <span className="px-3 py-1 text-xs text-[#F8F3EB]/60 border border-[#C8A96B]/20 rounded-full">
                        {exp.type}
                      </span>
                    </div>

                    {/* Period */}
                    <p className="text-sm text-[#F8F3EB]/50 mb-6">{exp.period}</p>

                    {/* Highlights */}
                    <ul className="space-y-3">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-3 text-[#F8F3EB]/70">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96B] mt-2 flex-shrink-0" />
                          <span className="text-sm leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
