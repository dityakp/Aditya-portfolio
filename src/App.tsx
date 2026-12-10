import React, { useState, useEffect, useCallback, memo, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Layout from './components/Layout';
import Home from './pages/Home';
import LoadingScreen from './components/LoadingScreen';
import { SplineScene } from './components/ui/spline-scene';
import MobileWarning from './components/MobileWarning';

// Lazy-load non-critical routes — keeps initial bundle lean
const ExperienceDetails = lazy(() => import('./pages/ExperienceDetails'));
const Contact = lazy(() => import('./pages/Contact'));
const Admin = lazy(() => import('./pages/Admin'));
const Certifications = lazy(() => import('./pages/Certifications'));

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
          <Route path="/experience/:id" element={<Suspense fallback={null}><PageTransition><ExperienceDetails /></PageTransition></Suspense>} />
          <Route path="/certifications" element={<Suspense fallback={null}><PageTransition><Certifications /></PageTransition></Suspense>} />
          <Route path="/contact" element={<Suspense fallback={null}><PageTransition><Contact /></PageTransition></Suspense>} />
          <Route path="/admin" element={<Suspense fallback={null}><PageTransition><Admin /></PageTransition></Suspense>} />
        </Routes>
      </AnimatePresence>
    </>
  );
});

/**
 * RobotWidget — isolated subtree so click-shake state never re-renders Layout.
 * Spline is deferred 3 s after mount so its WebGL init doesn't compete with
 * the page's first paint, Lenis start-up, and fluid canvas initialisation.
 */
const RobotWidget = memo(() => {
  const [shaking, setShaking] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [splineReady, setSplineReady] = useState(false);

  useEffect(() => {
    setIsMobile(
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
      window.innerWidth <= 768
    );

    // Give the page 3 s to fully paint before loading the Spline WebGL scene.
    const deferTimer = setTimeout(() => setSplineReady(true), 3000);

    let timeoutId: ReturnType<typeof setTimeout>;
    const handleClick = () => {
      setShaking(true);
      timeoutId = setTimeout(() => setShaking(false), 400);
    };
    window.addEventListener('click', handleClick, { passive: true });

    return () => {
      window.removeEventListener('click', handleClick);
      clearTimeout(timeoutId);
      clearTimeout(deferTimer);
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
        {splineReady && (
          <SplineScene
            scene="/nexbot_by_aximoris.spline"
            className="w-full h-full"
          />
        )}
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

      <RobotWidget />

      <Layout>
        <AnimatedRoutes />
      </Layout>
    </BrowserRouter>
  );
};

export default App;
