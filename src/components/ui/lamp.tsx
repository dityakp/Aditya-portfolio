import React from "react";
import { motion } from "motion/react";

export const LampContainer = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`relative flex h-[14rem] md:h-[16rem] flex-col items-center justify-end overflow-hidden bg-transparent w-full z-0 ${className}`}
    >
      <div className="absolute inset-0 flex w-full items-start justify-center isolate z-0">
        {/* Left cone — uses scaleX instead of width to stay GPU-composited */}
        <motion.div
          initial={{ opacity: 0.5, scaleX: 0.5 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
            transformOrigin: "right center",
          }}
          className="absolute top-0 right-1/2 h-40 overflow-visible w-[30rem] bg-gradient-to-r from-accent via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
        >
          <div className="absolute w-[100%] left-0 bg-bg h-28 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute w-40 h-[100%] left-0 bg-bg bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>
        {/* Right cone */}
        <motion.div
          initial={{ opacity: 0.5, scaleX: 0.5 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
            transformOrigin: "left center",
          }}
          className="absolute top-0 left-1/2 h-40 w-[30rem] bg-gradient-to-l from-accent via-transparent to-transparent text-white [--conic-position:from_290deg_at_center_top]"
        >
          <div className="absolute w-40 h-[100%] right-0 bg-bg bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute w-[100%] right-0 bg-bg h-28 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>
        {/* Blur + glow */}
        <div className="absolute top-[35%] h-20 w-full scale-x-150 bg-bg blur-2xl"></div>
        <div className="absolute top-[30%] z-50 h-20 w-[28rem] rounded-full bg-accent opacity-30 blur-3xl"></div>
        {/* Glow blob — scaleX instead of width */}
        <motion.div
          initial={{ scaleX: 0.5 }}
          whileInView={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
          style={{ transformOrigin: "center" }}
          className="absolute top-[15%] z-30 h-20 w-64 rounded-full bg-accent opacity-50 blur-2xl"
        ></motion.div>
        {/* Bright line — scaleX instead of width */}
        <motion.div
          initial={{ scaleX: 0.5 }}
          whileInView={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
          style={{ transformOrigin: "center" }}
          className="absolute top-[12%] z-50 h-0.5 w-[30rem] bg-accent"
        ></motion.div>
      </div>

      <div className="relative z-50 flex flex-col items-center px-5 pb-4 md:pb-6">
        {children}
      </div>
    </div>
  );
};
