import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial 3D asset loading
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Hero />;
      case 'experience':
        return <Experience />;
      case 'skills':
        return <Skills />;
      case 'contact':
        return <Contact />;
      default:
        return <Hero />;
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen w-screen bg-toon-yellow flex items-center justify-center overflow-hidden">
         <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }}>
         </div>
        <motion.div 
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="relative w-32 h-32 bg-toon-blue border-4 border-black shadow-cartoon rounded-full flex items-center justify-center"
        >
           <div className="text-4xl font-display font-black text-white">LS</div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans selection:bg-toon-purple selection:text-white">
      {/* Dot Pattern Background */}
      <div className="fixed inset-0 z-0 opacity-[0.15] pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(#000000 2px, transparent 2px)', 
             backgroundSize: '24px 24px' 
           }} 
      />
      
      {/* Colorful Blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-96 h-96 bg-toon-yellow rounded-full blur-3xl opacity-30 z-0 animate-float" />
      <div className="fixed bottom-[-10%] right-[-10%] w-96 h-96 bg-toon-blue rounded-full blur-3xl opacity-30 z-0 animate-float" style={{ animationDelay: '2s' }} />
      <div className="fixed top-[40%] left-[40%] w-64 h-64 bg-toon-pink rounded-full blur-3xl opacity-20 z-0 animate-float" style={{ animationDelay: '4s' }} />

      <main className="relative z-10 pb-32">
        <AnimatePresence mode='wait'>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;