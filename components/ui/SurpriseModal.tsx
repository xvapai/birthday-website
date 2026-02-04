"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Sparkles } from "lucide-react";

interface SurpriseModalProps {
    open: boolean;
    onClose: () => void;
}

export default function SurpriseModal({ open, onClose }: SurpriseModalProps) {
    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-2xl"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 30, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.9, y: 30, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 140, damping: 18 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-xl px-10 py-14 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-2xl shadow-[0_40px_120px_rgba(0,0,0,0.7)] text-center overflow-hidden"
                    >
                        {/* Glow Background */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.2),transparent_65%)]" />

                        {/* Close */}
                        <button
                            onClick={onClose}
                            className="absolute top-5 right-5 text-white/50 hover:text-white transition"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {/* Content */}
                        <div className="relative z-10 space-y-6">
                            <motion.div
                                initial={{ scale: 0.6, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.15 }}
                                className="mx-auto w-16 h-16 rounded-full bg-blue-500/15 flex items-center justify-center shadow-inner"
                            >
                                <Heart className="w-8 h-8 text-blue-400 fill-blue-400/30" />
                            </motion.div>

                            <h4 className="text-2xl md:text-3xl font-serif italic text-white">
                                My Wish For You
                            </h4>

                            <p className="text-blue-100/70 leading-relaxed text-sm md:text-base">
                                to be honest, aku ga tau harus mulai cerpen panjang ini darimana.
                                <br />
                                i wanna hold ur face baby, aku mau ucapin selamat hari lahir dan selamat bertumbuh jauh lebih baik sayanganku kecintaanku, panjang umur, a wish for u on ur birthday, whatever u ask may u receive, whatever u seek may u find, whatever u wish may it be fulfilled on ur birthday and together, i hope u will walk on this journey knowing that u belong babe, i hope even if things sometime do not go ur way u will stop trying, u will not give up on urself and on ur thoughest days, i hope u will reminding your self of this word "u deserve better, kamu layak dicintai dan dirayakan dalam hal apapun!! aku sangat berharap dan berdoa untuk kamu, mudah mudahan kamu terus diberi kesehatan, berkelimpahan, dikelilingi orang orang yang baik dan bermanfaat, diberi kemudahan ditengah rasa sakitmu, rasa skripisanmu hihi, rasa sulitmu, dan aku selalu berdoa mudahmudahan hatimu diberi kelapangan dan kesabaran atas hal apapun yang memberatkanmu, may allah grant u what ur heart truly desire, may allah make everything u want good for u, so that may accept all ur prayers and wishes babe.
                                <br />
                                Can't wait to celebrate you again 💙
                            </p>

                            <div className="pt-3 flex justify-center gap-2 text-blue-300/50 text-xs tracking-[0.3em] uppercase">
                                <Sparkles className="w-4 h-4" /> I LOVE U
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
