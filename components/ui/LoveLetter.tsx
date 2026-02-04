"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const letterLines = [
    "Hey you,",
    "I wanted to build something special.",
    "Something that lasts longer than a cake,",
    "and shines brighter than candles.",
    "You bring so much light into my world,",
    "and today, I want to celebrate you.",
    "May your year be as beautiful as your smile.",
    "Love,",
    "Me",
];

export default function LoveLetter() {
    const containerRef = useRef(null);

    return (
        <section ref={containerRef} className="py-24 md:py-40 px-6 relative z-10">
            <div className="max-w-3xl mx-auto space-y-12">
                {letterLines.map((line, i) => (
                    <ScrollRevealLine key={i} index={i}>
                        {line}
                    </ScrollRevealLine>
                ))}
            </div>
        </section>
    );
}

function ScrollRevealLine({ children, index }: { children: React.ReactNode; index: number }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end center"],
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
    const x = useTransform(scrollYProgress, [0, 0.5], [-20, 0]);

    return (
        <motion.div
            ref={ref}
            style={{ opacity, x }}
            className={cn(
                "text-2xl md:text-4xl leading-relaxed text-slate-200 font-light tracking-wide",
                index === 0 && "text-blue-300 font-medium",
                index === letterLines.length - 1 && "text-blue-300 font-medium mt-12 block"
            )}
        >
            {children}
        </motion.div>
    );
}
