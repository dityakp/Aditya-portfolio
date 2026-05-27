import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Monitor, Smartphone, ChevronRight } from 'lucide-react';

const MobileWarning = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;

    if (isMobile) {
      setShow(true);
    }
  }, []);

  useEffect(() => {
    if (!show) return;

    // --- 1. Freeze body in place (used by Bootstrap, Material UI, etc.) ---
    const scrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.overflow = 'hidden';

    // --- 2. Kill scroll events BEFORE Lenis sees them ---
    // stopImmediatePropagation ensures no other listener on window fires
    const killEvent = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
    };
    window.addEventListener('wheel', killEvent, { capture: true, passive: false });
    window.addEventListener('touchmove', killEvent, { capture: true, passive: false });
    window.addEventListener('scroll', killEvent, { capture: true, passive: false });

    // --- 3. Stop Lenis (poll in case it initializes after us) ---
    const stopLenis = () => {
      // @ts-ignore
      if (window.lenis) { window.lenis.stop(); return true; }
      return false;
    };
    stopLenis();
    const poll = setInterval(() => { if (stopLenis()) clearInterval(poll); }, 100);
    setTimeout(() => clearInterval(poll), 3000); // safety: stop polling after 3s

    return () => {
      // Restore body
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
      window.scrollTo(0, scrollY);

      // Remove event blockers
      window.removeEventListener('wheel', killEvent, true as any);
      window.removeEventListener('touchmove', killEvent, true as any);
      window.removeEventListener('scroll', killEvent, true as any);

      // Restart Lenis
      // @ts-ignore
      if (window.lenis) window.lenis.start();
      clearInterval(poll);
    };
  }, [show]);

  const handleContinue = () => {
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-3xl p-4"
          style={{ touchAction: 'none', overscrollBehavior: 'none' }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-[#09090b]/90 border border-white/10 rounded-2xl p-6 w-full max-w-[320px] shadow-2xl relative overflow-hidden"
          >
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-1 bg-accent" />
            
            <div className="flex flex-col items-center text-center space-y-5">
              <div className="relative mt-2">
                <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full" />
                <div className="relative bg-[#09090b] border border-accent/20 p-3 rounded-full flex items-center justify-center space-x-2">
                  <Smartphone className="w-6 h-6 text-zinc-400" />
                  <ChevronRight className="w-4 h-4 text-zinc-600" />
                  <Monitor className="w-6 h-6 text-accent" />
                </div>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight uppercase">Desktop Recommended</h2>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                  For the ultimate interactive experience and stunning 3D visuals, we highly recommend visiting on a PC or laptop.
                </p>
              </div>

              <button
                onClick={handleContinue}
                className="w-full relative group overflow-hidden rounded-xl bg-white/5 border border-white/10 p-3 mt-2 transition-all hover:bg-white/10 hover:border-accent/50"
              >
                <div className="absolute inset-0 w-0 bg-accent/10 transition-all duration-300 ease-out group-hover:w-full" />
                <span className="relative text-sm font-medium tracking-wide flex items-center justify-center space-x-2">
                  <span>Continue Anyway</span>
                  <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileWarning;

