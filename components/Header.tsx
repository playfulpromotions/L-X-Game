
import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Language } from '../types';

interface HeaderProps {
  openedCount: number;
  total: number;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ openedCount, total, language, setLanguage }) => {
  const percentage = Math.round((openedCount / total) * 100);
  const [milestoneMsg, setMilestoneMsg] = useState<string | null>(null);
  const prevPercentageRef = useRef(percentage);

  // Define milestones and handle message triggering
  useEffect(() => {
    const milestones = [30, 50, 70, 100];
    const prev = prevPercentageRef.current;
    
    // Check if we crossed a milestone in this update (increasing)
    const crossed = milestones.find(m => percentage >= m && prev < m);

    if (crossed) {
      // Play Milestone Sound
      const milestoneSound = new Audio("/sounds/milestone.mp3");
      milestoneSound.volume = 0.5;
      milestoneSound.play().catch(() => {});

      let msg = '';
      if (language === 'vi') {
        if (crossed === 30) msg = "Bắt đầu nhận ra rồi đấy.";
        if (crossed === 50) msg = "Nửa tỉnh nửa mê.";
        if (crossed === 70) msg = "Ngộ ra kha khá.";
        if (crossed === 100) msg = "Giác ngộ hoàn toàn.";
      } else {
        if (crossed === 30) msg = "You’re starting to see.";
        if (crossed === 50) msg = "Half awake.";
        if (crossed === 70) msg = "Clarity emerging.";
        if (crossed === 100) msg = "Full awareness unlocked.";
      }
      setMilestoneMsg(msg);
      
      // Clear message after 2.5 seconds
      const timer = setTimeout(() => setMilestoneMsg(null), 2500);
      return () => clearTimeout(timer);
    }

    prevPercentageRef.current = percentage;
  }, [percentage, language]);

  return (
    <header className="fixed inset-0 z-40 pointer-events-none">
      {/* Top Left: Headline */}
      <div className="absolute top-4 left-4 md:top-8 md:left-8 pointer-events-auto">
        <div className="bg-charcoal text-off-white px-3 py-1 inline-block transform -rotate-1 brutalist-shadow-sm mb-1">
          <h1 className="font-sans font-black uppercase text-lg md:text-xl tracking-tighter">
            LÌ XÌ GAME: SƠN TÙNG & FANDOM ITL
          </h1>
        </div>
        <div className="block">
          <span className="bg-white border border-charcoal px-2 py-0.5 text-xs font-serif italic text-folk-red inline-block transform rotate-1">
            Version: The track feels derivative :))
          </span>
        </div>
      </div>

      {/* Top Right Group: Language + Vertical Bar */}
      <div className="absolute top-4 right-4 md:top-10 md:right-16 flex flex-col items-center gap-6 pointer-events-auto">
        
        {/* Language Toggle */}
        <div className="flex gap-2">
          <button 
            onClick={() => setLanguage('vi')}
            className={`w-8 h-8 font-mono text-xs font-bold border-2 border-charcoal transition-all ${language === 'vi' ? 'bg-folk-red text-off-white' : 'bg-off-white text-charcoal opacity-50 hover:opacity-100 hover:-translate-y-1'}`}
          >
            VI
          </button>
          <button 
            onClick={() => setLanguage('en')}
            className={`w-8 h-8 font-mono text-xs font-bold border-2 border-charcoal transition-all ${language === 'en' ? 'bg-folk-red text-off-white' : 'bg-off-white text-charcoal opacity-50 hover:opacity-100 hover:-translate-y-1'}`}
          >
            EN
          </button>
        </div>

        {/* Vertical Awareness Bar - Thinner & Responsive */}
        <div className="relative w-4 sm:w-5 md:w-6 lg:w-8 h-[45vh] max-h-[450px] min-h-[280px] bg-off-white/90 border border-[#4A5D48] rounded-full overflow-visible backdrop-blur-xl shadow-xl flex flex-col justify-end items-center">
            
            {/* Background Label (Rotated) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden rounded-full z-30">
               <span className="whitespace-nowrap font-mono text-[8px] sm:text-[9px] md:text-[10px] lg:text-[11px] font-bold text-charcoal/70 uppercase tracking-[0.15em] -rotate-90 origin-center drop-shadow-sm select-none">
                 {language === 'vi' ? 'SỰ TỈNH THỨC' : 'AWARENESS'}
               </span>
            </div>

            {/* Mask Container for Fill */}
            <div className="absolute inset-[1px] rounded-full overflow-hidden w-full h-full z-10 bg-off-white/50 shadow-inner">
                {/* Progress Fill (Bottom to Top) */}
                <div 
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-matcha-light via-matcha to-matcha-dark transition-all duration-[600ms] ease-out shadow-[0_-2px_10px_rgba(74,93,72,0.2)]"
                  style={{ height: `${percentage}%` }}
                />
                {/* Inner Glow Overlay */}
                <div className="absolute inset-0 shadow-[inset_0_0_6px_rgba(0,0,0,0.1)] pointer-events-none"></div>
            </div>

            {/* Cloud Marker & Floating Message */}
            <div 
               className="absolute left-1/2 -translate-x-1/2 transition-all duration-[600ms] ease-out z-40 w-full flex justify-center items-center"
               style={{ bottom: `calc(${percentage}% - 10px)` }} 
            >
               {/* Cloud Bubble (Indicator) - Scaled down */}
               <motion.div 
                 className="relative group cursor-help z-20"
                 animate={milestoneMsg ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                 transition={{ duration: 0.4 }}
               >
                  <div className="bg-off-white border border-charcoal rounded-full px-1.5 py-0.5 shadow-sm whitespace-nowrap min-w-[2.2rem] sm:min-w-[2.5rem] text-center relative z-10">
                    <span className="font-mono text-[9px] sm:text-[10px] font-bold text-charcoal block leading-none">{percentage}%</span>
                  </div>
                  {/* Cloud Bumps - Scaled down */}
                  <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-off-white border border-charcoal rounded-full -z-0"></div>
                  <div className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 bg-off-white border border-charcoal rounded-full -z-0"></div>
                  <div className="absolute top-1/2 -left-1.5 w-2 h-2 bg-off-white border border-charcoal rounded-full -translate-y-1/2 -z-0"></div>
               </motion.div>

               {/* Milestone Floating Message */}
               <AnimatePresence>
                 {milestoneMsg && (
                    <motion.div
                      initial={{ opacity: 0, x: 20, y: 0, scale: 0.8 }}
                      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, filter: 'blur(5px)' }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="absolute right-full top-1/2 -translate-y-1/2 mr-4 whitespace-nowrap z-50 pointer-events-none"
                    >
                       <div className="bg-off-white border border-charcoal px-2.5 py-1 rounded-full shadow-[2px_2px_0px_0px_rgba(31,31,31,0.15)]">
                          <span className="font-mono text-[10px] font-bold text-charcoal uppercase tracking-tight">{milestoneMsg}</span>
                       </div>
                    </motion.div>
                 )}
               </AnimatePresence>
            </div>
        </div>
      </div>
    </header>
  );
};
