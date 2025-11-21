import React from 'react';
import { CONTACT_INFO } from '../constants';
import Card3D from './Card3D';
import { Mail, Phone, Linkedin, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center container mx-auto px-4 py-20">
      <div className="w-full max-w-4xl perspective-1000">
        <Card3D intensity={5} className="w-full" bgColor="bg-white">
          <div className="grid md:grid-cols-2 bg-white rounded-xl overflow-hidden">
            
            {/* Info Side */}
            <div className="p-8 md:p-12 bg-toon-dark text-white relative overflow-hidden">
              {/* Decorative Circles */}
              <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-toon-blue rounded-full opacity-20 blur-2xl"></div>
              <div className="absolute bottom-[-20px] left-[-20px] w-32 h-32 bg-toon-pink rounded-full opacity-20 blur-2xl"></div>

              <h2 className="text-4xl font-display font-black mb-6">Let's <span className="text-toon-yellow">Chat!</span></h2>
              <p className="text-slate-300 font-bold mb-10 leading-relaxed">
                Have a project in mind? Want to discuss SEO strategies? Or just say hi? I'm all ears!
              </p>

              <div className="space-y-6 relative z-10">
                <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-4 text-white hover:text-toon-blue transition-colors group">
                  <div className="p-3 bg-white/10 border-2 border-white/20 rounded-xl group-hover:bg-toon-blue group-hover:border-toon-blue group-hover:rotate-12 transition-all">
                    <Mail strokeWidth={2.5} />
                  </div>
                  <span className="font-bold">{CONTACT_INFO.email}</span>
                </a>
                <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center gap-4 text-white hover:text-toon-green transition-colors group">
                  <div className="p-3 bg-white/10 border-2 border-white/20 rounded-xl group-hover:bg-toon-green group-hover:border-toon-green group-hover:-rotate-12 transition-all">
                    <Phone strokeWidth={2.5} />
                  </div>
                  <span className="font-bold">{CONTACT_INFO.phone}</span>
                </a>
                <div className="flex items-center gap-4 text-white hover:text-toon-purple transition-colors group">
                  <div className="p-3 bg-white/10 border-2 border-white/20 rounded-xl group-hover:bg-toon-purple group-hover:border-toon-purple transition-all">
                    <MapPin strokeWidth={2.5} />
                  </div>
                  <span className="font-bold">{CONTACT_INFO.location}</span>
                </div>
                
                {/* LinkedIn Update */}
                 <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-white hover:text-blue-400 transition-colors group">
                  <div className="p-3 bg-white/10 border-2 border-white/20 rounded-xl group-hover:bg-blue-500 group-hover:border-blue-500 group-hover:rotate-12 transition-all">
                    <Linkedin strokeWidth={2.5} />
                  </div>
                  <span className="font-bold">Connect on LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Form Side */}
            <div className="p-8 md:p-12 bg-white relative">
              <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
              
              <form className="relative z-10 w-full space-y-5">
                <h3 className="text-2xl font-black text-black mb-2">Send a Message</h3>
                
                <div className="space-y-1">
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-500">Your Name</label>
                  <input type="text" className="w-full bg-slate-50 border-2 border-black rounded-xl px-4 py-3 text-black font-bold focus:outline-none focus:shadow-cartoon-sm focus:-translate-y-1 transition-all placeholder:text-slate-400" placeholder="John Doe" />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-500">Email Address</label>
                  <input type="email" className="w-full bg-slate-50 border-2 border-black rounded-xl px-4 py-3 text-black font-bold focus:outline-none focus:shadow-cartoon-sm focus:-translate-y-1 transition-all placeholder:text-slate-400" placeholder="john@example.com" />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-500">Message</label>
                  <textarea rows={4} className="w-full bg-slate-50 border-2 border-black rounded-xl px-4 py-3 text-black font-bold focus:outline-none focus:shadow-cartoon-sm focus:-translate-y-1 transition-all resize-none placeholder:text-slate-400" placeholder="Hello Lokesh..." />
                </div>
                
                <button type="button" className="w-full bg-toon-blue text-white border-2 border-black font-black text-lg py-3 rounded-xl hover:shadow-cartoon active:shadow-none active:translate-y-1 transition-all flex items-center justify-center gap-2 mt-4">
                  <Send size={20} strokeWidth={3} /> Send Message
                </button>
              </form>
            </div>

          </div>
        </Card3D>
      </div>
    </div>
  );
};

export default Contact;