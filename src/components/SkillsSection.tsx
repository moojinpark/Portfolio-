import React from 'react';
import { motion } from 'framer-motion';
const techSkills = ['HTML5 & CSS3', 'JavaScript (ES6+)', 'React', 'Tailwind CSS', 'Python', 'Django', 'Flask', 'MySQL', 'Git & Version Control'];
const medicalSkills = ['Clinical Knowledge', 'Medical Terminology', 'Healthcare Workflow', 'Patient Care', 'Medical Transcription', 'Research Methodology'];
export function SkillsSection() {
  return <section id="skills" className="py-24 px-6 bg-[#0f172a] dark:bg-[#1e293b] text-white transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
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
      }} className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Expertise
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            A unique synthesis of technical proficiency and medical
            understanding.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Technical Skills */}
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
        }} className="bg-white/5 dark:bg-white/10 p-8 rounded-3xl border border-white/10 backdrop-blur-sm transition-colors">
            <h3 className="text-2xl font-bold mb-8 text-[#f59e0b] font-serif">
              Technical Arsenal
            </h3>
            <div className="flex flex-wrap gap-3">
              {techSkills.map((skill, index) => <span key={index} className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-white/90 border border-white/5">
                  {skill}
                </span>)}
            </div>
          </motion.div>

          {/* Medical Background */}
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
        }} className="bg-white/5 dark:bg-white/10 p-8 rounded-3xl border border-white/10 backdrop-blur-sm transition-colors">
            <h3 className="text-2xl font-bold mb-8 text-[#f59e0b] font-serif">
              Medical Background
            </h3>
            <div className="flex flex-wrap gap-3">
              {medicalSkills.map((skill, index) => <span key={index} className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-white/90 border border-white/5">
                  {skill}
                </span>)}
            </div>
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-white/60 text-sm italic">
                Currently enrolled: Bachelor of Medicine, Bachelor of Surgery
                (MBBS) - Class of 2028
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
}