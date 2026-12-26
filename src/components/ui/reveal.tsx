"use client";

import { MotionConfig, motion } from "motion/react";

/** Fades a block up the first time it scrolls into view. Reduced motion keeps only the fade. */
export function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -40px 0px" }} transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
