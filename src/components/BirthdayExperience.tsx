"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import confetti from "canvas-confetti";
import { ArrowLeft } from "lucide-react";
import BirthdayCake from "@/components/BirthdayCake";
import ChooseSurprise, { SurpriseSection } from "@/components/ChooseSurprise";
import CountdownHero, {
  getSelangorCountdown,
  TimeLeft,
} from "@/components/CountdownHero";
import LoveLetter from "@/components/LoveLetter";
import LoveQuiz from "@/components/LoveQuiz";
import MemoryGallery from "@/components/MemoryGallery";
import MusicPlayer from "@/components/MusicPlayer";
import { birthdayConfig } from "@/data/birthday";

const subscribeNoop = () => () => {};
const getPreviewClient = () =>
  new URLSearchParams(window.location.search).get("preview") === "true";
const getPreviewServer = () => false;

type ExperienceStage = "countdown" | "zero" | "finale" | "crossfade" | "web";

export default function BirthdayExperience() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [stageOverride, setStageOverride] = useState<ExperienceStage | null>(
    null
  );
  const [activeSection, setActiveSection] = useState<SurpriseSection | "hub">(
    "hub"
  );
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const isPreview = useSyncExternalStore(
    subscribeNoop,
    getPreviewClient,
    getPreviewServer
  );

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  const triggerZeroSequence = () => {
    clearTimers();
    // 1. Dramatic 00:00:00 pulse + shockwave rings
    setStageOverride("zero");

    // 2. Fireworks finale + golden "Hasya" name + confetti salvo
    const tFinale = setTimeout(() => {
      setStageOverride("finale");
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 65,
        origin: { x: 0, y: 0.85 },
        colors: ["#ff4d6d", "#ffd166", "#fbcfe8", "#ffffff"],
      });
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 65,
        origin: { x: 1, y: 0.85 },
        colors: ["#ff4d6d", "#ffd166", "#fbcfe8", "#ffffff"],
      });
    }, 1350);

    // 3. Smooth dreamy rose-gold glow crossfade into Choose the Surprise
    const tCrossfade = setTimeout(() => {
      setStageOverride("crossfade");
    }, 5800);

    // 4. Fully settled on web hub
    const tWeb = setTimeout(() => {
      setStageOverride("web");
    }, 6950);

    timersRef.current = [tFinale, tCrossfade, tWeb];
  };

  useEffect(() => {
    const update = () => {
      const next = getSelangorCountdown();
      setTimeLeft(next);
      if (next.isBirthdayToday) {
        setStageOverride((prev) => {
          if (prev === null) {
            timersRef.current.push(
              setTimeout(() => {
                setStageOverride("finale");
                confetti({
                  particleCount: 80,
                  angle: 60,
                  spread: 65,
                  origin: { x: 0, y: 0.85 },
                  colors: ["#ff4d6d", "#ffd166", "#fbcfe8", "#ffffff"],
                });
                confetti({
                  particleCount: 80,
                  angle: 120,
                  spread: 65,
                  origin: { x: 1, y: 0.85 },
                  colors: ["#ff4d6d", "#ffd166", "#fbcfe8", "#ffffff"],
                });
              }, 1350),
              setTimeout(() => setStageOverride("crossfade"), 5800),
              setTimeout(() => setStageOverride("web"), 6950)
            );
            return "zero";
          }
          return prev;
        });
      }
    };

    const initTimer = setTimeout(update, 0);
    const timer = setInterval(update, 1000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(timer);
      clearTimers();
    };
  }, []);

  const currentStage: ExperienceStage =
    birthdayConfig.countdown.demoFinished || isPreview
      ? "web"
      : (stageOverride ?? "countdown");

  const showCountdownLayer = currentStage !== "web";
  const showWebLayer =
    currentStage === "crossfade" || currentStage === "web";

  return (
    <div
      className={`relative min-h-screen overflow-hidden transition-colors duration-1000 ${
        showWebLayer ? "bg-[#FFF9F5]" : "bg-black"
      }`}
    >
      {/* Soft Pastel Background Blobs (only on unlocked sub-pages) */}
      {showWebLayer && activeSection !== "hub" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="animate-float-slow absolute -top-24 -left-24 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl" />
          <div className="animate-float-slow absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-pink-200/40 blur-3xl" />
          <div className="animate-float-slow absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-amber-100/50 blur-3xl" />
        </div>
      ) : null}

      {/* Web Experience Layer (scales & fades in during crossfade) */}
      {showWebLayer ? (
        <main
          className={`relative z-10 transition-all duration-1000 ease-out ${
            currentStage === "crossfade"
              ? "scale-[1.03] opacity-100"
              : "scale-100 opacity-100"
          }`}
        >
          {activeSection === "hub" ? (
            <ChooseSurprise onSelect={setActiveSection} />
          ) : (
            <div className="animate-fade-up-bloom min-h-screen py-8">
              <div className="mx-auto max-w-5xl px-6">
                <button
                  type="button"
                  onClick={() => setActiveSection("hub")}
                  className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/90 px-4 py-2 text-xs font-semibold text-[#3D2430] shadow-xs transition hover:border-rose-300 hover:bg-rose-50 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-rose-500" />
                  Kembali ke Choose the Surprise
                </button>
              </div>

              {activeSection === "memories" ? <MemoryGallery /> : null}
              {activeSection === "letter" ? <LoveLetter /> : null}
              {activeSection === "quiz" ? <LoveQuiz /> : null}
              {activeSection === "cake" ? <BirthdayCake /> : null}
            </div>
          )}
        </main>
      ) : null}

      {/* Countdown & Fireworks Overlay (fades out smoothly during crossfade) */}
      {showCountdownLayer ? (
        <div
          className={`fixed inset-0 z-20 transition-all duration-1000 ease-in-out ${
            currentStage === "crossfade"
              ? "pointer-events-none scale-105 opacity-0"
              : "scale-100 opacity-100"
          }`}
        >
          <CountdownHero
            timeLeft={timeLeft}
            phase={currentStage}
            onPreviewTransition={triggerZeroSequence}
            onGoToWeb={() => {
              clearTimers();
              setStageOverride("web");
            }}
          />
        </div>
      ) : null}

      {/* Dreamy Rose-Gold Light Sweep during crossfade */}
      {currentStage === "crossfade" ? (
        <div
          aria-hidden="true"
          className="animate-flash-sweep pointer-events-none fixed inset-0 z-30 bg-[radial-gradient(circle_at_50%_50%,rgba(255,240,210,0.85)_0%,rgba(255,140,190,0.45)_45%,transparent_75%)]"
        />
      ) : null}

      {currentStage === "web" ? <MusicPlayer /> : null}
    </div>
  );
}
