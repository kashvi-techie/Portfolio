"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend Engineering",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#C8A96B]">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="currentColor" />
      </svg>
    ),
    skills: [
      "Next.js 15 (App Router)",
      "TypeScript",
      "React",
      "Tailwind CSS v4",
      "Framer Motion",
      "GSAP",
    ],
  },
  {
    title: "AI Systems",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#C8A96B]">
        <circle cx="12" cy="12" r="3" fill="currentColor" />
        <path d="M12 2V6M12 18V22M2 12H6M18 12H22M4.93 4.93L7.76 7.76M16.24 16.24L19.07 19.07M4.93 19.07L7.76 16.24M16.24 7.76L19.07 4.93" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    skills: [
      "Gemini 1.5 API",
      "VectorShift",
      "LLM Stream Sanitization",
      "AI Workflow Integration",
      "Semantic Retrieval",
    ],
  },
  {
    title: "Design Systems",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#C8A96B]">
        <rect x="3" y="3" width="7" height="7" rx="1" fill="currentColor" />
        <rect x="14" y="3" width="7" height="7" rx="1" fill="currentColor" opacity="0.6" />
        <rect x="3" y="14" width="7" height="7" rx="1" fill="currentColor" opacity="0.6" />
        <rect x="14" y="14" width="7" height="7" rx="1" fill="currentColor" opacity="0.3" />
      </svg>
    ),
    skills: [
      "Figma (Advanced Auto-Layout)",
      "Component Architecture",
      "Design Tokens",
      "Information Architecture",
      "Pixel-Perfect Implementation",
    ],
  },
  {
    title: "Product Architecture",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#C8A96B]">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
        <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
    skills: [
      "Vercel Production Workflows",
      "Edge Route Handlers",
      "REST APIs",
      "Performance Optimization",
      "Core Web Vitals",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0B1612]" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#0F4C5C]/10 rounded-full blur-[120px]" />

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
              Capabilities
            </span>
            <div className="w-12 h-px bg-[#C8A96B]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#F8F3EB]">
            Expertise & Tools
          </h2>
          <p className="mt-6 text-lg text-[#F8F3EB]/60 max-w-2xl mx-auto">
            A comprehensive toolkit refined through years of building premium digital experiences.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="skill-card group"
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#C8A96B]/10 flex items-center justify-center group-hover:bg-[#C8A96B]/20 transition-colors duration-500">
                  {category.icon}
                </div>
                <h3 className="font-serif text-xl text-[#F8F3EB]">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 text-[#F8F3EB]/70"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#C8A96B]" />
                    <span className="text-sm">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Tools */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="glass-card p-8 inline-block">
            <h4 className="text-sm text-[#C8A96B] tracking-[0.2em] uppercase mb-4">
              Also Proficient In
            </h4>
            <div className="flex flex-wrap justify-center gap-3">
              {["JavaScript ES6+", "HTML5", "CSS3", "SQL", "Git", "GitHub", "Cursor", "V0.dev"].map(
                (tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 text-sm text-[#F8F3EB]/60 border border-[#C8A96B]/10 rounded-full"
                  >
                    {tool}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
