import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Clock } from 'lucide-react';
type Project = {
  title: string;
  category: string;
  description: string;
  link: string;
  color: string;
  comingSoon: boolean;
};
const projects: Project[] = [{
  title: 'Alpha',
  category: 'Social Platform',
  description: 'A blog platform where people can post blogs, read content, and interact with other users through comments and engagement.',
  link: '#',
  color: 'bg-blue-900',
  comingSoon: true
}, {
  title: 'Beta',
  category: 'Medical Technology',
  description: 'A clinical decision support system designed to guide medical students in clinical practice to establish accurate diagnoses.',
  link: '#',
  color: 'bg-emerald-900',
  comingSoon: true
}, {
  title: 'NiMSA Website Backend',
  category: 'Backend Development',
  description: 'Backend infrastructure and API development for the Nigerian Medical Students Association website platform.',
  link: '#',
  color: 'bg-slate-800',
  comingSoon: true
}, {
  title: 'Delta',
  category: 'Feedback Platform',
  description: 'A feedback collector app where developers can gather user feedback. Features anonymous messaging for honest, constructive responses.',
  link: '#',
  color: 'bg-purple-900',
  comingSoon: true
}];
export function WorksSection() {
  return <section id="works" className="py-24 px-6 bg-[#fafaf9] dark:bg-[#0f172a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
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
      }} className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f172a] dark:text-white mb-4 transition-colors">
              Selected Works
            </h2>
            <p className="text-[#0f172a]/60 dark:text-white/60 max-w-xl transition-colors">
              A collection of projects demonstrating the fusion of healthcare
              knowledge and technical capability.
            </p>
          </div>
          <div className="h-px flex-1 bg-[#0f172a]/10 dark:bg-white/10 mb-4 ml-8 hidden md:block transition-colors" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: index * 0.1
        }} className="group">
              <div className="bg-white dark:bg-[#1e293b] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#0f172a]/5 dark:border-white/5 h-full flex flex-col">
                {/* Placeholder Image Area */}
                <div className={`h-64 ${project.color} relative overflow-hidden group-hover:opacity-95 transition-opacity`}>
                  <div className="absolute inset-0 flex items-center justify-center text-white/20 font-serif text-4xl font-bold">
                    {project.title.charAt(0)}
                  </div>

                  {/* Coming Soon Badge */}
                  {project.comingSoon && <div className="absolute top-4 left-4 bg-[#f59e0b] text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg">
                      <Clock className="w-3 h-3" />
                      COMING SOON
                    </div>}
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[#f59e0b] text-xs font-bold tracking-wider uppercase">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#0f172a] dark:text-white mb-3 transition-colors font-serif">
                    {project.title}
                  </h3>

                  <p className="text-[#0f172a]/70 dark:text-white/70 leading-relaxed mb-6 flex-grow transition-colors">
                    {project.description}
                  </p>

                  <div className="flex items-center text-[#0f172a]/40 dark:text-white/40 font-medium text-sm transition-colors">
                    {project.comingSoon ? <>
                        <Clock className="w-4 h-4 mr-2" />
                        Launching Soon
                      </> : <>
                        View Project <ExternalLink className="w-4 h-4 ml-2" />
                      </>}
                  </div>
                </div>
              </div>
            </motion.div>)}
        </div>
      </div>
    </section>;
}