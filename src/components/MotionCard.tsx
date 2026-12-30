"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Shared easing curve — DESIGN.md §6 */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface MotionCardProps {
    children: ReactNode;
    className?: string;
    /** Stagger delay in seconds (use index * 0.05) */
    delay?: number;
    /** Lift slightly on hover (-3px) */
    hover?: boolean;
}

export function MotionCard({ children, className = "", delay = 0, hover = true }: MotionCardProps) {
    return (
        <motion.div
            data-motion=""
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay, ease: EASE }}
            whileHover={hover ? { y: -3 } : undefined}
            className={`print:transform-none ${className}`}
        >
            {children}
        </motion.div>
    );
}
