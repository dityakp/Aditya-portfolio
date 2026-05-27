import React, { useEffect, useState, useRef, useLayoutEffect, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Github, Linkedin, Terminal, Database, Cloud, Star, GitFork, ExternalLink, Download, Award, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { experiencesData } from '../data/experiences';
// @ts-ignore
import avatarImg from '../assets/avatar.png';
import { LampContainer } from '../components/ui/lamp';
import RadialOrbitalTimeline from '../components/ui/radial-orbital-timeline';
import { ContainerScroll } from '../components/ui/container-scroll-animation';
import { GeometricBackground } from '../components/ui/hero-geometric';
import { GooeyText } from '../components/ui/gooey-text';
import Footer from '../components/Footer';

interface ScrollParallaxProps {
  children: React.ReactNode;
  offset?: number;
  direction?: 'y' | 'x';
  speed?: number;
  className?: string;
}

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'left' | 'right';
  className?: string;
}

interface ScrollScaleProps {
  children: React.ReactNode;
  className?: string;
}

const ScrollParallax: React.FC<ScrollParallaxProps> = ({ children, offset = 50, direction = 'y', speed = 1, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const transform = useTransform(scrollYProgress, [0, 1], [offset * speed, -offset * speed]);
  return (
    <motion.div ref={ref} style={{ [direction]: transform }} className={className}>
      {children}
    </motion.div>
  );
};

const ScrollReveal: React.FC<ScrollRevealProps> = ({ children, direction = 'up', className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "center center"] });
  const y = direction === 'up' ? useTransform(scrollYProgress, [0, 1], [100, 0]) : 0;
  const x = direction === 'left' ? useTransform(scrollYProgress, [0, 1], [-100, 0]) : direction === 'right' ? useTransform(scrollYProgress, [0, 1], [100, 0]) : 0;
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <motion.div ref={ref} style={{ x, y, opacity }} className={className}>
      {children}
    </motion.div>
  );
};

const ScrollScale: React.FC<ScrollScaleProps> = ({ children, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
  return (
    <motion.div ref={ref} style={{ scale, opacity }} className={className}>
      {children}
    </motion.div>
  );
};

const heroSkills = ["DevSecOps", "Cloud Native", "AI/ML Integrator", "Infrastructure", "Vibe Coder"];

export default function Home() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["scalable", "secure", "automated", "resilient", "blazing fast"],
    []
  );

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
  // Restore scroll position when returning to Home
  useLayoutEffect(() => {
    const savedPos = sessionStorage.getItem('homeScrollY');
    if (savedPos) {
      // Use setTimeout to allow layout to settle before scrolling
      setTimeout(() => {
        window.scrollTo(0, parseInt(savedPos, 10));
      }, 50);
    }
    // Intentionally removed the unmount listener here because the exit 
    // animation delays unmounting until after scroll has jumped to 0
  }, []);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  // Direct transforms without useSpring — eliminates per-frame spring solver overhead
  // Parallax transforms for Hero
  const yHeroText = useTransform(scrollYProgress, [0, 1], [0, 600]);
  const yAvatar = useTransform(scrollYProgress, [0, 1], [0, 1000]);
  const rotateAvatar = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Parallax transforms for other sections
  const yAboutBg = useTransform(scrollYProgress, [0, 0.5], [0, 200]);
  const yGithubBg = useTransform(scrollYProgress, [0.2, 0.7], [0, 300]);
  const yProjectsBg = useTransform(scrollYProgress, [0.3, 0.8], [0, 250]);
  const yExpBg = useTransform(scrollYProgress, [0.4, 0.9], [0, 200]);
  const ySkillsBg = useTransform(scrollYProgress, [0.6, 1], [0, 200]);
  const yCertBg = useTransform(scrollYProgress, [0.7, 1], [0, 200]);

  return (
    <div ref={containerRef} className="relative">
      {/* Hero Section */}
      <section className="relative h-[100svh] flex flex-col justify-center px-4 sm:px-6 md:px-12 pt-20 overflow-hidden">
        <motion.div style={{ y: yHeroText, opacity: opacityHero }} className="z-20 relative">
          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[15vw] md:text-[12vw] leading-[0.8] font-sans m-0 p-0"
          >
            ADITYA
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[15vw] md:text-[12vw] leading-[0.8] font-sans m-0 p-0 text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.4)]"
          >
            KUMAR
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[15vw] md:text-[12vw] leading-[0.8] font-sans m-0 p-0 text-accent"
          >
            PRASAD
          </motion.h1>

          {/* Dynamic Gooey Subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-6 md:mt-8 ml-2 h-16 relative w-full max-w-lg"
          >
            <GooeyText
              texts={heroSkills}
              textClassName="text-2xl sm:text-3xl md:text-5xl font-mono text-muted tracking-tight text-left"
              className="w-full h-full justify-start text-left"
            />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: yAvatar }}
          className="absolute top-20 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:top-1/4 sm:right-4 md:right-32 z-30 flex flex-col items-center gap-4 md:gap-6"
        >
          {/* Avatar Parallax */}
          <motion.div
            style={{ rotate: rotateAvatar }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-32 h-32 sm:w-40 sm:h-40 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-accent/50 shadow-[0_0_50px_rgba(204,255,0,0.15)]"
          >
            <img src={avatarImg} alt="Aditya Kumar Prasad" className="w-full h-full object-cover" />
          </motion.div>

          <motion.a
            href="/Resume.pdf"
            download="Aditya_Kumar_Prasad_Resume.pdf"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="hidden sm:inline-flex items-center gap-2 font-mono text-xs md:text-sm uppercase tracking-widest text-bg bg-accent px-4 py-2 md:px-6 md:py-3 hover:bg-white transition-colors cursor-pointer pointer-events-auto"
            style={{ position: 'relative', zIndex: 9999 }}
          >
            <Download size={16} /> Download Resume
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="absolute bottom-24 md:bottom-12 right-4 md:right-12 max-w-[280px] md:max-w-sm text-right font-mono text-xs md:text-base text-muted z-20 flex flex-col items-end"
        >
          <p className="mb-2 text-fg">DEVSEC<span className="text-accent">OPS</span> & CLOUD ENGINEER</p>
          <div className="flex flex-col items-end text-right w-full">
            <span className="text-muted">Building cloud systems that are</span>
            <span className="relative flex justify-end w-full overflow-hidden h-[1.5em] text-accent font-bold mt-1">
              {titles.map((title, index) => (
                <motion.span
                  key={index}
                  className="absolute"
                  initial={{ opacity: 0, y: "-100%" }}
                  transition={{ type: "spring", stiffness: 50 }}
                  animate={
                    titleNumber === index
                      ? { y: 0, opacity: 1 }
                      : { y: titleNumber > index ? "-150%" : "150%", opacity: 0 }
                  }
                >
                  {title}
                </motion.span>
              ))}
            </span>
          </div>
        </motion.div>

        {/* Mobile-only Download Resume Button */}
        <motion.a
          href="/Resume.pdf"
          download="Aditya_Kumar_Prasad_Resume.pdf"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="sm:hidden absolute bottom-6 left-4 right-4 inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-bg bg-accent px-4 py-3 hover:bg-white transition-colors cursor-pointer pointer-events-auto z-30"
        >
          <Download size={14} /> Download Resume
        </motion.a>

        {/* Decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-32 h-32 md:w-64 md:h-64 border border-surface rounded-full opacity-20 animate-spin-slow pointer-events-none" style={{ animationDuration: '20s' }}></div>
      </section>

      {/* Marquee */}
      {/* Marquee */}
      <div className="w-full bg-accent text-bg py-3 md:py-4 overflow-hidden border-y border-bg relative z-20 flex">
        <motion.div
          animate={{ x: [0, "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
          className="font-sans text-xl md:text-2xl uppercase flex gap-4 md:gap-8 whitespace-nowrap w-max"
        >
          {/* First set */}
          <span>AWS</span><span>•</span>
          <span>CURSOR</span><span>•</span>
          <span>TERRAFORM</span><span>•</span>
          <span>CODEX</span><span>•</span>
          <span>DOCKER</span><span>•</span>
          <span>JULES</span><span>•</span>
          <span>KUBERNETES</span><span>•</span>
          <span>LM STUDIO</span><span>•</span>
          <span>CI/CD</span><span>•</span>
          <span>KIRO</span><span>•</span>
          <span>LINUX</span><span>•</span>
          <span>KIMI</span><span>•</span>
          <span>PYTHON</span><span>•</span>
          <span>GLM</span><span>•</span>
          <span>OLLAMA</span><span>•</span>
          <span>GEMINI CLI</span><span>•</span>
          <span>OPENCLAW</span><span>•</span>
          <span>COMET</span><span>•</span>

          {/* Second identical set for seamless looping */}
          <span>AWS</span><span>•</span>
          <span>CURSOR</span><span>•</span>
          <span>TERRAFORM</span><span>•</span>
          <span>CODEX</span><span>•</span>
          <span>DOCKER</span><span>•</span>
          <span>JULES</span><span>•</span>
          <span>KUBERNETES</span><span>•</span>
          <span>LM STUDIO</span><span>•</span>
          <span>CI/CD</span><span>•</span>
          <span>KIRO</span><span>•</span>
          <span>LINUX</span><span>•</span>
          <span>KIMI</span><span>•</span>
          <span>PYTHON</span><span>•</span>
          <span>GLM</span><span>•</span>
          <span>OLLAMA</span><span>•</span>
          <span>GEMINI CLI</span><span>•</span>
          <span>OPENCLAW</span><span>•</span>
          <span>COMET</span><span>•</span>
        </motion.div>
      </div>

      {/* About & Stats */}
      <section id="about" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 border-b border-surface relative z-20 bg-bg/70 backdrop-blur-sm overflow-hidden" style={{ transform: 'translateZ(0)' }}>
        <motion.div style={{ y: yAboutBg }} className="absolute top-0 right-0 text-[15vw] font-sans text-surface opacity-30 pointer-events-none select-none">
          ABOUT
        </motion.div>
        <ScrollReveal direction="up" className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
          <div className="lg:col-span-4">
            <h2 className="text-4xl md:text-6xl font-sans mb-6">SYS_INFO</h2>
            <div className="font-mono text-sm text-muted space-y-4 relative z-10">
              <p><span className="text-accent">LOCATION:</span> Bhubaneswar, India</p>
              <p><span className="text-accent">EDUCATION:</span> BCA @ Gandhi National College (2023-2026)</p>
              <p><span className="text-accent">STATUS:</span> Available for opportunities</p>
            </div>
            
            {/* Team Collaboration Nodes Decoration */}
            <div className="hidden md:flex flex-col justify-center space-y-4 py-8 opacity-60 scale-75 origin-left">
                <div className="relative flex w-[calc(50%+0.875rem)] items-center justify-end gap-2 hover:translate-x-2 transition-transform">
                    <span className="block h-fit rounded border border-surface px-2 py-1 text-xs shadow-sm bg-bg text-muted font-mono">Backend</span>
                    <div className="ring-bg size-7 ring-4 rounded-full overflow-hidden border border-accent/50 bg-surface flex items-center justify-center">
                        <Terminal className="size-3 text-accent" />
                    </div>
                </div>
                <div className="relative ml-[calc(50%-1rem)] flex items-center gap-2 hover:-translate-x-2 transition-transform">
                    <div className="ring-bg size-8 ring-4 rounded-full overflow-hidden border border-accent/50 bg-surface flex items-center justify-center">
                        <Database className="size-4 text-accent" />
                    </div>
                    <span className="block h-fit rounded border border-surface px-2 py-1 text-xs shadow-sm bg-bg text-muted font-mono">Data</span>
                </div>
                <div className="relative flex w-[calc(50%+0.875rem)] items-center justify-end gap-2 hover:translate-x-2 transition-transform">
                    <span className="block h-fit rounded border border-surface px-2 py-1 text-xs shadow-sm bg-bg text-muted font-mono">Infra</span>
                    <div className="ring-bg size-7 ring-4 rounded-full overflow-hidden border border-accent/50 bg-surface flex items-center justify-center">
                        <Cloud className="size-3 text-accent" />
                    </div>
                </div>
            </div>
          </div>
          <div className="lg:col-span-8 font-mono text-base md:text-2xl leading-relaxed">
            <p>
              Final-year BCA student building expertise in DevOps, Cloud, Automation, and Vibe Coding. I've shipped production-grade infrastructure on AWS and leveraged 10+ AI tools to accelerate development — from containerized deployments to zero-downtime CI/CD pipelines.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8 mt-12 md:mt-16">
              {[
                { val: "3", label: "Internships" },
                { val: "6+", label: "Cloud Projects" },
                { val: "10+", label: "AI Tools" },
                { val: "26", label: "Grad Year" },
                { val: "24/7", label: "Uptime Mindset" }
              ].map((stat, i) => (
                <ScrollParallax key={i} direction="y" offset={30} speed={1 + (i * 0.5)}>
                  <div className="text-4xl md:text-5xl font-sans text-accent mb-2">{stat.val}</div>
                  <div className="text-[10px] md:text-xs text-muted uppercase tracking-widest">{stat.label}</div>
                </ScrollParallax>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* GitHub Live Integration */}
      <section id="github" className="py-16 sm:py-24 md:py-32 border-b border-surface relative z-20 bg-surface/30 backdrop-blur-sm overflow-hidden" style={{ transform: 'translateZ(0)' }}>
        <motion.div style={{ y: yGithubBg }} className="absolute top-10 left-0 text-[15vw] font-sans text-surface opacity-30 pointer-events-none select-none">
          GITHUB
        </motion.div>

        <div className="relative z-10">
          <ContainerScroll
            titleComponent={
              <div className="flex flex-col items-center mb-4 md:mb-8">
                <h2 className="text-5xl md:text-8xl font-sans text-stroke">GITHUB</h2>
                <p className="font-mono text-accent mt-2 md:mt-4 flex items-center gap-2 text-sm md:text-base">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                  LIVE DATA FEED
                </p>
                <a href="https://github.com/dityakp" target="_blank" rel="noopener noreferrer" className="font-mono text-xs md:text-sm border border-fg px-4 py-2 md:px-6 md:py-3 mt-6 hover:bg-fg hover:text-bg transition-colors uppercase flex items-center gap-2">
                  <Github size={16} /> View Profile
                </a>
              </div>
            }
          >
            {/* Contributions Graph inside the Tablet Card */}
            <div className="w-full h-full flex flex-col items-center justify-center bg-bg relative overflow-hidden group">
              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 bg-accent/5 blur-[100px] rounded-full pointer-events-none group-hover:bg-accent/10 transition-colors duration-500"></div>

              <h3 className="font-mono text-xs md:text-sm text-muted mb-4 md:mb-6 uppercase tracking-widest relative z-10 flex items-center gap-2">
                <span className="w-2 h-2 bg-accent"></span>
                Contribution Heatmap
              </h3>

              <div className="w-full overflow-x-auto pb-4 relative z-10 flex justify-center px-4 md:px-8">
                <img
                  src="https://ghchart.rshah.org/ccff00/dityakp"
                  alt="Aditya's GitHub Contributions"
                  width="800"
                  height="112"
                  loading="lazy"
                  decoding="async"
                  className="min-w-[600px] md:min-w-[800px] w-full max-w-4xl opacity-90 group-hover:opacity-100 transition-all duration-500 object-contain"
                  style={{
                    filter: "brightness(0.7) contrast(1.4) saturate(1.5)",
                    mixBlendMode: "lighten"
                  }}
                />
              </div>
            </div>
          </ContainerScroll>
        </div>
        
        {/* Performance Line Graph Decoration */}
        <div className="absolute bottom-0 left-0 w-full h-32 md:h-48 pointer-events-none opacity-30 z-0">
            <svg className="w-full h-full text-surface-hover" viewBox="0 0 386 123" fill="none" preserveAspectRatio="none">
                <path
                    d="M3 123C3 123 14.3298 94.153 35.1282 88.0957C55.9266 82.0384 65.9333 80.5508 65.9333 80.5508C65.9333 80.5508 80.699 80.5508 92.1777 80.5508C103.656 80.5508 100.887 63.5348 109.06 63.5348C117.233 63.5348 117.217 91.9728 124.78 91.9728C132.343 91.9728 142.264 78.03 153.831 80.5508C165.398 83.0716 186.825 91.9728 193.761 91.9728C200.697 91.9728 206.296 63.5348 214.07 63.5348C221.844 63.5348 238.653 93.7771 244.234 91.9728C249.814 90.1684 258.8 60 266.19 60C272.075 60 284.1 88.057 286.678 88.0957C294.762 88.2171 300.192 72.9284 305.423 72.9284C312.323 72.9284 323.377 65.2437 335.553 63.5348C347.729 61.8259 348.218 82.07 363.639 80.5508C367.875 80.1335 372.949 82.2017 376.437 87.1008C379.446 91.3274 381.054 97.4325 382.521 104.647C383.479 109.364 382.521 123 382.521 123"
                    fill="url(#paint0_linear_0_106)"
                />
                <path
                    className="text-accent"
                    d="M3 121.077C3 121.077 15.3041 93.6691 36.0195 87.756C56.7349 81.8429 66.6632 80.9723 66.6632 80.9723C66.6632 80.9723 80.0327 80.9723 91.4656 80.9723C102.898 80.9723 100.415 64.2824 108.556 64.2824C116.696 64.2824 117.693 92.1332 125.226 92.1332C132.759 92.1332 142.07 78.5115 153.591 80.9723C165.113 83.433 186.092 92.1332 193 92.1332C199.908 92.1332 205.274 64.2824 213.017 64.2824C220.76 64.2824 237.832 93.8946 243.39 92.1332C248.948 90.3718 257.923 60.5 265.284 60.5C271.145 60.5 283.204 87.7182 285.772 87.756C293.823 87.8746 299.2 73.0802 304.411 73.0802C311.283 73.0802 321.425 65.9506 333.552 64.2824C345.68 62.6141 346.91 82.4553 362.27 80.9723C377.629 79.4892 383 106.605 383 106.605"
                    stroke="currentColor"
                    strokeWidth="3"
                />
                <defs>
                    <linearGradient id="paint0_linear_0_106" x1="3" y1="60" x2="3" y2="123" gradientUnits="userSpaceOnUse">
                        <stop className="text-accent/20" stopColor="currentColor" />
                        <stop className="text-transparent" offset="1" stopColor="currentColor" stopOpacity="0.1" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="pt-0 pb-16 sm:pb-24 md:pb-32 px-4 sm:px-6 md:px-12 border-b border-surface relative z-20 bg-bg/70 backdrop-blur-sm overflow-hidden" style={{ transform: 'translateZ(0)' }}>
        <motion.div style={{ y: yProjectsBg }} className="absolute top-64 right-0 text-[15vw] font-sans text-surface opacity-30 pointer-events-none select-none">
          PROJECTS
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Integrated Lamp Header */}
          <LampContainer>
            <motion.div
              initial={{ opacity: 0.5, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: "easeInOut",
              }}
              className="flex flex-col items-center text-center"
            >
              <p className="font-mono text-xs md:text-sm text-accent uppercase tracking-[0.3em] mb-4">
                // System Architecture & Security
              </p>
              <h2 className="text-4xl md:text-7xl font-sans bg-gradient-to-b from-fg to-muted bg-clip-text text-transparent tracking-tighter">
                SHIPPED TO<br />PRODUCTION
              </h2>
            </motion.div>
          </LampContainer>

          <ScrollReveal direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-4 mt-8 md:mt-12 relative z-10">
              <h2 className="text-5xl lg:text-7xl font-sans text-stroke tracking-tighter">PROJECTS</h2>
              
              {/* 100% Adaptable Decoration */}
              <div className="hidden md:flex relative h-16 w-40 items-center justify-center opacity-80 mt-auto mb-2">
                  <svg className="text-surface-hover absolute inset-0 size-full" viewBox="0 0 254 104" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                          d="M112.891 97.7022C140.366 97.0802 171.004 94.6715 201.087 87.5116C210.43 85.2881 219.615 82.6412 228.284 78.2473C232.198 76.3179 235.905 73.9942 239.348 71.3124C241.85 69.2557 243.954 66.7571 245.555 63.9408C249.34 57.3235 248.281 50.5341 242.498 45.6109C239.033 42.7237 235.228 40.2703 231.169 38.3054C219.443 32.7209 207.141 28.4382 194.482 25.534C184.013 23.1927 173.358 21.7755 162.64 21.2989C161.376 21.3512 160.113 21.181 158.908 20.796C158.034 20.399 156.857 19.1682 156.962 18.4535C157.115 17.8927 157.381 17.3689 157.743 16.9139C158.104 16.4588 158.555 16.0821 159.067 15.8066C160.14 15.4683 161.274 15.3733 162.389 15.5286C179.805 15.3566 196.626 18.8373 212.998 24.462C220.978 27.2494 228.798 30.4747 236.423 34.1232C240.476 36.1159 244.202 38.7131 247.474 41.8258C254.342 48.2578 255.745 56.9397 251.841 65.4892C249.793 69.8582 246.736 73.6777 242.921 76.6327C236.224 82.0192 228.522 85.4602 220.502 88.2924C205.017 93.7847 188.964 96.9081 172.738 99.2109C153.442 101.949 133.993 103.478 114.506 103.79C91.1468 104.161 67.9334 102.97 45.1169 97.5831C36.0094 95.5616 27.2626 92.1655 19.1771 87.5116C13.839 84.5746 9.1557 80.5802 5.41318 75.7725C-0.54238 67.7259 -1.13794 59.1763 3.25594 50.2827C5.82447 45.3918 9.29572 41.0315 13.4863 37.4319C24.2989 27.5721 37.0438 20.9681 50.5431 15.7272C68.1451 8.8849 86.4883 5.1395 105.175 2.83669C129.045 0.0992292 153.151 0.134761 177.013 2.94256C197.672 5.23215 218.04 9.01724 237.588 16.3889C240.089 17.3418 242.498 18.5197 244.933 19.6446C246.627 20.4387 247.725 21.6695 246.997 23.615C246.455 25.1105 244.814 25.5605 242.63 24.5811C230.322 18.9961 217.233 16.1904 204.117 13.4376C188.761 10.3438 173.2 8.36665 157.558 7.52174C129.914 5.70776 102.154 8.06792 75.2124 14.5228C60.6177 17.8788 46.5758 23.2977 33.5102 30.6161C26.6595 34.3329 20.4123 39.0673 14.9818 44.658C12.9433 46.8071 11.1336 49.1622 9.58207 51.6855C4.87056 59.5336 5.61172 67.2494 11.9246 73.7608C15.2064 77.0494 18.8775 79.925 22.8564 82.3236C31.6176 87.7101 41.3848 90.5291 51.3902 92.5804C70.6068 96.5773 90.0219 97.7419 112.891 97.7022Z"
                          fill="currentColor"
                      />
                  </svg>
                  <span className="relative z-10 block text-2xl font-mono font-semibold text-accent">100%</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {[
              {
                title: "ScamShield",
                subtitle: "AI-ML Scam Detection",
                desc: <>Trained a machine learning model on <span className="text-accent font-bold">2M+ text records</span> using TF-IDF and Logistic Regression, deployed on AWS EC2. Containerized with Docker, reducing setup time by <span className="text-accent font-bold">30%</span>. Implemented CI/CD via GitHub Actions, cutting manual deployment effort by <span className="text-accent font-bold">40%</span>.</>,
                tech: ["AI", "ML", "AWS", "Docker", "GitHub Actions", "PostgreSQL"],
                link: "https://github.com/dityakp/ScamShield",
                span: "lg:col-span-7"
              },
              {
                title: "Blue/Green Deploy",
                subtitle: "Strapi CMS Infrastructure",
                desc: <>Architected container-based CMS deployment using Docker, ECS Fargate, and Application Load Balancer. Provisioned AWS networking with Terraform. Configured traffic shifting via AWS CodeDeploy with <span className="text-accent font-bold">automated image lifecycle</span>.</>,
                tech: ["AWS", "Terraform", "Docker", "ECS Fargate", "CodeDeploy"],
                link: "https://github.com/dityakp/strapi-application-ecs-fargate",
                span: "lg:col-span-5"
              },
              {
                title: "Event-Driven Pipeline",
                subtitle: "Serverless Reporting System",
                desc: <>Developed a serverless event-driven processing system using AWS Lambda and EventBridge. Automated scheduled report generation with <span className="text-accent font-bold">structured S3 storage workflow</span>. Provisioned all infrastructure via Terraform and monitored with CloudWatch.</>,
                tech: ["AWS", "Lambda", "EventBridge", "S3", "Terraform", "CloudWatch"],
                link: "https://github.com/dityakp/event-driven-reporting-pipeline",
                span: "lg:col-span-12"
              }
            ].map((project, i) => (
              <ScrollParallax key={i} offset={30} speed={i % 2 === 0 ? 0.5 : -0.2} className={`h-full ${project.span}`}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="group h-full border border-surface bg-bg relative overflow-hidden flex flex-col hover:border-accent/50 transition-colors duration-500"
                >
                  {/* Terminal Top Bar */}
                  <div className="bg-surface/30 border-b border-surface px-4 py-2 md:py-3 flex items-center justify-between z-20">
                    <div className="flex gap-1.5 md:gap-2">
                      <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-surface/80 group-hover:bg-[#FF5F56] transition-colors duration-300"></div>
                      <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-surface/80 group-hover:bg-[#FFBD2E] transition-colors duration-300"></div>
                      <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-surface/80 group-hover:bg-[#27C93F] transition-colors duration-300"></div>
                    </div>
                    <div className="font-mono text-[10px] md:text-xs text-muted flex items-center">
                      ~/projects/{project.title.toLowerCase().replace(/\s+/g, '-')}
                      <span className="inline-block w-1.5 h-3 md:w-2 md:h-3.5 ml-1.5 bg-accent opacity-0 group-hover:animate-pulse"></span>
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="p-6 md:p-8 lg:p-10 flex-grow flex flex-col relative z-10 bg-surface/5 backdrop-blur-sm">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="absolute top-6 right-6 md:top-8 md:right-8 text-muted hover:text-accent transition-colors z-20">
                      <ExternalLink size={24} />
                    </a>

                    <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-sans mb-1 pr-12 group-hover:text-accent transition-colors duration-300">{project.title}</h3>
                    <h4 className="font-mono text-sm md:text-base text-fg/50 mb-6 md:mb-8">{project.subtitle}</h4>

                    <p className="font-mono text-sm md:text-base text-muted mb-8 md:mb-12 leading-relaxed flex-grow max-w-3xl">
                      {project.desc}
                    </p>

                    {/* Terminal Command Tags */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-auto pt-6 border-t border-surface/50">
                      <span className="font-mono text-xs md:text-sm text-accent flex items-center">&gt; run --stack</span>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t, j) => (
                          <span key={j} className="font-mono text-[10px] md:text-xs px-2 py-1 bg-surface/20 text-muted group-hover:text-fg transition-colors duration-300">
                            --{t.toLowerCase().replace(/\s+/g, '-')}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hover Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                </motion.div>
              </ScrollParallax>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 border-b border-surface relative z-20 bg-bg/70 backdrop-blur-sm overflow-hidden" style={{ transform: 'translateZ(0)' }}>
        <motion.div style={{ y: yExpBg }} className="absolute top-20 right-0 text-[12vw] font-sans text-surface opacity-30 pointer-events-none select-none">
          EXPERIENCE
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Section Header */}
          <ScrollReveal direction="left">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-4">
              <h2 className="text-5xl lg:text-6xl xl:text-7xl font-sans text-stroke tracking-tighter break-words">EXPERIENCE</h2>
              <div className="font-mono text-muted text-sm border-l-2 border-accent pl-4 py-1 mb-2">
                // Professional trajectory<br />
                // Security & infrastructure
              </div>
            </div>
          </ScrollReveal>

          {/* Radial Orbital HUD */}
          <RadialOrbitalTimeline items={experiencesData} />
        </div>
      </section>


      {/* Skills Matrix */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 border-b border-surface relative z-20 bg-surface/30 backdrop-blur-sm overflow-hidden" style={{ transform: 'translateZ(0)' }}>
        <motion.div style={{ y: ySkillsBg }} className="absolute top-10 left-0 text-[15vw] font-sans text-bg opacity-60 pointer-events-none select-none">
          TECH
        </motion.div>

        <div className="relative z-10">
          <ScrollReveal direction="up">
            <div className="flex justify-between items-center mb-12 md:mb-16">
              <h2 className="text-5xl md:text-8xl font-sans relative z-10">TECH_STACK</h2>
              
              {/* Resilient Architecture Decoration */}
              <div className="hidden md:block absolute right-0 top-10 w-96 h-32 bg-gradient-to-tr from-accent/5 to-transparent rounded border border-surface/30 border-dashed relative overflow-hidden opacity-50 z-0">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.1)_1px,transparent_1px)] bg-[size:10px_10px]"></div>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
            <ScrollScale className="h-full">
              <h3 className="text-lg md:text-xl font-sans text-accent mb-4 md:mb-6 flex items-center gap-2"><Cloud size={18} className="md:w-5 md:h-5" /> CLOUD & AWS</h3>
              <ul className="font-mono text-sm md:text-base space-y-2 text-muted">
                {['EC2', 'ECS Fargate', 'ECR', 'ALB', 'CloudWatch', 'CodeDeploy', 'IAM', 'S3', 'Lambda', 'EventBridge', 'VPC'].map(s => (
                  <li key={s} className="hover:text-fg hover:translate-x-2 transition-transform cursor-default">_ {s}</li>
                ))}
              </ul>
            </ScrollScale>

            <ScrollScale className="h-full">
              <h3 className="text-lg md:text-xl font-sans text-accent mb-4 md:mb-6 flex items-center gap-2"><Terminal size={18} className="md:w-5 md:h-5" /> IAC & AUTO</h3>
              <ul className="font-mono text-sm md:text-base space-y-2 text-muted">
                {['Terraform', 'Docker', 'Docker Compose', 'GitHub Actions', 'Jenkins', 'Nginx', 'Strapi CMS'].map(s => (
                  <li key={s} className="hover:text-fg hover:translate-x-2 transition-transform cursor-default">_ {s}</li>
                ))}
              </ul>
            </ScrollScale>

            <ScrollScale className="h-full">
              <h3 className="text-lg md:text-xl font-sans text-accent mb-4 md:mb-6 flex items-center gap-2"><Database size={18} className="md:w-5 md:h-5" /> CODE & DB</h3>
              <ul className="font-mono text-sm md:text-base space-y-2 text-muted">
                {['Python', 'C / C++', 'JavaScript', 'Bash', 'SQL', 'PostgreSQL', 'MySQL', 'Linux / Unix'].map(s => (
                  <li key={s} className="hover:text-fg hover:translate-x-2 transition-transform cursor-default">_ {s}</li>
                ))}
              </ul>
            </ScrollScale>

            <ScrollScale className="h-full">
              <h3 className="text-lg md:text-xl font-sans text-accent mb-4 md:mb-6 flex items-center gap-2"><Cpu size={18} className="md:w-5 md:h-5" /> VIBE & AI</h3>
              <ul className="font-mono text-sm md:text-base space-y-2 text-muted">
                {['Cursor', 'Codex', 'Jules', 'LM Studio', 'Kiro', 'Kimi', 'GLM', 'Ollama', 'Gemini CLI', 'OpenClaw', 'Comet'].map(s => (
                  <li key={s} className="hover:text-fg hover:translate-x-2 transition-transform cursor-default">_ {s}</li>
                ))}
              </ul>
            </ScrollScale>
          </div>
        </div>
      </section>

      {/* Certifications (Teaser) */}
      <section id="certifications" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 border-b border-surface relative z-20 bg-bg/70 backdrop-blur-sm overflow-hidden" style={{ transform: 'translateZ(0)' }}>
        <motion.div style={{ y: yCertBg }} className="absolute top-10 right-0 text-[10vw] font-sans text-surface opacity-30 pointer-events-none select-none">
          CERTIFICATIONS
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <ScrollReveal direction="left" className="md:w-1/2">
            <h2 className="text-4xl md:text-6xl font-sans mb-6">CERTIFICATIONS</h2>
            <p className="font-mono text-muted text-sm md:text-base leading-relaxed mb-8 border-l-2 border-accent pl-4">
              // Continuous learning<br />
              // Verified expertise in Cloud & DevOps
            </p>
            <p className="font-mono text-fg/80 mb-8 max-w-lg">
              I actively pursue industry-recognized certifications to validate my architectural knowledge and keep my skills sharp in rapidly evolving cloud ecosystems.
            </p>

            <Link
              to="/certifications"
              onClick={() => sessionStorage.setItem('homeScrollY', window.scrollY.toString())}
              className="inline-flex items-center gap-4 bg-accent text-bg px-6 py-4 font-mono font-bold hover:bg-white transition-colors group"
            >
              VIEW ALL CREDENTIALS
              <span className="group-hover:translate-x-2 transition-transform">-&gt;</span>
            </Link>
          </ScrollReveal>

          <ScrollReveal direction="right" className="md:w-1/2 w-full">
            <div className="border border-surface bg-surface/10 p-8 relative overflow-hidden group hover:border-accent/30 transition-colors">
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/5 blur-[50px] rounded-full group-hover:bg-accent/10 transition-colors"></div>

              <div className="flex justify-between items-start mb-12 relative z-10">
                <Award size={32} className="text-accent" />
                <span className="font-mono text-xs text-muted">SECURE_CREDENTIALS</span>
              </div>

              <div className="space-y-4 relative z-10">
                <div className="h-2 w-1/3 bg-surface rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-full animate-pulse"></div>
                </div>
                <div className="h-2 w-2/3 bg-surface rounded-full"></div>
                <div className="h-2 w-1/2 bg-surface rounded-full"></div>
              </div>
              
              {/* Fingerprint Decoration */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 opacity-20 transform rotate-12 pointer-events-none">
                  <svg viewBox="0 0 212 143" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                          className="text-muted"
                          d="M44.0209 55.3542C43.1945 54.7639 42.6916 54.0272 42.5121 53.1442C42.3327 52.2611 42.5995 51.345 43.3125 50.3958C50.632 40.3611 59.812 32.5694 70.8525 27.0208C81.8931 21.4722 93.668 18.6979 106.177 18.6979C118.691 18.6979 130.497 21.3849 141.594 26.7587C152.691 32.1326 161.958 39.8936 169.396 50.0417C170.222 51.1042 170.489 52.0486 170.196 52.875C169.904 53.7014 169.401 54.4097 168.688 55C167.979 55.5903 167.153 55.8571 166.208 55.8004C165.264 55.7437 164.438 55.2408 163.729 54.2917C157.236 45.0833 148.885 38.0307 138.675 33.1337C128.466 28.2368 117.633 25.786 106.177 25.7812C94.7257 25.7812 83.9827 28.2321 73.948 33.1337C63.9132 38.0354 55.5903 45.0881 48.9792 54.2917C48.2709 55.3542 47.4445 55.9444 46.5 56.0625C45.5556 56.1806 44.7292 55.9444 44.0209 55.3542ZM126.188 142.656C113.91 139.587 103.875 133.476 96.0834 124.325C88.2917 115.173 84.3959 103.988 84.3959 90.7708C84.3959 84.8681 86.5209 79.9097 90.7709 75.8958C95.0209 71.8819 100.156 69.875 106.177 69.875C112.198 69.875 117.333 71.8819 121.583 75.8958C125.833 79.9097 127.958 84.8681 127.958 90.7708C127.958 94.6667 129.434 97.9439 132.385 100.602C135.337 103.261 138.819 104.588 142.833 104.583C146.847 104.583 150.271 103.256 153.104 100.602C155.938 97.9486 157.354 94.6714 157.354 90.7708C157.354 77.0764 152.337 65.566 142.302 56.2396C132.267 46.9132 120.285 42.25 106.354 42.25C92.4237 42.25 80.441 46.9132 70.4063 56.2396C60.3716 65.566 55.3542 77.0174 55.3542 90.5937C55.3542 93.4271 55.621 96.9687 56.1546 101.219C56.6882 105.469 57.9562 110.427 59.9584 116.094C60.3125 117.156 60.2842 118.101 59.8734 118.927C59.4625 119.753 58.7825 120.344 57.8334 120.698C56.8889 121.052 55.9752 121.024 55.0921 120.613C54.2091 120.202 53.5881 119.522 53.2292 118.573C51.4584 113.969 50.1905 109.395 49.4255 104.853C48.6605 100.31 48.2756 95.6158 48.2709 90.7708C48.2709 75.0694 53.9682 61.9062 65.363 51.2812C76.7577 40.6562 90.3624 35.3437 106.177 35.3437C122.115 35.3437 135.809 40.6562 147.26 51.2812C158.712 61.9062 164.438 75.0694 164.438 90.7708C164.438 96.6736 162.343 101.601 158.155 105.554C153.966 109.506 148.859 111.485 142.833 111.49C136.813 111.49 131.649 109.513 127.342 105.561C123.035 101.608 120.88 96.6783 120.875 90.7708C120.875 86.875 119.43 83.5978 116.54 80.9392C113.65 78.2805 110.196 76.9536 106.177 76.9583C102.163 76.9583 98.7089 78.2876 95.8142 80.9462C92.9195 83.6049 91.4745 86.8797 91.4792 90.7708C91.4792 102.222 94.8745 111.785 101.665 119.458C108.456 127.132 117.22 132.503 127.958 135.573C129.021 135.927 129.729 136.517 130.083 137.344C130.438 138.17 130.497 139.056 130.26 140C130.024 140.826 129.552 141.535 128.844 142.125C128.135 142.715 127.25 142.892 126.188 142.656ZM67.0417 18.3437C66.0973 18.934 65.1528 19.0828 64.2084 18.79C63.2639 18.4972 62.5556 17.8762 62.0834 16.9271C61.6112 15.9826 61.4931 15.1279 61.7292 14.3629C61.9653 13.5979 62.5556 12.9179 63.5 12.3229C70.1112 8.78125 77.0174 6.06597 84.2188 4.17708C91.4202 2.28819 98.7396 1.34375 106.177 1.34375C113.733 1.34375 121.111 2.25986 128.313 4.09208C135.514 5.92431 142.479 8.54986 149.208 11.9687C150.271 12.559 150.892 13.2674 151.071 14.0937C151.251 14.9201 151.161 15.7465 150.802 16.5729C150.448 17.3993 149.858 18.0486 149.031 18.5208C148.205 18.9931 147.201 18.934 146.021 18.3437C139.764 15.1563 133.299 12.7078 126.627 10.9983C119.954 9.28889 113.138 8.43181 106.177 8.42708C99.3299 8.42708 92.6007 9.22514 85.9896 10.8212C79.3785 12.4174 73.0625 14.9249 67.0417 18.3437ZM87.9375 140.177C80.9723 132.858 75.6314 125.392 71.915 117.78C68.1987 110.167 66.3381 101.164 66.3334 90.7708C66.3334 80.0278 70.2292 70.9658 78.0209 63.585C85.8125 56.2042 95.198 52.5161 106.177 52.5208C117.156 52.5208 126.601 56.2112 134.51 63.5921C142.42 70.9729 146.375 80.0325 146.375 90.7708C146.375 91.8333 146.052 92.6904 145.405 93.3421C144.758 93.9937 143.901 94.3172 142.833 94.3125C141.889 94.3125 141.063 93.989 140.354 93.3421C139.646 92.6951 139.292 91.8381 139.292 90.7708C139.292 81.9167 136.014 74.5099 129.46 68.5504C122.906 62.591 115.145 59.6089 106.177 59.6042C97.2049 59.6042 89.503 62.5862 83.0713 68.5504C76.6396 74.5146 73.4214 81.9214 73.4167 90.7708C73.4167 100.333 75.0695 108.451 78.375 115.123C81.6806 121.796 86.5209 128.494 92.8959 135.219C93.6042 135.927 93.9584 136.753 93.9584 137.698C93.9584 138.642 93.6042 139.469 92.8959 140.177C92.1875 140.885 91.3612 141.24 90.4167 141.24C89.4723 141.24 88.6459 140.885 87.9375 140.177ZM141.417 128.135C130.91 128.135 121.789 124.594 114.054 117.51C106.319 110.427 102.454 101.514 102.458 90.7708C102.458 89.8264 102.784 89 103.436 88.2917C104.088 87.5833 104.942 87.2292 106 87.2292C107.063 87.2292 107.92 87.5833 108.571 88.2917C109.223 89 109.546 89.8264 109.542 90.7708C109.542 99.625 112.729 106.885 119.104 112.552C125.479 118.219 132.917 121.052 141.417 121.052C142.125 121.052 143.129 120.993 144.427 120.875C145.726 120.757 147.083 120.58 148.5 120.344C149.563 120.108 150.479 120.256 151.248 120.79C152.018 121.324 152.519 122.119 152.75 123.177C152.986 124.122 152.809 124.948 152.219 125.656C151.629 126.365 150.861 126.837 149.917 127.073C147.792 127.663 145.934 127.989 144.342 128.05C142.751 128.112 141.776 128.14 141.417 128.135Z"
                          fill="url(#paint0_linear_0_1)"
                      />
                      <path className="text-accent" d="M3 72H209" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                      <defs>
                          <linearGradient id="paint0_linear_0_1" x1="106.385" y1="1.34375" x2="106" y2="72" gradientUnits="userSpaceOnUse">
                              <stop stopColor="white" stopOpacity="0" />
                              <stop className="text-accent" offset="1" stopColor="currentColor" />
                          </linearGradient>
                      </defs>
                  </svg>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
