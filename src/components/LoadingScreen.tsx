import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import VaporizeTextCycle, { Tag } from './ui/vaporize-text';

interface LoadingScreenProps {
  onComplete: () => void;
  key?: string;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('ESTABLISHING_CONNECTION...');
  const [showVaporize, setShowVaporize] = useState(false);

  useEffect(() => {
    // Use rAF + performance.now() so progress speed is time-based,
    // not tick-based — works identically at 60hz, 90hz, 120hz, 144hz.
    let rafId: number;
    let startTime: number | null = null;
    const TOTAL_DURATION = 2000; // ms to reach 100%
    let completed = false;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;

      // Logarithmic curve: fast start, slow finish — same feel as before
      const linear = Math.min(elapsed / TOTAL_DURATION, 1);
      const eased = 1 - Math.pow(1 - linear, 2.5); // ease-out power curve
      const next = Math.min(Math.round(eased * 100), 100);

      setProgress(next);

      if (next >= 100 && !completed) {
        completed = true;
        setShowVaporize(true);
        setTimeout(onComplete, 2500);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const textTimeout1 = setTimeout(() => setText('VERIFYING_CREDENTIALS...'), 600);
    const textTimeout2 = setTimeout(() => setText('INITIALIZING_WORKSPACE...'), 1400);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(textTimeout1);
      clearTimeout(textTimeout2);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center"
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(204,255,0,0.03)_0%,transparent_50%)] pointer-events-none"></div>

      <div className="w-full max-w-md px-8 relative z-10 flex flex-col items-center">
        
        {/* Logo — same position & size, vaporizes in place when done */}
        <div className="mb-12 relative" style={{ width: '120px', height: '40px' }}>
          {/* Original static logo — hidden once vaporize starts */}
          {!showVaporize && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl md:text-3xl font-sans font-bold tracking-tighter flex items-baseline justify-center w-full"
            >
              AKP<span className="text-accent animate-pulse">.</span>
            </motion.div>
          )}

          {/* Vaporize overlay — same spot, same text */}
          {showVaporize && (
            <div className="absolute inset-0">
              <VaporizeTextCycle
                texts={["AKP."]}
                font={{
                  fontFamily: "'Geist Variable', sans-serif",
                  fontSize: "30px",
                  fontWeight: 700,
                }}
                color="rgb(255, 255, 255)"
                spread={5}
                density={5}
                animation={{
                  vaporizeDuration: 1.8,
                  fadeInDuration: 10,
                  waitDuration: 10,
                }}
                direction="left-to-right"
                alignment="center"
                tag={Tag.H1}
              />
            </div>
          )}
        </div>

        {/* Progress Bar Container */}
        <div className="w-full relative">
          
          {/* Top text info */}
          <div className="flex justify-between items-end mb-3 font-mono text-[10px] md:text-xs tracking-[0.2em] text-muted uppercase">
            <span className="opacity-70">{showVaporize ? 'ACCESS_GRANTED' : text}</span>
            <span className="text-accent font-bold tracking-widest">{Math.floor(progress)}%</span>
          </div>

          {/* The Bar */}
          <div className="h-[1px] w-full bg-surface/50 relative overflow-hidden">
            {/* Glowing active bar */}
            <motion.div 
              className="absolute top-0 left-0 h-full bg-accent shadow-[0_0_10px_rgba(204,255,0,0.8)]"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeOut", duration: 0.2 }}
            />
          </div>

          {/* Bottom decorative marks */}
          <div className="flex justify-between mt-3 font-mono text-[8px] tracking-[0.3em] text-surface-hover">
            <span>SYS.01</span>
            <span>SEC.OK</span>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
