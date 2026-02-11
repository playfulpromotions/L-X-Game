
import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './components/Header';
import { ControlBar } from './components/ControlBar';
import { Envelope } from './components/Envelope';
import { OutcomeCard } from './components/OutcomeCard';
import { ENVELOPES } from './constants';
import { Language } from './types';
import confetti from 'canvas-confetti';
import bgFigure from "./assets/images/Game-background.png";


const App: React.FC = () => {
  const [openedIds, setOpenedIds] = useState<number[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [muted, setMuted] = useState(true);
  const [language, setLanguage] = useState<Language>('vi');
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      if (!muted) {
        audioRef.current.play().catch(e => console.log("Audio play prevented:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [muted]);

  const handleEnvelopeClick = (id: number) => {
    if (openedIds.includes(id)) return;

    const openSound = new Audio("/sounds/open.mp3");
    if (!muted) {
      openSound.play().catch(e => console.log(e));
    }

    // Trigger confetti
    const colors = ['#C84639', '#E6BC68', '#F5F2EB'];
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: colors,
      disableForReducedMotion: true,
      shapes: ['square', 'circle'],
      scalar: 1.2,
      zIndex: 60,
    });

    setSelectedId(id);
    setOpenedIds(prev => [...prev, id]);
  };

  const handleRandom = () => {
    // Find all unopened envelopes
    const availableIds = ENVELOPES
      .map(e => e.id)
      .filter(id => !openedIds.includes(id));

    // If there are unopened envelopes, pick one at random
    if (availableIds.length > 0) {
      const randomId = availableIds[Math.floor(Math.random() * availableIds.length)];
      handleEnvelopeClick(randomId);
    }
  };

  const handleCloseCard = () => {
    setSelectedId(null);
  };

  const handleReset = () => {
    setOpenedIds([]);
    setSelectedId(null);
  };

  const handleRageQuit = () => {
    const rageSound = new Audio("/sounds/rage.mp3");
    if (!muted) {
      rageSound.play().catch(e => console.log(e));
    }

    alert("RAGE QUIT INITIATED: The game will now not close, because you can never truly escape.");
    confetti({
        particleCount: 500,
        spread: 360,
        startVelocity: 60,
        colors: ['#000000', '#FF0000'],
    })
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-transparent">
      
      {/* Audio Element */}
      <audio ref={audioRef} src="/sounds/bg-loop.mp3" loop hidden />

      {/* LAYER 1: Base Background (Cinematic Figure) */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Main Background Image */}
        <img 
          src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/414a2959-3b7a-4942-b22c-0fdb42d1abb6/dlgju34-4bff4907-4e43-49f9-82c2-d972fd9484c1.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi80MTRhMjk1OS0zYjdhLTQ5NDItYjIyYy0wZmRiNDJkMWFiYjYvZGxnanUzNC00YmZmNDkwNy00ZTQzLTQ5ZjktODJjMi1kOTcyZmQ5NDg0YzEucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.wI4_cadyUzgA0GGsNuZ9LCtBRAniqIx5SztCKQvb-Bk" 
          alt="" 
          className="absolute inset-0 w-full h-full object-cover object-center blur-[3px] scale-110 opacity-100"
        />
        
        {/* Matcha Tint Overlay (Very subtle) */}
        <div className="absolute inset-0 bg-matcha/10 mix-blend-hard-light z-10" />

        {/* Cinematic Depth: Radial Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(234,230,222,0.8)_120%)] z-20" />

        {/* Vertical Fade (Top brighter, Bottom darker) */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/10 z-20" />
      </div>

      {/* LAYER 2: Glassmorphism Surface (Main UI Plane) */}
      <div className="absolute inset-2 md:inset-6 z-0 rounded-[2rem] md:rounded-[3rem] border border-white/20 shadow-2xl pointer-events-none overflow-hidden">
         {/* Frosted Glass Effect */}
         <div className="absolute inset-0 bg-off-white/5 backdrop-blur-md"></div>
         
         {/* Noise Texture */}
         <div className="absolute inset-0 bg-noise opacity-50 mix-blend-overlay"></div>
         
         {/* Subtle Grid Lines on Glass */}
         <div 
           className="absolute inset-0 opacity-[0.05] mix-blend-multiply" 
           style={{ 
             backgroundImage: 'linear-gradient(#1F1F1F 1px, transparent 1px), linear-gradient(90deg, #1F1F1F 1px, transparent 1px)', 
             backgroundSize: '60px 60px' 
           }} 
         />
         
         {/* Inner White Glow for "Matte" feel */}
         <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(255,255,255,0.3)]"></div>
      </div>

      <Header 
        openedCount={openedIds.length} 
        total={ENVELOPES.length} 
        language={language}
        setLanguage={setLanguage}
      />

      <main className="relative z-10 w-full h-full flex items-center justify-center p-4">
        
        {/* Envelopes Grid Layout - Adjusted margins/sizing for visual balance with new sidebar */}
        <div className="relative w-full h-full max-w-[1000px] grid grid-cols-4 grid-rows-4 gap-2 md:gap-6 lg:gap-8 py-12 md:py-16">
            
            {ENVELOPES.map((env, index) => {
              return (
                 <div key={env.id} className="w-full h-full p-1 md:p-2 flex items-center justify-center pointer-events-auto">
                    {/* The opacity-0 logic hides the card ONLY if it is currently selected (showing the modal). 
                        Otherwise, it shows. If openedIds includes it, the Envelope component handles the 'spent' styling. */}
                    <div className={`w-full max-w-[5rem] md:max-w-[7rem] aspect-[3/4] transition-opacity duration-300 ${selectedId === env.id ? 'opacity-0' : 'opacity-100'}`}>
                      <Envelope 
                        data={env} 
                        onClick={handleEnvelopeClick}
                        disabled={!!selectedId} // Interaction disabled if modal is open
                        isOpened={openedIds.includes(env.id)} // Visual state
                      />
                    </div>
                 </div>
              );
            })}
        </div>

      </main>

      {/* Center Overlay Area - Moved outside main for independent positioning */}
      <AnimatePresence>
        {selectedId && (
          <>
             {/* Dim Background */}
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="fixed inset-0 z-40 bg-off-white/60 backdrop-blur-md pointer-events-auto"
               onClick={handleCloseCard}
             />
             
             {/* Card Component (Handles its own positioning) */}
             <OutcomeCard 
                onClose={handleCloseCard} 
                cardId={selectedId}
                language={language}
             />
          </>
        )}
      </AnimatePresence>

      <ControlBar 
        muted={muted} 
        onToggleMute={() => setMuted(!muted)} 
        onReset={handleReset} 
        onRandom={handleRandom}
        onRageQuit={handleRageQuit} 
      />
    </div>
  );
};

export default App;
