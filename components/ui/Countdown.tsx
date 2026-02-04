"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Gift } from "lucide-react";
import SurpriseModal from "./SurpriseModal";

interface CountdownProps {
    targetDate: string;
}

export default function Countdown({ targetDate }: CountdownProps) {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date().getTime();
            const target = new Date(targetDate).getTime();
            const diff = target - now;

            if (diff > 0) {
                setTimeLeft({
                    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((diff / (1000 * 60)) % 60),
                    seconds: Math.floor((diff / 1000) % 60),
                });
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    return (
        <>
            <section className="relative py-40 px-6 overflow-hidden flex items-center justify-center min-h-[90vh]">
                {/* Ambient Background */}
                <div className="absolute inset-0 bg-[#020617]">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#0B1120] to-[#020617] opacity-90" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_60%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.14),transparent_65%)]" />
                </div>

                {/* Main Glass Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="relative z-10 w-full max-w-4xl px-10 py-16 rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_40px_120px_rgba(0,0,0,0.6)] text-center"
                >
                    {/* Headline */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mb-12 space-y-4"
                    >
                        <h3 className="text-3xl md:text-5xl font-light text-white leading-tight">
                            Counting every second until I get to <br />
                            <span className="font-serif italic text-blue-200 drop-shadow-lg">
                                celebrate you again
                            </span>{" "}
                            💙
                        </h3>
                        <p className="text-blue-100/50 text-xs md:text-sm tracking-[0.35em] uppercase">
                            The best is yet to come
                        </p>
                    </motion.div>

                    {/* Countdown */}
                    <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-14">
                        <TimeUnit value={timeLeft.days} label="Days" />
                        <TimeUnit value={timeLeft.hours} label="Hours" />
                        <TimeUnit value={timeLeft.minutes} label="Minutes" />
                        <TimeUnit value={timeLeft.seconds} label="Seconds" />
                    </div>

                    {/* Cinematic CTA */}
                    <motion.button
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => setIsModalOpen(true)}
                        className="relative group rounded-full p-[2px]"
                    >
                        {/* Aura */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full blur-xl opacity-50 group-hover:opacity-80 transition-opacity animate-pulse" />

                        {/* Button */}
                        <div className="relative bg-slate-900/80 backdrop-blur-xl border border-white/10 text-blue-100 px-9 py-3 rounded-full flex items-center gap-3 shadow-2xl overflow-hidden">
                            <Gift className="w-5 h-5 text-blue-300" />
                            <span className="tracking-wide">Open Surprise</span>
                            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" />
                        </div>
                    </motion.button>
                </motion.div>
            </section>

            {/* ✅ Modal rendered OUTSIDE section */}
            <SurpriseModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
    return (
        <div className="flex flex-col items-center gap-3">
            <div className="relative group">
                <motion.div
                    key={value}
                    initial={{ rotateX: 90, opacity: 0 }}
                    animate={{ rotateX: 0, opacity: 1 }}
                    transition={{ duration: 0.4, type: "spring", stiffness: 180 }}
                    className="relative z-10 w-20 h-24 md:w-28 md:h-36 bg-white/5 border border-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-[0_0_40px_rgba(0,0,0,0.25)]"
                >
                    <span className="text-4xl md:text-6xl font-light text-white font-mono">
                        {String(value).padStart(2, "0")}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-xl pointer-events-none" />
                </motion.div>

                <div className="absolute inset-0 top-full h-6 bg-gradient-to-b from-blue-500/25 to-transparent blur-md scale-x-90 opacity-40" />
            </div>
            <span className="text-blue-100/50 text-xs tracking-[0.25em] uppercase">
                {label}
            </span>
        </div>
    );
}
