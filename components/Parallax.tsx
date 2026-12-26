"use client";

import { useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type Props = {
  children: ReactNode;
  /** Vertical offset in px when the layer first appears */
  from?: number;
  /** Vertical offset in px at the end of the effect */
  to?: number;
  /**
   * "pass": runs while the section crosses the screen (0 when centered).
   * "arrive": runs until the section reaches the middle of the screen,
   * then the layer rests at its normal position.
   */
  mode?: "pass" | "arrive";
  className?: string;
  style?: CSSProperties;
};

export default function Parallax({
  children,
  from = 60,
  to = -60,
  mode = "pass",
  className,
  style,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll(
    mode === "arrive"
      ? { target: ref, offset: ["start end", "start center"] }
      : { target: ref, offset: ["start end", "end start"] }
  );

  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [from, to]);

  return (
    <div ref={ref} className={className} style={style}>
      <motion.div style={{ y, position: "relative", height: "100%" }}>
        {children}
      </motion.div>
    </div>
  );
}