"use client";

import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from "framer-motion";
import { useState, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

// Types
interface Photo {
    id: number;
    src: string;
}

interface PhotoStrip {
    id: number;
    photos: Photo[];
    rotation: number;
    yOffset: number;
    date: string;
}

// Data
const photostrips: PhotoStrip[] = [
    {
        id: 1,
        rotation: -6,
        yOffset: 40,
        date: " 2025",
        photos: [
            { id: 101, src: "/images/photo1.jpeg" },
            { id: 102, src: "/images/photo2.jpeg" },
            { id: 103, src: "/images/photo3.jpeg" },
        ],
    },
    {
        id: 2,
        rotation: 0, // Middle strip is straight
        yOffset: -20, // Slightly higher
        date: "2026",
        photos: [
            { id: 201, src: "/images/photo4.jpeg" },
            { id: 202, src: "/images/photo5.jpeg" },
            { id: 203, src: "/images/photo6.jpeg" },
        ],
    },
    {
        id: 3,
        rotation: 6,
        yOffset: 40,
        date: "2025",
        photos: [
            { id: 301, src: "/images/photo7.jpeg" },
            { id: 302, src: "/images/photo8.jpeg" },
            { id: 303, src: "/images/photo9.jpeg" },
        ],
    },
];

export default function CapturedMoments() {
    const [selectedStrip, setSelectedStrip] = useState<PhotoStrip | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Parallax Effect
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const opacityFade = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section
            ref={containerRef}
            className="relative py-40 px-6 min-h-[120vh] flex flex-col items-center justify-center overflow-hidden bg-slate-950"
        >
            {/* Cinematic Background Layer */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Midnight Blue Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-[#0a0f2c] to-slate-950 opacity-90" />

                {/* Vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />

                {/* Grain Texture */}
                <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
                />

                {/* Ambient Glows */}
                <motion.div
                    style={{ y: yBackground }}
                    className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen"
                />
                <motion.div
                    style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]) }}
                    className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] mix-blend-screen"
                />
            </div>

            {/* Header Content */}
            <motion.div
                style={{ opacity: opacityFade }}
                className="relative z-10 text-center mb-24 space-y-6"
            >
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-[0_0_30px_rgba(100,149,237,0.3)]"
                >
                    Captured Moments
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 0.7, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 1 }}
                    className="text-blue-100/60 text-lg md:text-xl font-light tracking-wide max-w-lg mx-auto"
                >
                    Timeless memories frozen in light and shadow.
                </motion.p>
            </motion.div>

            {/* Photostrip Composition */}
            <div className="relative z-20 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-8 perspective-1000">
                {photostrips.map((strip, index) => (
                    <PhotostripCard
                        key={strip.id}
                        strip={strip}
                        index={index}
                        onClick={() => setSelectedStrip(strip)}
                    />
                ))}
            </div>

            {/* Fullscreen Modal */}
            <AnimatePresence>
                {selectedStrip && (
                    <Modal strip={selectedStrip} onClose={() => setSelectedStrip(null)} />
                )}
            </AnimatePresence>
        </section>
    );
}

function PhotostripCard({ strip, index, onClick }: { strip: PhotoStrip; index: number; onClick: () => void }) {
    // 3D Tilt Effect
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-100, 100], [5, -5]);
    const rotateY = useTransform(x, [-100, 100], [-5, 5]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct * 200); // Amplify for effect
        y.set(yPct * 200);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 100, rotate: 0 }}
            whileInView={{ opacity: 1, y: strip.yOffset, rotate: strip.rotation }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                duration: 1.2,
                delay: index * 0.2,
                ease: [0.22, 1, 0.36, 1]
            }}
            style={{
                perspective: 1000,
                zIndex: index === 1 ? 20 : 10 // Middle strip higher z-index
            }}
            className="relative group"
        >
            <motion.div
                style={{
                    rotateX: useSpring(rotateX, { stiffness: 150, damping: 20 }),
                    rotateY: useSpring(rotateY, { stiffness: 150, damping: 20 }),
                    transformStyle: "preserve-3d"
                }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={onClick}
                className={cn(
                    "cursor-pointer relative w-[280px] bg-[#fdfdfd] p-4 pb-16 shadow-2xl overflow-hidden",
                    "transition-all duration-500",
                    "hover:shadow-[0_20px_60px_-10px_rgba(59,130,246,0.3)] hover:scale-105"
                )}
            >
                {/* Realistic Paper Texture Overlay within the strip */}
                <div className="absolute inset-0 opacity-[0.4] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] pointer-events-none mix-blend-multiply" />

                {/* Inner Glow Border */}
                <div className="absolute inset-0 border-[1px] border-black/5 pointer-events-none z-20" />

                {/* Photos */}
                <div className="flex flex-col gap-4">
                    {strip.photos.map((photo) => (
                        <div key={photo.id} className="relative aspect-[4/5] overflow-hidden bg-gray-200 shadow-inner">
                            <Image
                                src={photo.src}
                                alt="Memory"
                                fill
                                className="object-cover filter sepia-[0.15] contrast-[1.05] brightness-[1.02] transition-transform duration-700 group-hover:scale-105"
                                sizes="300px"
                            />
                            {/* Inner vignette for each photo */}
                            <div className="absolute inset-0 shadow-[inset_0_0_15px_rgba(0,0,0,0.1)] pointer-events-none" />
                        </div>
                    ))}
                </div>

                {/* Footer / Date */}
                <div className="absolute bottom-4 left-0 right-0 text-center">
                    <p className="font-serif italic text-slate-800/60 text-lg tracking-widest">{strip.date}</p>
                </div>

                {/* Shine Glare effect on hover */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent z-30 pointer-events-none"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "200%" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                />
            </motion.div>
        </motion.div>
    );
}

function Modal({ strip, onClose }: { strip: PhotoStrip; onClose: () => void }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <style dangerouslySetInnerHTML={{ __html: `.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }` }} />
            {/* Blurred Backdrop with Vignette */}
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />

            <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="relative z-50 max-h-[90vh] overflow-y-auto no-scrollbar"
            >
                <div className="relative bg-[#fdfdfd] p-4 md:p-6 pb-20 shadow-[0_0_100px_rgba(59,130,246,0.2)] max-w-md mx-auto transform perspective-1000 rotate-1">
                    {/* Paper Texture */}
                    <div className="absolute inset-0 opacity-[0.4] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] pointer-events-none mix-blend-multiply" />

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute -top-12 right-0 md:-right-12 p-2 text-white/50 hover:text-white hover:scale-110 transition-all rounded-full bg-white/10 backdrop-blur-md"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="flex flex-col gap-6">
                        {strip.photos.map((photo) => (
                            <div key={photo.id} className="relative aspect-[4/5] w-80 md:w-96 bg-gray-100 shadow-sm border border-black/5">
                                <Image
                                    src={photo.src}
                                    alt="Detail view"
                                    fill
                                    className="object-cover filter sepia-[0.1] contrast-[1.05]"
                                    sizes="(max-width: 768px) 100vw, 500px"
                                    priority
                                />
                            </div>
                        ))}
                    </div>

                    <div className="absolute bottom-6 left-0 right-0 text-center">
                        <p className="font-serif italic text-slate-800/70 text-2xl tracking-widest">{strip.date}</p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

// CSS to hide scrollbar for modal content if it gets too long
const globalStyles = `
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;

