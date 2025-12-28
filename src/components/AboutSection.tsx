import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Code2, GraduationCap, MapPin } from 'lucide-react';
export function AboutSection() {
  return <section id="about" className="py-24 px-6 bg-white dark:bg-[#1e293b] transition-colors duration-300">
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
      }} className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left Column: Context/Stats */}
          <div className="order-2 md:order-1 relative">
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#f59e0b]/10 rounded-full blur-3xl" />

            <div className="grid grid-cols-2 gap-6 relative z-10">
              <div className="bg-[#fafaf9] dark:bg-[#0f172a] p-6 rounded-2xl border border-[#0f172a]/5 dark:border-white/5 transition-colors">
                <GraduationCap className="w-8 h-8 text-[#f59e0b] mb-4" />
                <h3 className="font-bold text-[#0f172a] dark:text-white text-lg transition-colors">
                  MBBS Student
                </h3>
                <p className="text-sm text-[#0f172a]/60 dark:text-white/60 mt-1 transition-colors">
                  Federal University Birnin Kebbi
                </p>
              </div>

              <div className="bg-[#fafaf9] dark:bg-[#0f172a] p-6 rounded-2xl border border-[#0f172a]/5 dark:border-white/5 transition-colors">
                <Code2 className="w-8 h-8 text-[#f59e0b] mb-4" />
                <h3 className="font-bold text-[#0f172a] dark:text-white text-lg transition-colors">
                  Full-Stack Dev
                </h3>
                <p className="text-sm text-[#0f172a]/60 dark:text-white/60 mt-1 transition-colors">
                  Django & React Specialist
                </p>
              </div>

              <div className="bg-[#fafaf9] dark:bg-[#0f172a] p-6 rounded-2xl border border-[#0f172a]/5 dark:border-white/5 transition-colors">
                <Stethoscope className="w-8 h-8 text-[#f59e0b] mb-4" />
                <h3 className="font-bold text-[#0f172a] dark:text-white text-lg transition-colors">
                  MedTech
                </h3>
                <p className="text-sm text-[#0f172a]/60 dark:text-white/60 mt-1 transition-colors">
                  Healthcare Innovation Focus
                </p>
              </div>

              <div className="bg-[#fafaf9] dark:bg-[#0f172a] p-6 rounded-2xl border border-[#0f172a]/5 dark:border-white/5 transition-colors">
                <MapPin className="w-8 h-8 text-[#f59e0b] mb-4" />
                <h3 className="font-bold text-[#0f172a] dark:text-white text-lg transition-colors">
                  Based In
                </h3>
                <p className="text-sm text-[#0f172a]/60 dark:text-white/60 mt-1 transition-colors">
                  Birnin Kebbi, Nigeria
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f172a] dark:text-white mb-8 transition-colors">
              About Me
            </h2>

            <div className="space-y-6 text-lg text-[#0f172a]/80 dark:text-white/80 leading-relaxed font-light transition-colors">
              <p>
                I am a multidisciplinary freelancer with a unique background in
                medical sciences and a passion for digital creativity. As a
                creative based in Nigeria, I operate at the intersection of two
                complex fields.
              </p>

              <p>
                My journey combines technical medical knowledge with advanced
                skills in UI/UX design, video production, and full-stack
                development. This dual perspective allows me to see problems
                differently.
              </p>

              <p className="border-l-4 border-[#f59e0b] pl-6 italic text-[#0f172a] dark:text-white transition-colors">
                "I don't just create content; I understand the technical nuance
                behind it—whether it's designing for a MedTech startup or
                transcribing complex clinical guidelines."
              </p>

              <p>
                Currently pursuing my Bachelor of Medicine, Bachelor of Surgery
                (MBBS), I am motivated to contribute innovative ideas that help
                organizations achieve seamless functionality and modern design
                in the healthcare space and beyond.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>;
}