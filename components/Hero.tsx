import React from 'react';
import { motion } from 'framer-motion';
import Card3D from './Card3D';
import { CONTACT_INFO, EDUCATION } from '../constants';
import { Github, Linkedin, Mail, Phone, MapPin, Award } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative pt-10 pb-24 overflow-hidden px-4">
      
      <div className="container mx-auto z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.5 }}
          className="text-center lg:text-left"
        >
          <div className="inline-block px-4 py-2 mb-6 text-sm font-bold font-mono text-black bg-toon-yellow border-2 border-black shadow-cartoon-sm rounded-lg transform -rotate-2">
            🚀 Full Stack Developer & Digital Marketer
          </div>
          
          <h1 className="text-6xl lg:text-8xl font-display font-black text-black leading-[0.9] mb-6 drop-shadow-sm">
            LOKESH <br />
            <span className="text-toon-blue">SINGH C.H</span>
          </h1>
          
          <p className="text-slate-700 text-xl font-bold mb-8 max-w-lg leading-relaxed mx-auto lg:mx-0">
            Bridging the gap between <span className="bg-toon-pink text-white px-1 transform inline-block -rotate-1">Code</span> and <span className="bg-toon-green text-white px-1 transform inline-block rotate-1">Growth</span>. 
            Building scalable apps & driving data-driven strategies.
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <a 
              href={`mailto:${CONTACT_INFO.email}`} 
              className="flex items-center gap-2 bg-toon-blue text-white border-2 border-black px-8 py-4 rounded-xl font-black text-lg hover:shadow-cartoon transition-all hover:-translate-y-1"
            >
              <Mail size={24} strokeWidth={2.5} /> Contact Me
            </a>
            <button className="flex items-center gap-2 bg-white text-black border-2 border-black px-8 py-4 rounded-xl font-black text-lg hover:bg-gray-50 hover:shadow-cartoon transition-all hover:-translate-y-1">
              <Github size={24} strokeWidth={2.5} /> GitHub
            </button>
          </div>
        </motion.div>

        <div className="flex justify-center perspective-1000">
          <motion.div
             initial={{ opacity: 0, y: 50, rotate: 5 }}
             animate={{ opacity: 1, y: 0, rotate: 0 }}
             transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
          >
            <Card3D intensity={25} className="w-full max-w-md" bgColor="bg-white">
              <div className="p-6 relative overflow-hidden h-full flex flex-col">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6 border-b-2 border-black pb-4 border-dashed">
                  <div className="w-16 h-16 bg-toon-purple rounded-full border-2 border-black flex items-center justify-center text-white text-2xl font-black shadow-cartoon-sm">
                    LS
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-black text-black">Profile Card</h3>
                    <p className="text-sm font-bold text-slate-500">Level 24 Developer</p>
                  </div>
                  <Award className="ml-auto text-toon-yellow" size={40} strokeWidth={2.5} />
                </div>

                {/* Stats/Info */}
                <div className="space-y-4 flex-grow">
                  <div className="bg-toon-bg p-4 rounded-xl border-2 border-black">
                     <p className="font-bold text-sm mb-1">Bio</p>
                     <p className="text-sm leading-tight">Versatile pro with technical chops in Java/React and strategic mindset in SEO/SEM.</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 font-bold text-slate-800">
                      <div className="p-2 bg-toon-pink text-white border-2 border-black rounded-lg shadow-cartoon-sm">
                        <MapPin size={18} strokeWidth={2.5} />
                      </div>
                      <span>{CONTACT_INFO.location}</span>
                    </div>
                    <div className="flex items-center gap-3 font-bold text-slate-800">
                      <div className="p-2 bg-toon-green text-white border-2 border-black rounded-lg shadow-cartoon-sm">
                        <Phone size={18} strokeWidth={2.5} />
                      </div>
                      <span>{CONTACT_INFO.phone}</span>
                    </div>
                    <div className="flex items-center gap-3 font-bold text-slate-800">
                       <div className="p-2 bg-toon-blue text-white border-2 border-black rounded-lg shadow-cartoon-sm">
                        <Linkedin size={18} strokeWidth={2.5} />
                      </div>
                      <span>Open to Connect</span>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-6 pt-4 border-t-2 border-black border-dashed">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Education</p>
                  <p className="text-black font-bold leading-tight">{EDUCATION.degree}</p>
                  <p className="text-toon-purple text-xs font-bold mt-1">{EDUCATION.institution}</p>
                </div>
              </div>
            </Card3D>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;