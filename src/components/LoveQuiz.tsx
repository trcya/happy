"use client";

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { RotateCcw, Sparkles } from "lucide-react";
import { birthdayConfig } from "@/data/birthday";

type BottleStage = "idle" | "shaking" | "emerging" | "opened";

const SCROLL_STYLES = [
  { x: 56, y: 158, rot: -16, fill: "#FEF3C7", ribbon: "#F43F5E" },
  { x: 98, y: 160, rot: 15, fill: "#FCE7F3", ribbon: "#EC4899" },
  { x: 77, y: 142, rot: -5, fill: "#FFEDD5", ribbon: "#FB7185" },
  { x: 64, y: 180, rot: 11, fill: "#F3E8FF", ribbon: "#A855F7" },
  { x: 105, y: 182, rot: -12, fill: "#FFE4E6", ribbon: "#E11D48" },
  { x: 84, y: 174, rot: 4, fill: "#FEF9C3", ribbon: "#F59E0B" },
];

export default function LoveQuiz() {
  const wishes = birthdayConfig.wishes;
  const [stage, setStage] = useState<BottleStage>("idle");
  const [wishIndex, setWishIndex] = useState(0);
  const [openedIndices, setOpenedIndices] = useState<number[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const currentWish = wishes[wishIndex];

  const pullRandomWish = () => {
    if (stage === "shaking" || stage === "emerging") return;

    clearTimers();

    // Pick a random unopened wish (or any other wish if all have been opened)
    const unopened = wishes
      .map((_, i) => i)
      .filter((i) => !openedIndices.includes(i));
    const pool =
      unopened.length > 0
        ? unopened
        : wishes.map((_, i) => i).filter((i) => i !== wishIndex);

    const randomIdx =
      pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : 0;

    setWishIndex(randomIdx);
    setStage("shaking");

    const t1 = setTimeout(() => {
      setStage("emerging");
    }, 700);

    const t2 = setTimeout(() => {
      setStage("opened");
      setOpenedIndices((prev) =>
        prev.includes(randomIdx) ? prev : [...prev, randomIdx]
      );
      confetti({
        particleCount: 50,
        spread: 65,
        origin: { y: 0.6 },
        colors: ["#f43f5e", "#fb7185", "#fde68a", "#fbcfe8", "#c084fc"],
      });
    }, 1650);

    timersRef.current = [t1, t2];
  };

  const resetBottle = () => {
    clearTimers();
    setStage("idle");
    setWishIndex(0);
    setOpenedIndices([]);
  };

  const remainingIndices = wishes
    .map((_, i) => i)
    .filter((i) => !openedIndices.includes(i));
  const visibleInBottle =
    remainingIndices.length > 0 ? remainingIndices : wishes.map((_, i) => i);

  return (
    <section id="quiz" className="mx-auto w-full max-w-4xl px-6 py-12 sm:py-16">
      <div className="rounded-3xl border border-rose-200/70 bg-white/85 p-8 text-center shadow-xl shadow-rose-100/60 backdrop-blur-sm sm:p-12">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold text-rose-700">
          <Sparkles className="h-3.5 w-3.5" />
          Wishes in a Bottle
        </span>

        <h2 className="mt-4 font-serif text-3xl font-bold text-[#3D2430] sm:text-4xl">
          Botol Harapan untuk {birthdayConfig.recipientName}
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[#7A5766] sm:text-base">
          Klik botolnya untuk mengocok dan mengeluarkan satu surat harapan secara
          acak ✨
        </p>

        {/* Interactive Bottle Stage */}
        <div className="relative mx-auto mt-14 flex min-h-[300px] max-w-md flex-col items-center justify-end pb-4">
          {/* Clickable Pastel Glass Bottle */}
          <button
            type="button"
            onClick={pullRandomWish}
            aria-label="Kocok botol untuk ambil wish"
            className={`group relative cursor-pointer focus:outline-none transition-transform duration-300 ${
              stage === "shaking"
                ? "animate-bottle-shake"
                : "hover:-translate-y-1.5 hover:scale-105"
            }`}
          >
            <svg
              viewBox="0 0 180 230"
              className="h-60 w-48 overflow-visible drop-shadow-[0_14px_24px_rgba(244,63,94,0.18)]"
            >
              {/* Cork Stopper (pops aside when emerging) */}
              <g
                className={`transition-transform duration-300 ${
                  stage === "emerging" || stage === "opened"
                    ? "-translate-y-7 translate-x-5 rotate-12 opacity-80"
                    : "translate-y-0"
                }`}
              >
                <path
                  d="M72 14 L108 14 L104 38 L76 38 Z"
                  fill="#D99B66"
                  stroke="#5C3A47"
                  strokeWidth="2.5"
                />
                <ellipse
                  cx="90"
                  cy="14"
                  rx="18"
                  ry="4"
                  fill="#EBB484"
                  stroke="#5C3A47"
                  strokeWidth="2"
                />
              </g>

              {/* Back Glass Body */}
              <path
                d="M74 46 L74 72 Q74 86 52 98 Q32 110 32 138 L32 192 Q32 216 58 216 L122 216 Q148 216 148 192 L148 138 Q148 110 128 98 Q106 86 106 72 L106 46 Z"
                fill="url(#bottleGlass)"
                stroke="#5C3A47"
                strokeWidth="3"
              />

              {/* Clear Rolled Letters/Scrolls inside the bottle with distinct icons */}
              {visibleInBottle.map((wIdx) => {
                const pos = SCROLL_STYLES[wIdx % SCROLL_STYLES.length];
                const wishItem = wishes[wIdx];
                return (
                  <g
                    key={wIdx}
                    transform={`translate(${pos.x}, ${pos.y}) rotate(${pos.rot})`}
                  >
                    <g
                      className={
                        stage === "shaking" ? "animate-wish-tumble" : ""
                      }
                      style={{
                        animationDelay: `${(wIdx % 4) * 70}ms`,
                      }}
                    >
                      <rect
                        x="-13"
                        y="-21"
                        width="26"
                        height="6"
                        rx="3"
                        fill={pos.fill}
                        stroke="#5C3A47"
                        strokeWidth="1.8"
                      />
                      <rect
                        x="-11"
                        y="-16"
                        width="22"
                        height="32"
                        rx="3"
                        fill={pos.fill}
                        stroke="#5C3A47"
                        strokeWidth="2"
                      />
                      <rect
                        x="-11"
                        y="-3"
                        width="22"
                        height="6"
                        fill={pos.ribbon}
                        opacity="0.85"
                      />
                      <rect
                        x="-13"
                        y="15"
                        width="26"
                        height="6"
                        rx="3"
                        fill={pos.fill}
                        stroke="#5C3A47"
                        strokeWidth="1.8"
                      />
                      <text x="0" y="3" textAnchor="middle" fontSize="11">
                        {wishItem?.emoji}
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* Emerging scroll rising straight up from inside the bottle neck */}
              {stage === "emerging" && currentWish ? (
                <g transform="translate(90, 22)">
                  <g className="animate-wish-emerge">
                    <rect
                      x="-15"
                      y="-24"
                      width="30"
                      height="7"
                      rx="3.5"
                      fill="#FEF3C7"
                      stroke="#5C3A47"
                      strokeWidth="2"
                    />
                    <rect
                      x="-13"
                      y="-18"
                      width="26"
                      height="36"
                      rx="4"
                      fill="#FFFDFB"
                      stroke="#5C3A47"
                      strokeWidth="2.2"
                    />
                    <rect
                      x="-13"
                      y="-4"
                      width="26"
                      height="8"
                      fill="#F43F5E"
                      opacity="0.9"
                    />
                    <rect
                      x="-15"
                      y="17"
                      width="30"
                      height="7"
                      rx="3.5"
                      fill="#FEF3C7"
                      stroke="#5C3A47"
                      strokeWidth="2"
                    />
                    <text x="0" y="4" textAnchor="middle" fontSize="13">
                      {currentWish.emoji}
                    </text>
                  </g>
                </g>
              ) : null}

              {/* Front Bottle Neck Lip (drawn in front of rising scroll) */}
              <rect
                x="68"
                y="34"
                width="44"
                height="12"
                rx="6"
                fill="#FFE4EC"
                stroke="#5C3A47"
                strokeWidth="2.5"
              />

              {/* Glass Shine Highlights */}
              <path
                d="M46 134 Q46 116 62 106"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.85"
              />
              <line
                x1="46"
                y1="148"
                x2="46"
                y2="188"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.75"
              />

              <defs>
                <linearGradient id="bottleGlass" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFF5F8" stopOpacity="0.88" />
                  <stop offset="55%" stopColor="#FCE7F3" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#FBCFE8" stopOpacity="0.82" />
                </linearGradient>
              </defs>
            </svg>

            <span className="mt-2 inline-block rounded-full bg-rose-500 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-rose-300/60 transition group-hover:bg-rose-600">
              {stage === "idle"
                ? "Kocok Botol & Ambil Surat ✨"
                : stage === "opened"
                  ? "Kocok & Ambil Surat Acak Lagi 🎲"
                  : stage === "shaking"
                    ? "Mengocok Botol..."
                    : "Surat Keluar..."}
            </span>
          </button>
        </div>

        {/* Opened Wish Scroll Card */}
        {stage === "opened" && currentWish ? (
          <div className="animate-fade-up-bloom mx-auto mt-8 max-w-lg rounded-3xl border-2 border-amber-200/80 bg-gradient-to-br from-amber-50/90 via-[#FFFDFB] to-rose-50/90 p-7 shadow-lg shadow-rose-100/70 sm:p-9">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-3xl shadow-xs">
              {currentWish.emoji}
            </div>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-widest text-rose-500">
              Surat Terbuka ({openedIndices.length}/{wishes.length})
            </p>
            <h3 className="mt-1 font-serif text-2xl font-bold text-[#3D2430]">
              {currentWish.title}
            </h3>
            <p className="font-handwriting mt-3 text-2xl leading-relaxed text-[#4A2F3B] sm:text-3xl">
              “{currentWish.message}”
            </p>
          </div>
        ) : null}

        {openedIndices.length > 0 ? (
          <button
            type="button"
            onClick={resetBottle}
            className="mt-7 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A5766] hover:text-rose-600 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Isi Ulang Semua Surat
          </button>
        ) : null}
      </div>
    </section>
  );
}
