import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE } from '../constants';
import Card3D from './Card3D';
import { Calendar, Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-32 container mx-auto px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-display font-black text-black mb-4 drop-shadow-sm">
          <span className="text-toon-blue">My</span> Journey
        </h2>
        <p className="text-slate-600 font-bold text-lg">Leveling up through Tech & Marketing</p>
      </motion.div>

      <div className="relative max-w-5xl mx-auto">
        {/* Center Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-2 h-full bg-black rounded-full hidden lg:block opacity-10" />

        <div className="flex flex-col gap-12">
          {EXPERIENCE.map((job, index) => {
            const isEven = index % 2 === 0;
            // Alternate colors for fun
            const colors = ['bg-toon-bg', 'bg-pink-50', 'bg-purple-50', 'bg-yellow-50'];
            const bgColor = colors[index % colors.length];

            return (
              <div key={job.id} className={`flex flex-col lg:flex-row items-center gap-8 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Empty space */}
                <div className="hidden lg:block flex-1" />

                {/* Timeline Node */}
                <div className="hidden lg:flex w-14 h-14 rounded-full bg-white border-4 border-black items-center justify-center z-10 shadow-cartoon-sm">
                   <span className="text-xl font-black text-black">{EXPERIENCE.length - index}</span>
                </div>

                {/* Content Card */}
                <div className="flex-1 w-full perspective-1000">
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, type: "spring" }}
                    viewport={{ once: true, margin: "-50px" }}
                  >
                    <Card3D intensity={8} className="h-full" bgColor="bg-white">
                      <div className={`p-6 h-full relative overflow-hidden group rounded-xl`}>
                         <div className={`absolute inset-0 ${bgColor} opacity-50`} />
                         <div className="relative z-10">
                            <div className="flex flex-wrap justify-between items-start gap-2 mb-4 border-b-2 border-black/10 pb-3">
                              <div>
                                <h3 className="text-xl font-black text-black leading-tight">{job.role}</h3>
                                <h4 className="text-lg font-bold text-toon-purple">{job.company}</h4>
                                <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 mt-1">
                                    <Briefcase size={14} strokeWidth={3} />
                                    <span>{job.type}</span>
                                    <span className="mx-1">•</span>
                                    <span>{job.location}</span>
                                </div>
                              </div>
                              <div className="bg-black text-white px-3 py-1 rounded-lg shadow-cartoon-sm flex items-center gap-2 transform rotate-2">
                                <Calendar size={14} className="text-toon-yellow" />
                                <span className="text-xs font-bold">{job.period}</span>
                              </div>
                            </div>
                            
                            <ul className="space-y-3">
                              {job.achievements.map((ach, i) => (
                                <li key={i} className="flex gap-3 text-sm font-medium text-slate-700 leading-relaxed">
                                  <span className="min-w-[6px] h-[6px] bg-black rounded-full mt-2"></span>
                                  {ach}
                                </li>
                              ))}
                            </ul>
                         </div>
                      </div>
                    </Card3D>
                  </motion.div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Experience;