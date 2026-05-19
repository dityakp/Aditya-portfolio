import React, { useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Github, Linkedin } from 'lucide-react';

export default function Footer() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["scalable", "secure", "automated", "resilient", "blazing fast"],
    []
  );
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  const { scrollYProgress } = useScroll();
  const yFooterText = useTransform(scrollYProgress, [0.8, 1], [200, 0]);

  return (
    <footer className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-accent/90 backdrop-blur-md text-bg relative overflow-hidden z-20" style={{ transform: 'translateZ(0)' }}>
      <div className="relative z-10">
        <div className="text-3xl md:text-6xl font-sans mb-6 md:mb-12 flex flex-col">
          <span>READY TO BUILD SOMETHING</span>
          <span className="relative overflow-hidden h-[1.2em] w-full mt-2">
            {titles.map((title, index) => (
              <motion.span
                key={index}
                className="absolute uppercase"
                initial={{ opacity: 0, y: "-100%" }}
                transition={{ type: "spring", stiffness: 50 }}
                animate={
                  titleNumber === index
                    ? { y: 0, opacity: 1 }
                    : { y: titleNumber > index ? "-150%" : "150%", opacity: 0 }
                }
              >
                {title}?
              </motion.span>
            ))}
          </span>
        </div>
        {!isContactPage && (
          <Link to="/contact" className="block text-[12vw] md:text-[8vw] leading-none font-sans hover:text-surface transition-colors mb-12 md:mb-16">
            INITIATE
          </Link>
        )}

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8 font-mono text-xs md:text-sm font-bold">
          <div className="flex flex-wrap gap-4 md:gap-6">
            <a href="https://github.com/dityakp" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline">
              <Github size={16} className="md:w-[18px] md:h-[18px]" /> GITHUB
            </a>
            <a href="https://www.linkedin.com/in/dityakp/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline">
              <Linkedin size={16} className="md:w-[18px] md:h-[18px]" /> LINKEDIN
            </a>
          </div>
          <div className="text-left md:text-right">
            <p>© 2026 ADITYA KUMAR PRASAD</p>
            <p>DEVSEC_OPS ENGINEER</p>
          </div>
        </div>
      </div>

      {/* Massive background text with Parallax */}
      <motion.div style={{ y: yFooterText }} className="absolute -bottom-10 md:-bottom-20 -right-4 md:-right-10 text-[40vw] md:text-[30vw] font-sans text-bg opacity-30 pointer-events-none leading-none">
        AKP
      </motion.div>
    </footer>
  );
}
