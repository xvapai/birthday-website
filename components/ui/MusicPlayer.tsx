"use client";

import { useState, useRef, useEffect } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

export default function MusicPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Optional: Auto-play functionality usually blocked by browsers until interaction.
        // So we wait for user to click.
        if (audioRef.current) {
            audioRef.current.volume = 0.4;
        }
    }, []);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div className="fixed top-6 right-6 z-50">
            <audio ref={audioRef} src="/music/background.mp3" loop />

            <motion.button
                onClick={togglePlay}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`p-3 rounded-full backdrop-blur-md border transition-all duration-500 shadow-lg ${isPlaying
                        ? "bg-blue-500/20 border-blue-400 text-blue-200 shadow-blue-500/20"
                        : "bg-white/5 border-white/10 text-slate-400"
                    }`}
            >
                {isPlaying ? (
                    <Volume2 className="w-6 h-6 animate-pulse" />
                ) : (
                    <Music className="w-6 h-6" />
                )}
            </motion.button>
        </div>
    );
}
