"use client";

import { MotionConfig } from "framer-motion";

/** Every Framer Motion animation follows the visitor's "reduce motion" setting. */
export default function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
