
import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Globe, User, Bell, Heart } from 'lucide-react';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`w-full sticky top-0 z-[100] transition-all duration-300 ${scrolled ? 'py-2 bg-primary/95 backdrop-blur-xl border-b border-white/5 shadow-2xl' : 'py-4 bg-transparent border-b border-transparent'}`}>
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="relative">
            <div className="w-12 h-12 bg-blue-gradient rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500 shadow-lg shadow-cyan-500/20">
              <span className="text-primary font-black text-xl italic">ICC</span>
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-primary animate-pulse" />
          </div>
          <div className="hidden lg:flex flex-col">
            <span className="text-white text-lg font-black leading-tight tracking-tight">کلیسای مسیحی ایرانی</span>
            <span className="text-[10px] text-cyan-500 font-bold uppercase tracking-[0.3em]">Washington D.C.</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex flex-1 justify-center items-center gap-1">
          {['خانه', 'خدمات', 'منابع', 'رویدادها', 'درباره ما'].map((item) => (
            <a 
              key={item} 
              href="#" 
              className="px-5 py-2 text-dimWhite hover:text-white transition-all font-bold text-sm rounded-xl hover:bg-white/5 relative group"
            >
              {item}
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-cyan-500 transition-all group-hover:w-4 rounded-full" />
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 bg-neutral-900/50 p-1.5 rounded-2xl border border-white/5">
            <button className="p-2 text-dimWhite hover:text-white hover:bg-white/5 rounded-xl transition-all" title="جستجو"><Search size={18} /></button>
            <button className="p-2 text-dimWhite hover:text-white hover:bg-white/5 rounded-xl transition-all relative">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-primary" />
            </button>
            <div className="w-px h-6 bg-white/10 mx-1" />
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-bold text-white hover:bg-white/5 rounded-xl transition-all">
              <User size={18} className="text-cyan-500" />
              <span>ورود</span>
            </button>
          </div>
          
          <button className="py-2.5 px-6 font-black text-sm text-primary bg-blue-gradient rounded-2xl shadow-lg shadow-cyan-500/20 hover:scale-105 active:scale-95 transition-all hidden sm:block">
            ثبت نام
          </button>

          <button 
            className="lg:hidden p-2.5 bg-white/5 rounded-xl text-white hover:bg-white/10 transition-all" 
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Professional Overlay Menu */}
      <div className={`fixed inset-0 bg-primary/98 backdrop-blur-2xl z-[150] transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="p-8 h-full flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-gradient rounded-xl" />
              <span className="text-white text-xl font-black">منوی اصلی</span>
            </div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-3 bg-white/5 rounded-2xl text-white">
              <X size={24} />
            </button>
          </div>

          <div className="space-y-2">
            {['خانه', 'موعظه‌ها', 'کتاب مقدس', 'پخش زنده', 'رویدادها', 'دعا', 'عطاء'].map((item, idx) => (
              <a 
                key={item} 
                href="#" 
                style={{ transitionDelay: `${idx * 50}ms` }}
                className={`flex items-center justify-between p-5 rounded-3xl text-dimWhite hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-12'}`}
              >
                <span className="text-xl font-black">{item}</span>
                <ChevronRight className="rotate-180 opacity-30 group-hover:opacity-100 transition-all" />
              </a>
            ))}
          </div>

          <div className="mt-auto grid grid-cols-2 gap-4">
             <button className="py-5 rounded-[2rem] bg-neutral-900 text-white font-black border border-white/5">ورود</button>
             <button className="py-5 rounded-[2rem] bg-blue-gradient text-primary font-black shadow-2xl">ثبت نام</button>
          </div>
        </div>
      </div>
    </header>
  );
};

const ChevronRight = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
);

export default Header;
