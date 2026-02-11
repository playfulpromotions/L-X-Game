
import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CARDS_DB } from '../constants';
import { X, ExternalLink, Share2, Check, Play, ChevronDown } from 'lucide-react';
import { Language } from '../types';

interface OutcomeCardProps {
  onClose: () => void;
  cardId: number;
  language: Language;
}

export const OutcomeCard: React.FC<OutcomeCardProps> = ({ onClose, cardId, language }) => {
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showScrollIndicator, setShowScrollIndicator] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Retrieve card data based on ID (safe lookup)
  const cardData = CARDS_DB.find(c => c.id === cardId) || CARDS_DB[0];
  const content = cardData[language];
  const video = cardData.youtube;

  // Use the unique image from the card data
  const displayImage = cardData.image;
  const displayBadge = 'SKU Kickoff Series – Special Edition';
  const displayLabel = 'GOAT troll';

  // Check scrollability on mount and resize
  useEffect(() => {
    const checkScroll = () => {
      if (scrollRef.current) {
        const { scrollHeight, clientHeight, scrollTop } = scrollRef.current;
        // Show indicator if content overflows and we are near the top
        setShowScrollIndicator(scrollHeight > clientHeight && scrollTop < 40);
      }
    };

    const timeoutId = setTimeout(checkScroll, 100); // Small delay for layout calculation
    window.addEventListener('resize', checkScroll);
    
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', checkScroll);
    };
  }, [cardId, language, isPlaying]); // Re-check when content changes

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop } = scrollRef.current;
      if (scrollTop > 40 && showScrollIndicator) {
        setShowScrollIndicator(false);
      } else if (scrollTop <= 40 && !showScrollIndicator) {
         // Re-show if back at top and still scrollable
         const { scrollHeight, clientHeight } = scrollRef.current;
         if (scrollHeight > clientHeight) setShowScrollIndicator(true);
      }
    }
  };

  const handleShare = async () => {
    const url = `https://www.youtube.com/watch?v=${video.video_id}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: content.benediction_text,
          text: content.context_quote,
          url: url
        });
      } catch (err) {
        // Share failed or cancelled
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        // Clipboard failed
      }
    }
  };

  return (
    <motion.div
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] md:w-[850px] max-w-[95vw] bg-off-white brutalist-border brutalist-shadow md:aspect-[1.6/1] flex flex-col md:flex-row overflow-hidden max-h-[90vh]"
      initial={{ scale: 0.8, opacity: 0, rotate: -2, x: "-50%", y: "-50%" }}
      animate={{ scale: 1, opacity: 1, rotate: 0, x: "-50%", y: "-50%" }}
      exit={{ scale: 0.8, opacity: 0, x: "-50%", y: "-50%" }}
      transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
    >
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(31,31,31,0.05);
          border-left: 1px solid rgba(31,31,31,0.1);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1F1F1F;
          border: 2px solid #F5F2EB;
          border-right: 0;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #C84639;
        }
      `}</style>

      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-2 right-2 md:top-4 md:right-4 z-50 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-off-white border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-off-white transition-colors brutalist-shadow-sm active:translate-y-0.5 active:shadow-none"
        aria-label="Close"
      >
        <X size={20} strokeWidth={2.5} />
      </button>

      {/* Left Column: Image */}
      <div className="hidden md:flex w-full md:w-5/12 bg-matcha-light border-b-2 md:border-b-0 md:border-r-2 border-charcoal p-4 flex-col relative justify-center items-center">
        <div className="absolute top-4 left-4 flex justify-between items-center font-mono text-xs text-charcoal/70 z-20">
          <span>CARD #{cardId.toString().padStart(2, '0')}</span>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-6 right-6 w-16 h-16 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#1F1F1F 2px, transparent 2px)', backgroundSize: '6px 6px' }} />
        <div className="absolute bottom-6 left-6 w-24 h-24 opacity-5 pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(45deg, #1F1F1F 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
        <div className="absolute inset-6 border border-charcoal/20 pointer-events-none"></div>

        {/* Image Container: Stamp Poster Style */}
        <div className="relative w-full h-[80%] bg-off-white border-4 border-charcoal p-3 -rotate-1 shadow-[5px_5px_0px_0px_rgba(31,31,31,1)] flex-shrink-0">
           {/* Inner Frame */}
           <div className="w-full h-full overflow-hidden bg-off-white relative group border-2 border-charcoal">
             {/* Image - Full Color, No Filters */}
             <img src={displayImage} alt="Outcome" className="w-full h-full object-cover" />
             
             {/* Subtle Noise Overlay for Texture */}
             <div className="absolute inset-0 bg-noise opacity-[0.15] mix-blend-multiply pointer-events-none z-10" />

             {/* Text Overlay inside image */}
             <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-charcoal/95 via-charcoal/70 to-transparent p-5 pt-16 flex flex-col gap-1.5 z-20">
                <div className="font-mono text-[9px] uppercase tracking-widest text-off-white/80">
                    {language === 'vi' ? 'Nhận được (Giá trị):' : 'Received (Value):'}
                </div>
                <div className="font-sans font-black text-2xl md:text-3xl text-[#F5F2EB] leading-[0.9] tracking-tighter uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">
                    {content.value}
                </div>
                
                <div className="w-8 h-1 bg-folk-red my-1"></div>

                <div className="font-mono text-[9px] uppercase tracking-widest text-off-white/80">
                    {language === 'vi' ? 'Đơn vị (Tính bằng):' : 'Measured in (Unit):'}
                </div>
                <div className="font-sans font-bold text-sm text-[#F5F2EB] leading-tight drop-shadow-[1px_1px_0px_rgba(0,0,0,0.8)]">
                    {content.unit}
                </div>
             </div>
           </div>
           
           {/* Badge */}
           <div className="absolute top-2 right-2 w-20 h-20 rounded-full bg-off-white border border-folk-red flex items-center justify-center rotate-12 shadow-sm z-30 p-1">
              <span className="text-[9px] font-bold text-folk-red text-center leading-tight uppercase transform -rotate-12">
                {displayBadge}
              </span>
           </div>

           {/* Label */}
           <div className="absolute -bottom-3 -left-2 bg-folk-red text-off-white text-xs font-bold px-2 py-1 border border-charcoal rotate-[-2deg] z-30 shadow-sm">
             {displayLabel}
           </div>
        </div>
      </div>

      {/* Right Column: Text & Context */}
      <div className="w-full md:w-7/12 flex flex-col relative bg-off-white h-full overflow-hidden">
        
        {/* Fixed Header */}
        <div className="flex-shrink-0 px-6 pt-8 pb-2 md:px-8 md:pt-8 bg-off-white z-10">
            <h2 className="font-sans font-black text-2xl md:text-3xl uppercase leading-none text-charcoal">
              {content.benediction_title}
            </h2>
        </div>

        {/* Scrollable Container containing Text + Media */}
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-grow overflow-y-auto custom-scrollbar relative"
        >
           <div className="px-6 md:px-8 py-2 space-y-5 pb-8">
               {/* Benediction */}
                <div>
                  <p className="font-serif italic text-2xl md:text-3xl text-folk-red leading-tight">
                    "{content.benediction_text}"
                  </p>
                  <div className="w-16 h-1 bg-matcha mt-3"></div>
                </div>

                {/* Context Quote */}
                <div>
                  <div className="text-xs font-mono font-bold text-charcoal/60 uppercase mb-1">{content.context_title}</div>
                  <div className="border-l-4 border-charcoal pl-4 py-1">
                    <p className="font-serif text-charcoal/80 italic text-sm leading-relaxed">
                      {content.context_quote.split('Vietnamnet').map((part, index, array) => (
                        <React.Fragment key={index}>
                          {part}
                          {index < array.length - 1 && (
                            <a 
                              href="https://vietnamnet.vn/cai-sai-cua-ca-si-son-tung-m-tp-2473453.html" 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="underline text-folk-red hover:text-folk-red-dark transition"
                            >
                              Vietnamnet
                            </a>
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                </div>

                {/* Media Section (Now integrated into scrollable flow) */}
                <div className="pt-4 border-t border-charcoal/10">
                    <div className="w-full border-2 border-charcoal bg-black relative group block">
                      <div className="relative w-full aspect-video bg-charcoal overflow-hidden">
                          {isPlaying ? (
                             <iframe 
                                src={`https://www.youtube.com/embed/${video.video_id}?autoplay=1&mute=0&controls=1&modestbranding=1&rel=0`} 
                                title={video.title}
                                className="absolute inset-0 w-full h-full z-10"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              />
                          ) : (
                              <button 
                                onClick={() => setIsPlaying(true)}
                                className="w-full h-full relative cursor-pointer group-hover:opacity-90 transition-opacity block focus:outline-none"
                                aria-label="Play Video"
                              >
                                  {/* Thumbnail */}
                                  <img 
                                    src={`https://img.youtube.com/vi/${video.video_id}/maxresdefault.jpg`}
                                    alt={video.title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${video.video_id}/hqdefault.jpg`;
                                    }}
                                  />
                                  
                                  {/* Overlay: Play Button */}
                                  <div className="absolute inset-0 flex items-center justify-center">
                                      <div className="w-12 h-12 md:w-16 md:h-16 bg-folk-red/90 rounded-full flex items-center justify-center border-2 border-off-white shadow-lg group-hover:scale-110 transition-transform">
                                          <Play size={24} className="text-off-white fill-off-white ml-1" />
                                      </div>
                                  </div>

                                  {/* Decorative Overlay Frame */}
                                  <div className="absolute inset-0 border-4 border-transparent pointer-events-none group-hover:border-white/10 transition-colors z-20"></div>
                              </button>
                          )}
                      </div>
                      
                      {/* Media Control Bar */}
                      <div className="bg-white border-t-2 border-charcoal p-3 flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
                          <div className="flex flex-col overflow-hidden min-w-0">
                            <span className="font-bold text-xs uppercase truncate pr-2 text-charcoal">{video.title}</span>
                            <span className="text-[10px] text-charcoal/60 font-mono">Watch on YouTube</span>
                          </div>
                          
                          <div className="flex gap-2 w-full sm:w-auto shrink-0">
                            {/* Open Tab Button */}
                            <a 
                              href={`https://www.youtube.com/watch?v=${video.video_id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-1.5 bg-folk-red border-2 border-charcoal text-off-white text-[10px] font-bold uppercase hover:bg-folk-red-dark transition-colors brutalist-shadow-sm active:translate-y-[1px] active:shadow-none"
                            >
                                <span>Open Tab</span>
                                <ExternalLink size={12} strokeWidth={2.5} />
                            </a>
                            
                            {/* Share Button */}
                            <button 
                              onClick={handleShare}
                              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-1.5 bg-off-white border border-charcoal text-charcoal text-[10px] font-bold uppercase hover:bg-matcha transition-colors brutalist-shadow-sm active:translate-y-[1px] active:shadow-none"
                            >
                                <span>{copied ? 'Copied' : 'Share'}</span>
                                {copied ? <Check size={12} strokeWidth={2.5} /> : <Share2 size={12} strokeWidth={2.5} />}
                            </button>
                          </div>
                      </div>
                    </div>
                    
                    <div className="font-mono text-[10px] text-folk-red mt-2">
                      * The track feels derivative.
                    </div>
                </div>
           </div>
        </div>

        {/* Scroll Affordance Indicator */}
        <AnimatePresence>
          {showScrollIndicator && (
             <motion.div 
               className="absolute bottom-6 right-5 pointer-events-none z-20"
               initial={{ opacity: 0, y: -10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: 10 }}
               transition={{ duration: 0.3 }}
             >
                <div className="flex flex-col items-center gap-1">
                   <div className="bg-folk-red text-off-white w-8 h-8 rounded-full border-2 border-charcoal shadow-md flex items-center justify-center animate-bounce">
                      <ChevronDown size={20} strokeWidth={3} />
                   </div>
                </div>
             </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
