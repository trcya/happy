"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import confetti from "canvas-confetti";
import { Mic, MicOff, RotateCcw, Sparkles, Wind } from "lucide-react";
import { birthdayConfig } from "@/data/birthday";

const CANDLE_COUNT = 5;
const CANDLE_X = [108, 134, 160, 186, 212];
const CANDLE_COLORS = ["#FB7185", "#FBBF24", "#C084FC", "#F472B6", "#FB923C"];

export default function BirthdayCake() {
  const [litCandles, setLitCandles] = useState<boolean[]>(
    Array(CANDLE_COUNT).fill(true)
  );
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);

  const allBlownOut = litCandles.every((lit) => !lit);

  const triggerCelebration = () => {
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.6 },
      colors: ["#ff4d6d", "#ffd166", "#fbcfe8", "#c77dff", "#ffffff"],
    });
  };

  const stopMic = () => {
    cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setMicActive(false);
  };

  useEffect(() => {
    return () => stopMic();
  }, []);

  const blowCandle = (index: number) => {
    setLitCandles((prev) => {
      if (!prev[index]) return prev;
      const next = [...prev];
      next[index] = false;
      if (next.every((lit) => !lit)) {
        triggerCelebration();
        stopMic();
      }
      return next;
    });
  };

  const blowAllCandles = () => {
    if (allBlownOut) return;
    setLitCandles(Array(CANDLE_COUNT).fill(false));
    triggerCelebration();
    stopMic();
  };

  const relightCandles = () => {
    setLitCandles(Array(CANDLE_COUNT).fill(true));
  };

  const startMicBlow = async () => {
    if (micActive) {
      stopMic();
      return;
    }
    setMicError(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      let lastBlow = 0;
      const listen = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        const now = performance.now();

        if (avg > 42 && now - lastBlow > 220) {
          lastBlow = now;
          setLitCandles((prev) => {
            const litIndices = prev
              .map((lit, idx) => (lit ? idx : -1))
              .filter((idx) => idx !== -1);
            if (litIndices.length === 0) return prev;
            const pick =
              litIndices[Math.floor(Math.random() * litIndices.length)];
            const next = [...prev];
            next[pick] = false;
            if (next.every((lit) => !lit)) {
              triggerCelebration();
              stopMic();
            }
            return next;
          });
        }
        rafRef.current = requestAnimationFrame(listen);
      };
      rafRef.current = requestAnimationFrame(listen);
    } catch {
      setMicError(true);
      stopMic();
    }
  };

  const openGiftBox = () => {
    if (giftOpened) return;
    setGiftOpened(true);
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.75 },
      colors: ["#ff4d6d", "#ffd166", "#fbcfe8", "#ffffff"],
    });
  };

  return (
    <section
      id="cake"
      className="mx-auto w-full max-w-4xl px-6 py-8 sm:py-12 text-center"
    >
      {/* Dramatic Cozy Night-Party Cake Stage */}
      <div className="relative overflow-hidden rounded-[2rem] border border-rose-300/30 bg-[radial-gradient(circle_at_50%_20%,#4a0e36_0%,#26061b_60%,#12020d_100%)] p-8 text-white shadow-2xl shadow-rose-950/30 sm:p-12">
        {/* Warm candlelight glow behind cake */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl transition-opacity duration-700 ${
            allBlownOut ? "bg-rose-400/15 opacity-40" : "bg-amber-300/30 opacity-100"
          }`}
        />

        <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-rose-300/30 bg-white/10 px-4 py-1 text-xs font-semibold text-rose-200 backdrop-blur-xs">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          Make a Wish, {birthdayConfig.recipientName}
        </span>

        <h2 className="font-script relative z-10 mt-3 text-5xl text-white drop-shadow-[0_4px_20px_rgba(255,180,220,0.4)] sm:text-7xl">
          Happy {birthdayConfig.age}th Birthday!
        </h2>
        <p className="relative z-10 mx-auto mt-2 max-w-md text-xs leading-relaxed text-rose-100/80 sm:text-sm">
          Buat satu harapan terbaikmu, lalu klik lilinnya, tekan tombol tiup,
          atau tiup langsung lewat mikrofon!
        </p>

        {/* Illustrated 3-Tier Kawaii Birthday Cake SVG */}
        <div className="relative z-10 mx-auto mt-6 w-full max-w-xs select-none">
          <svg
            viewBox="0 0 320 260"
            className="w-full drop-shadow-[0_18px_30px_rgba(0,0,0,0.5)]"
          >
            {/* Cake Stand */}
            <ellipse cx="160" cy="242" rx="92" ry="10" fill="#FCE7F3" />
            <rect x="144" y="218" width="32" height="24" rx="4" fill="#FBCFE8" />
            <ellipse cx="160" cy="218" rx="116" ry="14" fill="#FFF1F2" />

            {/* Bottom Tier */}
            <rect
              x="64"
              y="162"
              width="192"
              height="56"
              rx="14"
              fill="#FB7185"
            />
            {/* Bottom Tier Frosting Drips */}
            <path
              d="M64 174 Q78 192 92 174 Q106 196 120 174 Q134 190 148 174 Q162 195 176 174 Q190 190 204 174 Q218 194 232 174 Q244 188 256 174 L256 162 L64 162 Z"
              fill="#FFF1F2"
            />
            {/* Bottom Tier Sprinkles */}
            <circle cx="95" cy="198" r="3" fill="#FDE68A" />
            <circle cx="130" cy="204" r="3" fill="#FBCFE8" />
            <circle cx="160" cy="196" r="3.5" fill="#FDE68A" />
            <circle cx="192" cy="203" r="3" fill="#E9D5FF" />
            <circle cx="225" cy="197" r="3" fill="#FDE68A" />

            {/* Top Tier */}
            <rect
              x="92"
              y="112"
              width="136"
              height="52"
              rx="12"
              fill="#F472B6"
            />
            {/* Top Tier Cream Drips */}
            <path
              d="M92 124 Q104 140 116 124 Q128 144 140 124 Q152 138 164 124 Q176 142 188 124 Q200 138 212 124 Q220 135 228 124 L228 112 L92 112 Z"
              fill="#FFFDFB"
            />
            {/* Strawberries on cake */}
            <circle cx="102" cy="112" r="6" fill="#E11D48" />
            <circle cx="218" cy="112" r="6" fill="#E11D48" />
            <circle cx="160" cy="162" r="5.5" fill="#E11D48" />

            {/* 5 Interactive Candles */}
            {CANDLE_X.map((cx, idx) => {
              const isLit = litCandles[idx];
              return (
                <g
                  key={idx}
                  onClick={() => blowCandle(idx)}
                  className="cursor-pointer"
                >
                  {/* Candle body */}
                  <rect
                    x={cx - 5}
                    y="72"
                    width="10"
                    height="40"
                    rx="3"
                    fill={CANDLE_COLORS[idx]}
                  />
                  {/* Diagonal stripe */}
                  <line
                    x1={cx - 5}
                    y1="84"
                    x2={cx + 5}
                    y2="78"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    opacity="0.7"
                  />
                  <line
                    x1={cx - 5}
                    y1="98"
                    x2={cx + 5}
                    y2="92"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    opacity="0.7"
                  />
                  {/* Wick */}
                  <line
                    x1={cx}
                    y1="65"
                    x2={cx}
                    y2="72"
                    stroke="#FEF3C7"
                    strokeWidth="2"
                  />

                  {/* Flame or Smoke */}
                  {isLit ? (
                    <g className="animate-flicker" style={{ transformOrigin: `${cx}px 62px` }}>
                      <ellipse
                        cx={cx}
                        cy="54"
                        rx="7"
                        ry="12"
                        fill="#FBBF24"
                        opacity="0.95"
                      />
                      <ellipse cx={cx} cy="56" rx="3.5" ry="7" fill="#FEF9C3" />
                    </g>
                  ) : (
                    <text
                      x={cx}
                      y="58"
                      textAnchor="middle"
                      fontSize="14"
                      fill="#FDA4AF"
                      opacity="0.65"
                    >
                      ~
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Action Controls */}
        <div className="relative z-10 mt-4">
          {!allBlownOut ? (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={blowAllCandles}
                className="inline-flex items-center gap-2 rounded-full bg-rose-500 px-6 py-3 text-xs font-semibold text-white shadow-lg shadow-rose-500/40 transition hover:bg-rose-400 active:scale-95 cursor-pointer sm:text-sm"
              >
                <Wind className="h-4 w-4" />
                Tiup Semua Lilin 🕯️
              </button>

              <button
                type="button"
                onClick={startMicBlow}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs font-semibold transition active:scale-95 cursor-pointer sm:text-sm ${
                  micActive
                    ? "border-amber-300 bg-amber-400/20 text-amber-200 animate-pulse"
                    : "border-white/25 bg-white/10 text-rose-100 hover:bg-white/20"
                }`}
              >
                {micActive ? (
                  <>
                    <Mic className="h-4 w-4" />
                    Tiup ke Mic Sekarang!
                  </>
                ) : (
                  <>
                    <MicOff className="h-4 w-4" />
                    Tiup Pakai Mic 🎤
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="animate-fade-up-bloom mx-auto max-w-lg space-y-4 rounded-2xl border border-rose-300/30 bg-white/10 p-6 backdrop-blur-md">
              <p className="font-script text-3xl text-amber-200">
                Make a Wish ✨
              </p>
              <p className="text-sm leading-relaxed text-rose-100 sm:text-base">
                {birthdayConfig.cake.wishMessage}
              </p>
              <button
                type="button"
                onClick={relightCandles}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Nyalakan Lilin Lagi
              </button>
            </div>
          )}

          {micError ? (
            <p className="mt-3 text-xs text-rose-300">
              Izin mikrofon tidak aktif—klik langsung lilinnya atau tekan tombol
              Tiup Semua Lilin ya!
            </p>
          ) : null}
        </div>
      </div>

      {/* Interactive Unboxable Special Package */}
      <div className="mt-10">
        {!giftOpened ? (
          <button
            type="button"
            onClick={openGiftBox}
            className="group mx-auto flex w-full max-w-md flex-col items-center rounded-[2rem] border-2 border-dashed border-rose-300 bg-gradient-to-br from-rose-50 via-white to-amber-50 p-8 shadow-xl shadow-rose-100/70 transition hover:-translate-y-1 hover:shadow-2xl cursor-pointer"
          >
            <div className="animate-boing relative h-28 w-28">
              <Image
                src="/icons/gitfbox.webp"
                alt="Special Gift Box"
                fill
                sizes="112px"
                className="object-contain drop-shadow-md"
              />
            </div>
            <p className="mt-4 font-serif text-xl font-bold text-[#3D2430]">
              Ada Paket Spesial untuk {birthdayConfig.recipientName} 🎀
            </p>
            <span className="mt-2 rounded-full bg-rose-500 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-rose-300/60 transition group-hover:bg-rose-600">
              Tap untuk Buka Pesan Kado ✨
            </span>
          </button>
        ) : (
          <div className="animate-fade-up-bloom mx-auto max-w-xl rounded-[2rem] border border-rose-200 bg-gradient-to-br from-rose-50 via-white to-amber-50/80 p-8 shadow-xl shadow-rose-100/70 sm:p-10">
            <div className="text-4xl">📦🤍</div>
            <h3 className="mt-3 font-serif text-2xl font-bold text-[#3D2430] sm:text-3xl">
              Paket Spesial Dalam Perjalanan ✨
            </h3>
            <p className="font-handwriting mt-3 text-2xl leading-relaxed text-[#4A2F3B] sm:text-3xl">
              “Tunggu surprise dari aku ya, aku udah ngirimin paket spesial
              untuk kamu. Semoga kamu suka!”
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-rose-500">
              — From {birthdayConfig.senderName} ✨
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
