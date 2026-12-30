"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

interface MotionProviderProps {
    children: ReactNode;
}

/**
 * Global Framer Motion configuration.
 * `reducedMotion="user"` respects the OS "prefers-reduced-motion" setting.
 */
export function MotionProvider({ children }: MotionProviderProps) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
