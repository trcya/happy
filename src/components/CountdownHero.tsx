"use client";

import { DotMatrixChar, DotMatrixValue } from "@/components/DotMatrixDigit";
import SymbolFireworks from "@/components/SymbolFireworks";
import { birthdayConfig } from "@/data/birthday";

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthdayToday: boolean;
  targetYear: number;
  selangorTime: string;
}

export function getSelangorCountdown(): TimeLeft {
  const nowMs = Date.now();
  const { targetMonth, targetDay, timezoneOffset } = birthdayConfig.countdown;

  // Shift UTC by +8 hours to inspect current calendar date in Selangor, Malaysia
  const mytNow = new Date(nowMs + 8 * 60 * 60 * 1000);
  const currentYear = mytNow.getUTCFullYear();
  const currentMonth = mytNow.getUTCMonth() + 1;
  const currentDay = mytNow.getUTCDate();

  const isBirthdayToday =
    currentMonth === targetMonth && currentDay === targetDay;

  let targetYear = currentYear;
  if (
    currentMonth > targetMonth ||
    (currentMonth === targetMonth && currentDay > targetDay)
  ) {
    targetYear = currentYear + 1;
  }

  const mm = String(targetMonth).padStart(2, "0");
  const dd = String(targetDay).padStart(2, "0");
  const targetMs = Date.parse(
    `${targetYear}-${mm}-${dd}T00:00:00${timezoneOffset}`
  );

  const diff = Math.max(0, targetMs - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const selangorTime = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Kuala_Lumpur",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date(nowMs));

  return {
    days,
    hours,
    minutes,
    seconds,
    isBirthdayToday,
    targetYear,
    selangorTime,
  };
}

export type CountdownPhase = "countdown" | "zero" | "finale" | "crossfade";

interface CountdownHeroProps {
  timeLeft: TimeLeft | null;
  phase: CountdownPhase;
  onPreviewTransition: () => void;
  onGoToWeb: () => void;
}

export default function CountdownHero({
  timeLeft,
  phase,
  onPreviewTransition,
  onGoToWeb,
}: CountdownHeroProps) {
  const isZero = phase === "zero";
  const isFinalePlaying = phase === "finale" || phase === "crossfade";

  // Snap all digits to 00:00:00:00 during the "zero" dramatic moment
  const daysStr = isZero
    ? "00"
    : timeLeft
      ? String(timeLeft.days).padStart(2, "0")
      : "--";
  const hoursStr = isZero
    ? "00"
    : timeLeft
      ? String(timeLeft.hours).padStart(2, "0")
      : "--";
  const minutesStr = isZero
    ? "00"
    : timeLeft
      ? String(timeLeft.minutes).padStart(2, "0")
      : "--";
  const secondsStr = isZero
    ? "00"
    : timeLeft
      ? String(timeLeft.seconds).padStart(2, "0")
      : "--";

  return (
    <section className="relative mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-16 text-center">
      {/* Fireworks with Hasya finale trigger */}
      <SymbolFireworks finaleTrigger={isFinalePlaying} />

      {/* Expanding Shockwave Rings when clock hits 00:00:00 */}
      {isZero ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
        >
          <span className="animate-shockwave absolute top-1/2 left-1/2 h-56 w-56 rounded-full border-2 border-rose-400/80 shadow-[0_0_40px_rgba(251,113,133,0.75)]" />
          <span
            className="animate-shockwave absolute top-1/2 left-1/2 h-56 w-56 rounded-full border border-amber-300/75"
            style={{ animationDelay: "180ms" }}
          />
        </div>
      ) : null}

      {/* Dot-Matrix Countdown Container */}
      <div
        className={`relative z-10 flex flex-col items-center rounded-3xl px-8 py-6 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.72)_60%,transparent_100%)] transition-all duration-700 ease-out ${
          isFinalePlaying
            ? "pointer-events-none scale-125 opacity-0 blur-md"
            : "scale-100 opacity-100 blur-0"
        }`}
      >
        <div
          className={`grid grid-cols-2 gap-6 sm:flex sm:items-center sm:justify-center sm:gap-4 ${
            isZero ? "animate-zero-pulse" : ""
          }`}
        >
          <DotMatrixValue value={daysStr} label="Hari" dark />
          <div className="hidden sm:flex items-center pb-6">
            <DotMatrixChar char=":" dark />
          </div>
          <DotMatrixValue value={hoursStr} label="Jam" dark />
          <div className="hidden sm:flex items-center pb-6">
            <DotMatrixChar char=":" dark />
          </div>
          <DotMatrixValue value={minutesStr} label="Menit" dark />
          <div className="hidden sm:flex items-center pb-6">
            <DotMatrixChar char=":" dark />
          </div>
          <DotMatrixValue value={secondsStr} label="Detik" dark />
        </div>

        {/* Waiting Message OR It's Time Caption */}
        <p
          className={`mt-8 text-xs tracking-wide transition-colors duration-300 sm:text-sm ${
            isZero
              ? "font-semibold uppercase tracking-[0.22em] text-amber-200 drop-shadow-[0_0_16px_rgba(253,224,71,0.7)]"
              : "text-zinc-400"
          }`}
        >
          {isZero
            ? "It’s 22 December • 00:00 MYT ✨"
            : "Tunggu sampai 22 Desember 00:00 waktu Selangor ya ✨"}
        </p>

        {/* 2 Action Buttons (hidden during 00:00:00 pulse) */}
        <div
          className={`mt-7 flex flex-wrap items-center justify-center gap-3 transition-opacity duration-300 ${
            isZero ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <button
            type="button"
            onClick={onPreviewTransition}
            className="rounded-full border border-rose-400/50 bg-rose-500/20 px-5 py-2.5 text-xs font-semibold text-rose-200 transition hover:border-rose-400 hover:bg-rose-500/35 active:scale-95 cursor-pointer"
          >
            Preview 00:00:00 ✨
          </button>
          <button
            type="button"
            onClick={onGoToWeb}
            className="rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-white/40 hover:bg-white/20 active:scale-95 cursor-pointer"
          >
            Langsung ke Web →
          </button>
        </div>
      </div>

      {/* Soft Script Greeting below "Hasya" firework during finale */}
      {phase === "finale" ? (
        <div
          className="animate-fade-up-bloom pointer-events-none fixed inset-x-0 bottom-[16vh] z-20 px-6 text-center"
          style={{ animationDelay: "1200ms" }}
        >
          <p className="font-script text-4xl text-amber-100 drop-shadow-[0_0_24px_rgba(255,190,140,0.8)] sm:text-6xl">
            Happy Birthday, {birthdayConfig.recipientName}! ✨
          </p>
        </div>
      ) : null}
    </section>
  );
}
