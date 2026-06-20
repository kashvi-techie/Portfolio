"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background - Lotus Pond at Dusk */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1612] via-[#102019] to-[#0B1612]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C8A96B]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#0F4C5C]/10 rounded-full blur-[120px]" />
      
      {/* Lotus Decoration */}
      <div className="absolute bottom-0 left-0 right-0 opacity-20">
        <svg viewBox="0 0 1200 200" className="w-full" preserveAspectRatio="xMidYMax meet">
          {/* Water surface */}
          <path d="M 0 150 Q 300 140 600 150 T 1200 150 L 1200 200 L 0 200 Z" fill="#0F4C5C" opacity="0.3" />
          
          {/* Lotus flowers */}
          <g transform="translate(200, 120)">
            <ellipse cx="0" cy="0" rx="15" ry="25" fill="#EFD4D4" opacity="0.4" />
            <ellipse cx="-12" cy="-5" rx="12" ry="20" fill="#EFD4D4" opacity="0.3" transform="rotate(-25)" />
            <ellipse cx="12" cy="-5" rx="12" ry="20" fill="#EFD4D4" opacity="0.3" transform="rotate(25)" />
          </g>
          
          <g transform="translate(800, 130)">
            <ellipse cx="0" cy="0" rx="12" ry="20" fill="#EFD4D4" opacity="0.3" />
            <ellipse cx="-10" cy="-4" rx="10" ry="16" fill="#EFD4D4" opacity="0.25" transform="rotate(-20)" />
            <ellipse cx="10" cy="-4" rx="10" ry="16" fill="#EFD4D4" opacity="0.25" transform="rotate(20)" />
          </g>
          
          {/* Ripple circles */}
          <circle cx="400" cy="160" r="30" stroke="#C8A96B" strokeWidth="0.5" fill="none" opacity="0.2" />
          <circle cx="400" cy="160" r="50" stroke="#C8A96B" strokeWidth="0.3" fill="none" opacity="0.1" />
          <circle cx="900" cy="170" r="25" stroke="#C8A96B" strokeWidth="0.5" fill="none" opacity="0.15" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-[#C8A96B]" />
            <span className="text-sm text-[#C8A96B] tracking-[0.2em] uppercase">
              Get in Touch
            </span>
            <div className="w-12 h-px bg-[#C8A96B]" />
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#F8F3EB]">
            Let's build something
            <span className="block text-gold-gradient">meaningful together.</span>
          </h2>

          <p className="text-lg text-[#F8F3EB]/60 max-w-2xl mx-auto">
            I'm currently available for freelance projects and full-time opportunities. 
            Whether you have a project in mind or just want to connect, I'd love to hear from you.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mt-12"
        >
          <a href="mailto:kashvipcm@gmail.com" className="btn-luxury">
            <span>Start a Conversation</span>
          </a>
          <a
            href="https://www.linkedin.com/in/kashvi-pundir-3502183b1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Connect on LinkedIn
          </a>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid md:grid-cols-3 gap-8"
        >
          <div className="glass-card p-6">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#C8A96B]/10 flex items-center justify-center mb-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#C8A96B]">
                <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" />
                <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <div className="text-sm text-[#F8F3EB]/50 mb-1">Email</div>
            <a href="mailto:kashvipcm@gmail.com" className="text-[#F8F3EB] hover:text-[#C8A96B] transition-colors">
              kashvipcm@gmail.com
            </a>
          </div>

          <div className="glass-card p-6">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#C8A96B]/10 flex items-center justify-center mb-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#C8A96B]">
                <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="currentColor" />
              </svg>
            </div>
            <div className="text-sm text-[#F8F3EB]/50 mb-1">Location</div>
            <div className="text-[#F8F3EB]">Greater Noida, India</div>
          </div>

          <div className="glass-card p-6">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#C8A96B]/10 flex items-center justify-center mb-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#C8A96B]">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21C9.5 20.77 9.5 20.14 9.5 19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.5 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.3 6.95 11.15 6.84 12 6.84C12.85 6.84 13.7 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.35 14.5 18.31C14.5 19.71 14.5 20.88 14.5 21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12C22 6.48 17.52 2 12 2Z" fill="currentColor" />
              </svg>
            </div>
            <div className="text-sm text-[#F8F3EB]/50 mb-1">GitHub</div>
            <a
              href="https://github.com/kashvi-techie"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F8F3EB] hover:text-[#C8A96B] transition-colors"
            >
              @kashvi-techie
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-32 border-t border-[#C8A96B]/10 pt-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C8A96B] to-[#D8BF87] flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#0B1612]">
                <path d="M12 2C12 2 8 6 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 6 12 2 12 2Z" fill="currentColor" />
                <path d="M12 14C12 14 6 16 6 20C6 21.1 6.9 22 8 22H16C17.1 22 18 21.1 18 20C18 16 12 14 12 14Z" fill="currentColor" opacity="0.6" />
              </svg>
            </div>
            <span className="font-serif text-sm text-[#F8F3EB]/60">
              Kashvi Pundir
            </span>
          </div>
          <p className="text-sm text-[#F8F3EB]/40">
            © 2025 All rights reserved. Crafted with intention.
          </p>
        </div>
      </div>
    </section>
  );
}
