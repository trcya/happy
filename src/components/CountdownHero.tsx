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

interface CountdownHeroProps {
  timeLeft: TimeLeft | null;
  isFinalePlaying: boolean;
  onSkipCountdown: () => void;
  onGoToWeb: () => void;
}

export default function CountdownHero({
  timeLeft,
  isFinalePlaying,
  onSkipCountdown,
  onGoToWeb,
}: CountdownHeroProps) {
  const daysStr = timeLeft ? String(timeLeft.days).padStart(2, "0") : "--";
  const hoursStr = timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--";
  const minutesStr = timeLeft
    ? String(timeLeft.minutes).padStart(2, "0")
    : "--";
  const secondsStr = timeLeft
    ? String(timeLeft.seconds).padStart(2, "0")
    : "--";

  return (
    <section className="relative mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-16 text-center">
      {/* Fireworks with Hasya finale trigger */}
      <SymbolFireworks finaleTrigger={isFinalePlaying} />

      <div
        className={`relative z-10 flex flex-col items-center rounded-3xl px-8 py-6 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.72)_60%,transparent_100%)] transition-all duration-700 ease-out ${
          isFinalePlaying
            ? "pointer-events-none scale-95 opacity-0"
            : "scale-100 opacity-100"
        }`}
      >
        {/* Pure Black Dot-Matrix Countdown */}
        <div className="grid grid-cols-2 gap-6 sm:flex sm:items-center sm:justify-center sm:gap-4">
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

        {/* Plain Waiting Message */}
        <p className="mt-8 text-xs tracking-wide text-zinc-400 sm:text-sm">
          Tunggu sampai 22 Desember 00:00 waktu Selangor ya ✨
        </p>

        {/* 2 Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onSkipCountdown}
            className="rounded-full border border-rose-400/50 bg-rose-500/20 px-5 py-2.5 text-xs font-semibold text-rose-200 transition hover:border-rose-400 hover:bg-rose-500/35 active:scale-95 cursor-pointer"
          >
            Skip Countdown ✨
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
    </section>
  );
}
