import Countdown from "@/components/ui/Countdown";
import CapturedMoments from "@/components/ui/CapturedMoments";
import Hero from "@/components/ui/Hero";
import LoveLetter from "@/components/ui/LoveLetter";
import MusicPlayer from "@/components/ui/MusicPlayer";
import SurpriseModal from "@/components/ui/SurpriseModal";

export default function Home() {
  return (
    <main className="min-h-screen bg-midnight text-slate-200 selection:bg-blue-500/30 overflow-x-hidden">
      <MusicPlayer />

      <Hero />

      <div className="relative z-10 space-y-24 md:space-y-40 pb-24">
        {/* Love Letter Section */}
        <section className="relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent pointer-events-none" />
          <LoveLetter />
        </section>

        {/* Gallery Section */}
        <section className="relative">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full -z-10" />
          <CapturedMoments />
        </section>

        {/* Countdown & Surprise */}
        <section className="relative container mx-auto px-6">
          <div className="bg-glass-white border border-glass-border rounded-3xl p-12 backdrop-blur-sm relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 blur-3xl -z-10" />

            <Countdown targetDate="2026-10-15" />
            {/* Note: Update the date above to the real birthday */}

            <SurpriseModal />
          </div>
        </section>

        <footer className="text-center text-slate-500 text-sm py-12">
          <p>© {new Date().getFullYear()} Crafted with ❤️ for you.</p>
        </footer>
      </div>
    </main>
  );
}
