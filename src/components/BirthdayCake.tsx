"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { Gift, RotateCcw, Sparkles, Wind } from "lucide-react";
import { birthdayConfig } from "@/data/birthday";

const CANDLE_COUNT = 5;

export default function BirthdayCake() {
  const [litCandles, setLitCandles] = useState<boolean[]>(
    Array(CANDLE_COUNT).fill(true)
  );
  const [claimedVouchers, setClaimedVouchers] = useState<string[]>([]);

  const allBlownOut = litCandles.every((lit) => !lit);

  const triggerPastelConfetti = () => {
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.65 },
      colors: ["#f43f5e", "#fb7185", "#fda4af", "#fde68a", "#fbcfe8"],
    });
  };

  const blowCandle = (index: number) => {
    if (!litCandles[index]) return;
    const next = [...litCandles];
    next[index] = false;
    setLitCandles(next);
    if (next.every((lit) => !lit)) {
      triggerPastelConfetti();
    }
  };

  const blowAllCandles = () => {
    if (allBlownOut) return;
    setLitCandles(Array(CANDLE_COUNT).fill(false));
    triggerPastelConfetti();
  };

  const relightCandles = () => {
    setLitCandles(Array(CANDLE_COUNT).fill(true));
  };

  const toggleVoucher = (id: string) => {
    setClaimedVouchers((prev) => {
      if (prev.includes(id)) return prev;
      confetti({
        particleCount: 40,
        spread: 55,
        origin: { y: 0.75 },
        colors: ["#f43f5e", "#fb7185", "#fde68a", "#fbcfe8"],
      });
      return [...prev, id];
    });
  };

  return (
    <section
      id="cake"
      className="relative mx-auto w-full max-w-4xl px-6 py-20 text-center"
    >
      <div className="rounded-3xl border border-rose-200/70 bg-white/80 p-8 shadow-xl shadow-rose-100/60 backdrop-blur-sm sm:p-12">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold text-rose-700">
          <Sparkles className="h-3.5 w-3.5" />
          Interactive Birthday Cake
        </span>

        <h2 className="mt-4 font-serif text-3xl font-bold text-[#3D2430] sm:text-4xl">
          {birthdayConfig.cake.sectionTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#7A5766] sm:text-base">
          {birthdayConfig.cake.sectionSubtitle}
        </p>

        {/* Cake Illustration */}
        <div className="mx-auto mt-12 flex max-w-xs flex-col items-center select-none">
          {/* Candles */}
          <div className="flex items-end justify-center gap-5 px-4">
            {litCandles.map((isLit, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => blowCandle(idx)}
                aria-label={`Candle ${idx + 1}`}
                className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
              >
                {/* Flame or smoke */}
                <div className="h-7 flex items-end justify-center">
                  {isLit ? (
                    <span className="animate-flicker block h-6 w-3.5 rounded-full bg-gradient-to-t from-amber-500 via-amber-300 to-yellow-100 shadow-[0_0_14px_rgba(251,191,36,0.9)]" />
                  ) : (
                    <span className="text-xs text-rose-300 opacity-80">~</span>
                  )}
                </div>
                {/* Wick */}
                <div className="h-2 w-0.5 bg-[#5C3A47]" />
                {/* Candle body */}
                <div className="h-11 w-3 rounded-t-sm bg-gradient-to-b from-rose-300 to-rose-400 shadow-sm transition group-hover:scale-105" />
              </button>
            ))}
          </div>

          {/* Top Cake Layer */}
          <div className="relative h-12 w-48 rounded-t-2xl border-b-4 border-rose-200 bg-gradient-to-b from-rose-100 to-pink-200 shadow-inner">
            <div className="absolute -bottom-2 left-2 right-2 flex justify-around">
              {[...Array(7)].map((_, i) => (
                <span
                  key={i}
                  className="h-3.5 w-3.5 rounded-full bg-white/90 shadow-xs"
                />
              ))}
            </div>
          </div>

          {/* Middle Cake Layer */}
          <div className="relative h-14 w-60 rounded-t-xl border-b-4 border-rose-300/70 bg-gradient-to-b from-pink-200 to-rose-300 shadow-md">
            <div className="flex h-full items-center justify-center">
              <span className="font-handwriting text-lg font-bold text-white drop-shadow-xs">
                Happy {birthdayConfig.age}th!
              </span>
            </div>
          </div>

          {/* Cake Plate */}
          <div className="h-3.5 w-72 rounded-full bg-gradient-to-r from-rose-100 via-white to-rose-100 shadow-md ring-1 ring-rose-200/80" />
        </div>

        {/* Action Button or Wish Reveal */}
        <div className="mt-10">
          {!allBlownOut ? (
            <button
              type="button"
              onClick={blowAllCandles}
              className="inline-flex items-center gap-2 rounded-full bg-rose-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-300/60 transition hover:bg-rose-600 active:scale-95 cursor-pointer"
            >
              <Wind className="h-4 w-4" />
              Tiup Semua Lilin 🕯️
            </button>
          ) : (
            <div className="mx-auto max-w-lg space-y-4 rounded-2xl border border-rose-200 bg-rose-50/80 p-6">
              <p className="font-serif text-lg font-semibold text-rose-700">
                Yay! Make a wish ✨
              </p>
              <p className="text-sm leading-relaxed text-[#5C3A47] sm:text-base">
                {birthdayConfig.cake.wishMessage}
              </p>
              <button
                type="button"
                onClick={relightCandles}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-300 bg-white px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Nyalakan Lilin Lagi
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Couple Date Gift Vouchers */}
      <div className="mt-10 rounded-3xl border border-rose-200/70 bg-white/80 p-8 shadow-xl shadow-rose-100/60 backdrop-blur-sm sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold text-rose-700">
          <Gift className="h-3.5 w-3.5" />
          Couple Date Vouchers
        </span>
        <h3 className="mt-3 font-serif text-2xl font-bold text-[#3D2430] sm:text-3xl">
          Kado Spesial untuk {birthdayConfig.recipientName} 🎁
        </h3>
        <p className="mt-2 text-sm text-[#7A5766]">
          Klik voucher di bawah untuk mengklaim hadiahmu—lalu screenshot & kirim
          ke {birthdayConfig.senderName} ya!
        </p>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {birthdayConfig.vouchers.map((voucher) => {
            const isClaimed = claimedVouchers.includes(voucher.id);
            return (
              <button
                key={voucher.id}
                type="button"
                onClick={() => toggleVoucher(voucher.id)}
                className={`flex flex-col items-center rounded-2xl border p-5 text-center transition cursor-pointer ${
                  isClaimed
                    ? "border-rose-500 bg-rose-50/90 ring-2 ring-rose-300"
                    : "border-rose-200 bg-white hover:-translate-y-0.5 hover:border-rose-400"
                }`}
              >
                <span className="text-3xl">{voucher.emoji}</span>
                <p className="mt-3 font-serif text-base font-bold text-[#3D2430]">
                  {voucher.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#7A5766]">
                  {voucher.description}
                </p>
                <span className="mt-4 inline-block rounded-full bg-rose-100 px-3 py-1 text-[11px] font-semibold text-rose-700">
                  {isClaimed ? "Claimed ✓" : "Klaim Voucher"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
