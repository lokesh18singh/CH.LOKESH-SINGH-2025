import React from 'react';
import { motion } from 'framer-motion';
import { TECHNICAL_SKILLS, MARKETING_SKILLS, CERTIFICATIONS } from '../constants';
import { Award, Code, Megaphone, Star } from 'lucide-react';

// Helper to get icon class
const getIconClass = (skill: string) => {
  const map: Record<string, string> = {
    "Java": "devicon-java-plain colored",
    "Python": "devicon-python-plain colored",
    "JavaScript": "devicon-javascript-plain colored",
    "C": "devicon-c-plain colored",
    "PHP": "devicon-php-plain colored",
    "HTML5": "devicon-html5-plain colored",
    "CSS3": "devicon-css3-plain colored",
    "AngularJS": "devicon-angularjs-plain colored",
    "ReactJS": "devicon-react-original colored",
    "Bootstrap": "devicon-bootstrap-plain colored",
    "Spring Boot": "devicon-spring-original colored",
    "Hibernate": "devicon-hibernate-plain colored",
    "Django": "devicon-django-plain colored",
    "Node.js": "devicon-nodejs-plain-wordmark colored",
    "MySQL": "devicon-mysql-plain colored",
    "PostgreSQL": "devicon-postgresql-plain colored",
    "Git": "devicon-git-plain colored",
    "GitHub": "devicon-github-original colored",
    "VS Code": "devicon-vscode-plain colored",
    "IntelliJ IDEA": "devicon-intellij-plain colored",
    "Jira": "devicon-jira-plain colored",
    "Postman": "devicon-postman-plain colored",
    "Canva": "devicon-canva-original colored",
    "Google Analytics": "devicon-google-plain colored",
  };
  return map[skill] || "";
};

const SkillGroup: React.FC<{ title: string; skills: string[]; delay: number; color: string }> = ({ title, skills, delay, color }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay: delay * 0.1, duration: 0.5, type: 'spring' }}
    className="bg-white border-4 border-black rounded-2xl p-6 shadow-cartoon hover:shadow-cartoon-lg transition-all duration-300"
  >
    <h4 className={`text-xl font-black mb-6 border-b-2 border-dashed border-black/20 pb-2 ${color}`}>{title}</h4>
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, idx) => {
        const iconClass = getIconClass(skill);
        return (
          <motion.div 
            key={idx} 
            whileHover={{ scale: 1.1, rotate: 3 }}
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-800 bg-slate-100 rounded-lg border-2 border-black hover:bg-white hover:shadow-cartoon-sm transition-all cursor-default"
          >
            {iconClass ? (
              <i className={`${iconClass} text-lg`}></i>
            ) : (
              <span className="w-2 h-2 rounded-full bg-slate-400"></span>
            )}
            {skill}
          </motion.div>
        )
      })}
    </div>
  </motion.div>
);

const Skills: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-32 container mx-auto px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-display font-black text-black mb-4">
          Skills & <span className="text-toon-green underline decoration-wavy decoration-4">Badges</span>
        </h2>
        <p className="text-slate-600 font-bold text-lg">My Tech Stack & Tools</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12">
        
        {/* Technical Skills Column */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-xl border-2 border-black bg-toon-blue text-white shadow-cartoon-sm transform -rotate-3">
              <Code size={28} strokeWidth={3} />
            </div>
            <h3 className="text-3xl font-display font-black text-black">Coding</h3>
          </div>
          <div className="space-y-6">
            {TECHNICAL_SKILLS.map((group, idx) => (
              <SkillGroup 
                key={idx} 
                title={group.category} 
                skills={group.skills} 
                delay={idx} 
                color="text-toon-blue" 
              />
            ))}
          </div>
        </div>

        {/* Marketing Skills Column */}
        <div>
          <div className="flex items-center gap-3 mb-8">
             <div className="p-3 rounded-xl border-2 border-black bg-toon-pink text-white shadow-cartoon-sm transform rotate-3">
              <Megaphone size={28} strokeWidth={3} />
            </div>
            <h3 className="text-3xl font-display font-black text-black">Marketing</h3>
          </div>
          <div className="space-y-6">
            {MARKETING_SKILLS.map((group, idx) => (
              <SkillGroup 
                key={idx} 
                title={group.category} 
                skills={group.skills} 
                delay={idx + 5} 
                color="text-toon-pink" 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Certifications Section */}
      <div className="mt-24">
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="p-3 rounded-xl border-2 border-black bg-toon-yellow text-black shadow-cartoon-sm">
            <Award size={28} strokeWidth={3} />
          </div>
          <h3 className="text-3xl font-display font-black text-black">Certifications</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              transition={{ delay: idx * 0.05 }}
              className="flex items-start gap-4 bg-white border-4 border-black p-4 rounded-xl shadow-cartoon hover:shadow-cartoon-lg transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-toon-yellow w-16 h-16 transform translate-x-8 -translate-y-8 rotate-45 border-b-4 border-l-4 border-black" />
              
              <div className="p-2 bg-toon-bg border-2 border-black rounded-lg text-toon-purple">
                  <Star size={20} strokeWidth={3} fill="currentColor" className="text-toon-purple/20" />
              </div>
              <div className="relative z-10">
                <h4 className="text-black font-black text-sm leading-tight">{cert.name}</h4>
                <p className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wide">{cert.provider}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;