
import React from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import BibleReader from './components/BibleReader';
import Footer from './components/Footer';
import OnboardingTour from './components/OnboardingTour';
import { MessageCircle, BookOpen, Calendar, User } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen page-fade-in bg-primary text-white selection:bg-cyan-500/30">
      {/* Interactive Contextual Onboarding */}
      <OnboardingTour />

      {/* Main Header */}
      <Header />

      {/* Main Application Area */}
      <div className="flex flex-1 h-[calc(100vh-72px)] overflow-hidden">
        {/* Books Sidebar - Targeted by Tour */}
        <Sidebar />

        {/* Bible Viewer - Targeted by Tour (Toolbar is inside) */}
        <div className="flex-1 relative flex flex-col">
          <BibleReader />
        </div>
      </div>

      {/* Global Footer (Used for Landing context) */}
      <Footer />

      {/* AI Floating Button - Targeted by Tour */}
      <button 
        id="ai-btn-tour"
        className="fixed bottom-24 sm:bottom-6 left-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-2xl p-4 shadow-[0_10px_30px_rgba(6,182,212,0.4)] hover:shadow-[0_15px_40px_rgba(6,182,212,0.6)] transform hover:scale-110 active:scale-95 transition-all duration-300 z-50 group"
        aria-label="Bible AI Assistant"
      >
        <MessageCircle size={26} />
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] rounded-full w-5 h-5 flex items-center justify-center animate-bounce font-black border-2 border-primary">AI</span>
        
        <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-neutral-900 border border-white/10 px-4 py-2 rounded-2xl text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none transform translate-x-2 group-hover:translate-x-0 shadow-2xl">
          <span className="text-cyan-400 font-bold ml-1">یار هوشمند:</span> سوالی داری؟ بپرس!
        </div>
      </button>

      {/* Mobile Sticky Tab Bar */}
      <div className="fixed bottom-0 left-0 w-full md:hidden bg-neutral-900/95 backdrop-blur-2xl border-t border-white/5 flex justify-around items-center py-4 px-6 z-[60] shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <button className="flex flex-col items-center gap-1 text-dimWhite hover:text-white transition-colors">
          <BookOpen size={20} className="text-cyan-500" />
          <span className="text-[10px] font-bold">کتاب</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-dimWhite hover:text-white transition-colors">
          <Calendar size={20} />
          <span className="text-[10px] font-bold">رویدادها</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-dimWhite hover:text-white transition-colors">
           <div className="w-10 h-10 bg-blue-gradient rounded-full flex items-center justify-center text-primary transform -translate-y-4 border-4 border-primary shadow-xl">
             <MessageCircle size={20} />
           </div>
           <span className="text-[10px] font-bold -mt-3">یار هوشمند</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-dimWhite hover:text-white transition-colors">
          <User size={20} />
          <span className="text-[10px] font-bold">پروفایل</span>
        </button>
      </div>
    </div>
  );
};

export default App;
