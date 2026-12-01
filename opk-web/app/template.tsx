"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Page transition: three door panels slide away like a 3-panel synchro door opening. */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && (
        <div className="pointer-events-none fixed inset-0 z-[60] flex" aria-hidden>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="relative h-full flex-1 bg-white"
              initial={{ x: "0%" }}
              animate={{ x: `${-100 * (i + 1)}%` }}
              transition={{ duration: 0.75, delay: 0.05 + (2 - i) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
            </motion.div>
          ))}
        </div>
      )}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.25 }}
      >
        {children}
      </motion.div>
    </>
  );
}
