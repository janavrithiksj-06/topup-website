"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface PartnerMotionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  animateOnScroll?: boolean;
}

export default function PartnerMotion({
  children,
  className,
  delay = 0,
  animateOnScroll = false,
}: PartnerMotionProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={animateOnScroll ? undefined : { opacity: 1, y: 0 }}
      whileInView={
        animateOnScroll ? { opacity: 1, y: 0 } : undefined
      }
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}