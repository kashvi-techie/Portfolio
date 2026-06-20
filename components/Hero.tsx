"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1612] via-[#102019] to-[#0B1612]" />
        
        {/* Mist Effect */}
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#C8A96B]/5 rounded-full blur-[150px] animate-glow" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[#0F4C5C]/10 rounded-full blur-[120px]" />
        
        {/* Water Reflection Lines */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1612] to-transparent" />
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A96B]/20 to-transparent"
              style={{
                bottom: `${20 + i * 15}%`,
                opacity: 0.3 - i * 0.05,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-px bg-[#C8A96B]" />
              <span className="text-sm text-[#C8A96B] tracking-[0.2em] uppercase">
                UI Engineer & Design Systems Architect
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-[#F8F3EB]">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="block"
              >
                I craft digital
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="block text-gold-gradient"
              >
                experiences that feel
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="block"
              >
                intelligent, thoughtful
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="block"
              >
                and timeless.
              </motion.span>
            </h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="text-lg text-[#F8F3EB]/60 max-w-lg leading-relaxed"
            >
              Bridging the gap between high-fidelity product design and 
              production-ready frontend architectures. Specializing in luxury 
              interfaces and AI-native experiences.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <a href="#projects" className="btn-luxury">
                <span>View Selected Work</span>
              </a>
              <a href="#contact" className="btn-outline">
                Get in Touch
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="flex gap-12 pt-8 border-t border-[#C8A96B]/10"
            >
              <div>
                <div className="font-serif text-3xl text-[#C8A96B]">3+</div>
                <div className="text-sm text-[#F8F3EB]/50 mt-1">Years Experience</div>
              </div>
              <div>
                <div className="font-serif text-3xl text-[#C8A96B]">15+</div>
                <div className="text-sm text-[#F8F3EB]/50 mt-1">Projects Delivered</div>
              </div>
              <div>
                <div className="font-serif text-3xl text-[#C8A96B]">92</div>
                <div className="text-sm text-[#F8F3EB]/50 mt-1">PageSpeed Score</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            {/* Portrait Frame */}
            <div className="relative aspect-[3/4] max-w-md mx-auto">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border border-[#C8A96B]/20 rounded-[40px]" />
              <div className="absolute -inset-8 border border-[#C8A96B]/10 rounded-[50px]" />
              
              {/* Main Image Container */}
              <div className="relative h-full rounded-[32px] overflow-hidden glass-card">
                {/* Placeholder for portrait - using gradient as placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#13241C] via-[#0F4C5C]/30 to-[#0B1612]" />
                
                {/* Lotus Decoration */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3">
                  <svg
                    viewBox="0 0 400 120"
                    className="w-full h-full opacity-40"
                    preserveAspectRatio="xMidYMax meet"
                  >
                    {/* Lotus petals */}
                    <ellipse cx="200" cy="100" rx="30" ry="50" fill="#EFD4D4" opacity="0.3" />
                    <ellipse cx="170" cy="95" rx="25" ry="45" fill="#EFD4D4" opacity="0.25" transform="rotate(-20 170 95)" />
                    <ellipse cx="230" cy="95" rx="25" ry="45" fill="#EFD4D4" opacity="0.25" transform="rotate(20 230 95)" />
                    <ellipse cx="150" cy="90" rx="20" ry="40" fill="#EFD4D4" opacity="0.2" transform="rotate(-35 150 90)" />
                    <ellipse cx="250" cy="90" rx="20" ry="40" fill="#EFD4D4" opacity="0.2" transform="rotate(35 250 90)" />
                    {/* Water line */}
                    <path d="M 0 110 Q 100 105 200 110 T 400 110" stroke="#C8A96B" strokeWidth="0.5" fill="none" opacity="0.3" />
                  </svg>
                </div>

                {/* Peacock Feather Accent */}
                <div className="absolute top-8 right-8 opacity-60">
                  <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
                    <path
                      d="M30 0C30 0 10 20 10 40C10 55 20 65 30 65C40 65 50 55 50 40C50 20 30 0 30 0Z"
                      fill="url(#peacock-gradient)"
                    />
                    <circle cx="30" cy="35" r="8" fill="#0F4C5C" />
                    <circle cx="30" cy="35" r="4" fill="#1B6B73" />
                    <defs>
                      <linearGradient id="peacock-gradient" x1="30" y1="0" x2="30" y2="65">
                        <stop offset="0%" stopColor="#1B6B73" />
                        <stop offset="100%" stopColor="#0F4C5C" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Name Overlay */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="glass-card p-6">
                    <div className="text-sm text-[#C8A96B] tracking-wider mb-2">KASHVI PUNDIR</div>
                    <div className="font-serif text-xl text-[#F8F3EB]">Digital Experience Designer</div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-[#C8A96B]/10 blur-xl animate-float" />
              <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-[#0F4C5C]/20 blur-xl animate-float-slow" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-[#F8F3EB]/40 tracking-wider">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#C8A96B]/50 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
