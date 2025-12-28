import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';
export function ContactSection() {
  return <section id="contact" className="py-24 px-6 bg-[#0f172a] dark:bg-[#1e293b] text-white relative overflow-hidden transition-colors duration-300">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#f59e0b]/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">
            Get In Touch
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto font-light">
            Whether you need a full-stack developer, a UI/UX designer, or
            someone who understands the medical field, I'm ready to collaborate.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <motion.div initial={{
          opacity: 0,
          x: -20
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.2
        }} className="space-y-8">
            <a href="mailto:adamuahmadgulma@gmail.com" className="flex items-start group">
              <div className="bg-white/10 p-4 rounded-full mr-6 group-hover:bg-[#f59e0b] transition-colors duration-300">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Email</h3>
                <p className="text-white/60 group-hover:text-white transition-colors">
                  adamuahmadgulma@gmail.com
                </p>
              </div>
            </a>

            <a href="tel:+2347025956203" className="flex items-start group">
              <div className="bg-white/10 p-4 rounded-full mr-6 group-hover:bg-[#f59e0b] transition-colors duration-300">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Phone</h3>
                <p className="text-white/60 group-hover:text-white transition-colors">
                  +234 702 595 6203
                </p>
              </div>
            </a>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 20
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.4
        }} className="space-y-8">
            <a href="https://ng.linkedin.com/in/adamu-ahmad-941198247" target="_blank" rel="noopener noreferrer" className="flex items-start group">
              <div className="bg-white/10 p-4 rounded-full mr-6 group-hover:bg-[#f59e0b] transition-colors duration-300">
                <Linkedin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">LinkedIn</h3>
                <p className="text-white/60 group-hover:text-white transition-colors">
                  Connect on LinkedIn
                </p>
              </div>
            </a>

            <div className="flex items-start group">
              <div className="bg-white/10 p-4 rounded-full mr-6 group-hover:bg-[#f59e0b] transition-colors duration-300">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Location</h3>
                <p className="text-white/60">Birnin Kebbi, Nigeria</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{
        opacity: 0
      }} whileInView={{
        opacity: 1
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6,
        delay: 0.6
      }} className="mt-20 pt-8 border-t border-white/10 text-center text-white/40 text-sm">
          <p>© {new Date().getFullYear()} Adamu Ahmad. All rights reserved.</p>
        </motion.div>
      </div>
    </section>;
}