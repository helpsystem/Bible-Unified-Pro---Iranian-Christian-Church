
import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ONBOARDING_STEPS } from '../constants';

const OnboardingTour: React.FC = () => {
  const [step, setStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [popoverStyle, setPopoverStyle] = useState<React.CSSProperties>({});
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasSeen = localStorage.getItem('hasSeenTourV3');
    if (!hasSeen) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  useLayoutEffect(() => {
    if (!isVisible) return;

    const currentStep = ONBOARDING_STEPS[step];
    const isMobile = window.innerWidth < 768;

    if (currentStep.targetId) {
      const target = document.getElementById(currentStep.targetId);
      if (target) {
        const rect = target.getBoundingClientRect();
        setTargetRect(rect);

        if (isMobile) {
          setPopoverStyle({
            position: 'fixed',
            bottom: '120px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '90vw',
          });
        } else {
          // Point to element with safety boundaries
          const popoverWidth = 380;
          const popoverHeight = 250;
          const margin = 20;

          let top = rect.bottom + margin;
          let left = rect.left + rect.width / 2 - popoverWidth / 2;

          // Horizontal bounds check
          if (left < margin) left = margin;
          if (left + popoverWidth > window.innerWidth - margin) left = window.innerWidth - popoverWidth - margin;

          // Vertical bounds check (if no space below, show above)
          if (top + popoverHeight > window.innerHeight - margin) {
            top = rect.top - popoverHeight - margin;
          }

          setPopoverStyle({
            top: `${top}px`,
            left: `${left}px`,
            width: `${popoverWidth}px`,
          });
        }
        return;
      }
    }
    
    setTargetRect(null);
    setPopoverStyle({
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: isMobile ? '90vw' : '400px',
    });
  }, [step, isVisible]);

  const handleFinish = () => {
    localStorage.setItem('hasSeenTourV3', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  const currentStep = ONBOARDING_STEPS[step];

  return (
    <div className="fixed inset-0 z-[1000] pointer-events-none">
      {/* Dynamic Overlay with Focus Hole */}
      <div 
        className="absolute inset-0 bg-black/85 pointer-events-auto transition-all duration-700 ease-in-out" 
        style={{
          clipPath: targetRect 
            ? `polygon(0% 0%, 0% 100%, ${targetRect.left - 10}px 100%, ${targetRect.left - 10}px ${targetRect.top - 10}px, ${targetRect.right + 10}px ${targetRect.top - 10}px, ${targetRect.right + 10}px ${targetRect.bottom + 10}px, ${targetRect.left - 10}px ${targetRect.bottom + 10}px, ${targetRect.left - 10}px 100%, 100% 100%, 100% 0%)`
            : 'none'
        }}
      />

      {/* Popover Bubble */}
      <div 
        ref={popoverRef}
        className="absolute pointer-events-auto bg-neutral-900 border border-white/10 p-8 rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,1)] transition-all duration-500 ease-out border-gradient"
        style={popoverStyle}
        dir="rtl"
      >
        <button onClick={handleFinish} className="absolute left-6 top-6 text-gray-500 hover:text-white transition-colors"><X size={20} /></button>

        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
             <div className="w-12 h-12 rounded-2xl bg-blue-gradient flex items-center justify-center text-primary font-black text-xl shadow-xl">{step + 1}</div>
             <h3 className="text-2xl font-black text-white tracking-tight">{currentStep.title}</h3>
          </div>
          <p className="text-sm sm:text-base text-dimWhite leading-loose font-medium">{currentStep.description}</p>
        </div>

        <div className="flex justify-between items-center pt-2">
          <div className="flex gap-2">
            {ONBOARDING_STEPS.map((_, i) => (
              <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-cyan-500' : 'w-2 bg-neutral-800'}`} />
            ))}
          </div>
          
          <div className="flex gap-2">
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)} className="p-3.5 rounded-2xl bg-neutral-800 text-white hover:bg-neutral-700 transition-all active:scale-90">
                <ChevronRight size={20} />
              </button>
            )}
            
            {step < ONBOARDING_STEPS.length - 1 ? (
              <button 
                onClick={() => setStep(s => s + 1)} 
                className="flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-blue-gradient text-primary font-black hover:scale-105 active:scale-95 transition-all text-sm shadow-xl shadow-cyan-500/10"
              >
                بعدی <ChevronLeft size={18} />
              </button>
            ) : (
              <button onClick={handleFinish} className="px-10 py-3.5 rounded-2xl bg-cyan-500 text-white font-black hover:bg-cyan-600 transition-all text-sm shadow-2xl shadow-cyan-500/30">
                پایان و شروع
              </button>
            )}
          </div>
        </div>

        {/* Pointer Arrow (only on desktop if target exists) */}
        {targetRect && !window.matchMedia("(max-width: 767px)").matches && (
          <div 
            className={`absolute w-5 h-5 bg-neutral-900 border-l border-t border-white/10 rotate-45 transition-all duration-500 ${
               parseInt(String(popoverStyle.top || '0')) > targetRect.bottom ? '-top-2.5 left-1/2 -translate-x-1/2' : '-bottom-2.5 left-1/2 -translate-x-1/2 rotate-[225deg]'
            }`}
          />
        )}
      </div>
    </div>
  );
};

export default OnboardingTour;
