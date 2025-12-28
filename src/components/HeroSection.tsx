import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
export function HeroSection() {
  const {
    theme,
    toggleTheme
  } = useTheme();
  return <section className="min-h-screen flex flex-col justify-center items-center relative px-6 py-20 overflow-hidden bg-[#fafaf9] dark:bg-[#0f172a] transition-colors duration-300">
      {/* Theme Toggle Button */}
      <motion.button initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      delay: 0.5
    }} onClick={toggleTheme} className="absolute top-8 right-8 p-3 rounded-full bg-white dark:bg-white/10 border border-[#0f172a]/10 dark:border-white/10 hover:scale-110 transition-transform duration-200 shadow-lg" aria-label="Toggle theme">
        {theme === 'light' ? <Moon className="w-5 h-5 text-[#0f172a]" /> : <Sun className="w-5 h-5 text-white" />}
      </motion.button>

      <div className="max-w-4xl w-full mx-auto flex flex-col items-center text-center z-10">
        {/* Profile Image */}
        <motion.div initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.8,
        ease: 'easeOut'
      }} className="mb-10 relative">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-[#f59e0b]/20 shadow-xl relative z-10">
            <img src="/1000278581.png" alt="Adamu Ahmad" className="w-full h-full object-cover" />
          </div>
          {/* Decorative ring */}
          <div className="absolute inset-0 rounded-full border border-[#f59e0b]/40 scale-110 z-0" />
        </motion.div>

        {/* Text Content */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.3,
        ease: 'easeOut'
      }} className="space-y-6">
          <h2 className="text-[#f59e0b] font-medium tracking-widest text-sm md:text-base uppercase">
            The Creative Medic
          </h2>

          <h1 className="text-5xl md:text-7xl font-bold text-[#0f172a] dark:text-white leading-tight transition-colors">
            Adamu Ahmad
          </h1>

          <div className="h-px w-24 bg-[#0f172a]/20 dark:bg-white/20 mx-auto my-6 transition-colors" />

          <p className="text-xl md:text-2xl text-[#0f172a]/80 dark:text-white/80 font-light max-w-2xl mx-auto leading-relaxed transition-colors">
            Bridging{' '}
            <span className="font-medium text-[#0f172a] dark:text-white">
              Healthcare
            </span>
            ,{' '}
            <span className="font-medium text-[#0f172a] dark:text-white">
              Design
            </span>
            , and{' '}
            <span className="font-medium text-[#0f172a] dark:text-white">
              Digital Services
            </span>
          </p>

          <p className="text-sm md:text-base text-[#0f172a]/60 dark:text-white/60 mt-4 transition-colors">
            Medical Student & Full-Stack Developer
          </p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      delay: 1.2,
      duration: 1
    }} className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <motion.div animate={{
        y: [0, 10, 0]
      }} transition={{
        repeat: Infinity,
        duration: 2,
        ease: 'easeInOut'
      }}>
          <ArrowDown className="w-6 h-6 text-[#0f172a]/40 dark:text-white/40 transition-colors" />
        </motion.div>
      </motion.div>
    </section>;
}