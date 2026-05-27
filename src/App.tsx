import React, { useState, useEffect, useCallback, memo } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Layout from './components/Layout';
import Home from './pages/Home';
import ExperienceDetails from './pages/ExperienceDetails';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Certifications from './pages/Certifications';
import LoadingScreen from './components/LoadingScreen';
import { SplineScene } from './components/ui/spline-scene';
import MobileWarning from './components/MobileWarning';

const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = memo(() => {
  const location = useLocation();
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    setIsNavigating(true);
    const timer = setTimeout(() => setIsNavigating(false), 500);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            className="fixed top-0 left-0 h-[2px] bg-accent z-[100]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "circOut" }}
          />
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        {/* @ts-ignore */}
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/experience/:id" element={<PageTransition><ExperienceDetails /></PageTransition>} />
          <Route path="/certifications" element={<PageTransition><Certifications /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
          <Route path="/admin" element={<PageTransition><Admin /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </>
  );
});

/**
 * RobotWidget — isolated into its own memo'd component so that the
 * click-triggered shake state never causes Layout or AnimatedRoutes to re-render.
 */
const RobotWidget = memo(() => {
  const [shaking, setShaking] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768);
    
    let timeoutId: ReturnType<typeof setTimeout>;
    const handleClick = () => {
      setShaking(true);
      timeoutId = setTimeout(() => setShaking(false), 400);
    };
    window.addEventListener('click', handleClick, { passive: true });
    return () => {
      window.removeEventListener('click', handleClick);
      clearTimeout(timeoutId);
    };
  }, []);

  if (isMobile) return null;

  return (
    <motion.div
      initial={false}
      className="fixed -bottom-2 right-0 w-[200px] h-[200px] md:w-[240px] md:h-[240px] z-[50] pointer-events-none"
      animate={shaking ? {
        x: [0, -5, 5, -4, 4, -3, 3, -2, 2, 0],
        y: [0,  2, -2,  2, -2,  1, -1,  1, -1, 0],
      } : { x: 0, y: 0 }}
      transition={shaking ? {
        duration: 0.4,
        ease: 'easeInOut',
        times: [0, 0.1, 0.2, 0.3, 0.4, 0.55, 0.65, 0.78, 0.88, 1],
      } : { duration: 0 }}
    >
      <div className="w-full h-full pointer-events-auto">
        <SplineScene
          scene="/nexbot_by_aximoris.spline"
          className="w-full h-full"
        />
      </div>
    </motion.div>
  );
});

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <BrowserRouter>
      {!isLoading && <MobileWarning />}
      <AnimatePresence>
        {isLoading && <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Robot is its own isolated subtree — clicks don't bubble up to re-render App */}
      <RobotWidget />

      <Layout>
        <AnimatedRoutes />
      </Layout>
    </BrowserRouter>
  );
};

export default App;
