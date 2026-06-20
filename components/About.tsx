"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1612] via-[#102019] to-[#0B1612]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-[#C8A96B]/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-[#0F4C5C]/10 rounded-full blur-[80px]" />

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
            <span className="text-sm text-[#C8A96B] tracking-[0.2em] uppercase">About</span>
            <div className="w-12 h-px bg-[#C8A96B]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#F8F3EB]">
            The Story Behind
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="glass-card p-8 lg:p-12">
              <p className="font-serif text-2xl md:text-3xl text-[#F8F3EB] leading-relaxed italic">
                "I believe technology should feel human — 
                <span className="text-gold-gradient"> intentional, elegant, </span>
                and deeply considered."
              </p>
            </div>

            <div className="space-y-6 text-[#F8F3EB]/70 leading-relaxed">
              <p>
                As a B.Tech Computer Science student and UI Engineer, I specialize in 
                bridging the gap between high-fidelity product design systems and 
                production-ready frontend architectures.
              </p>
              <p>
                My approach combines technical precision with aesthetic sensibility — 
                engineering performance-optimized, responsive web applications while 
                maintaining the premium brand identity that luxury products demand.
              </p>
              <p>
                From migrating platforms to Next.js 15 and achieving 92+ PageSpeed scores, 
                to building AI-native SaaS products with real-time streaming capabilities, 
                I bring both engineering rigor and design thinking to every project.
              </p>
            </div>
          </motion.div>

          {/* Right - Stats & Details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card glass-card-hover p-6 text-center">
                <div className="font-serif text-4xl text-[#C8A96B] mb-2">20%</div>
                <div className="text-sm text-[#F8F3EB]/60">Reduced Handoff Time</div>
              </div>
              <div className="glass-card glass-card-hover p-6 text-center">
                <div className="font-serif text-4xl text-[#C8A96B] mb-2">30%</div>
                <div className="text-sm text-[#F8F3EB]/60">Bundle Size Reduced</div>
              </div>
              <div className="glass-card glass-card-hover p-6 text-center">
                <div className="font-serif text-4xl text-[#C8A96B] mb-2">92</div>
                <div className="text-sm text-[#F8F3EB]/60">PageSpeed Score</div>
              </div>
              <div className="glass-card glass-card-hover p-6 text-center">
                <div className="font-serif text-4xl text-[#C8A96B] mb-2">15+</div>
                <div className="text-sm text-[#F8F3EB]/60">Projects Shipped</div>
              </div>
            </div>

            {/* Technologies */}
            <div className="glass-card p-8">
              <h3 className="text-sm text-[#C8A96B] tracking-[0.2em] uppercase mb-6">
                Technologies I Work With
              </h3>
              <div className="flex flex-wrap gap-3">
                {["Next.js 15", "TypeScript", "React", "Tailwind CSS v4", "Framer Motion", "GSAP", "Node.js", "Figma", "Vercel"].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 text-sm text-[#F8F3EB]/80 border border-[#C8A96B]/20 rounded-full hover:border-[#C8A96B]/50 hover:text-[#C8A96B] transition-all duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="glass-card p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#C8A96B]/10 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#C8A96B]">
                    <path d="M12 14L9 11V5L12 2L15 5V11L12 14Z" fill="currentColor" />
                    <path d="M12 22C12 22 3 17 3 11V5L12 10L21 5V11C21 17 12 22 12 22Z" fill="currentColor" opacity="0.3" />
                  </svg>
                </div>
                <div>
                  <div className="font-serif text-lg text-[#F8F3EB]">B.Tech Computer Science</div>
                  <div className="text-sm text-[#F8F3EB]/60 mt-1">GLA University • In Progress</div>
                  <div className="text-sm text-[#C8A96B] mt-2">Google AI Essentials Certified</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
