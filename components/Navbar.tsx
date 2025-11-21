import React from 'react';
import { Code2, Briefcase, User, Mail } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const items = [
    { id: 'overview', label: 'Profile', icon: User, color: 'bg-toon-blue' },
    { id: 'experience', label: 'Work', icon: Briefcase, color: 'bg-toon-purple' },
    { id: 'skills', label: 'Skills', icon: Code2, color: 'bg-toon-pink' },
    { id: 'contact', label: 'Contact', icon: Mail, color: 'bg-toon-green' },
  ];

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white border-4 border-black rounded-full px-4 py-3 shadow-cartoon-lg flex gap-4 scale-90 md:scale-100 transition-transform">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative group flex flex-col items-center justify-center w-16 h-16 rounded-2xl border-2 border-black transition-all duration-300 ${
                isActive 
                  ? `${item.color} -translate-y-4 shadow-cartoon` 
                  : 'bg-gray-100 hover:bg-white hover:-translate-y-2'
              }`}
            >
              <item.icon 
                size={24} 
                className={`transition-colors ${isActive ? 'text-white' : 'text-black'}`} 
                strokeWidth={2.5}
              />
              <span className={`absolute -bottom-8 text-xs font-black uppercase tracking-wide bg-black text-white px-2 py-1 rounded transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;