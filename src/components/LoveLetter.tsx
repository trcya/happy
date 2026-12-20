"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import confetti from "canvas-confetti";
import { Heart, MessageCircleHeart } from "lucide-react";
import { birthdayConfig } from "@/data/birthday";

export default function LoveLetter() {
  const letterRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [hasFinished, setHasFinished] = useState(false);
  const [answer, setAnswer] = useState<"yes" | "think" | null>(null);

  // Combine greeting, paragraphs, closing, and signature into one continuous letter
  const segments = useMemo(() => {
    const items: Array<{ text: string; isHeading?: boolean; isSignature?: boolean }> =
      [
        { text: birthdayConfig.loveLetter.greeting, isHeading: true },
        ...birthdayConfig.loveLetter.paragraphs.map((p) => ({ text: p })),
        { text: birthdayConfig.loveLetter.closing },
        { text: birthdayConfig.loveLetter.signature, isSignature: true },
      ];

    let offset = 0;
    return items.map((item) => {
      const start = offset;
      const end = offset + item.text.length;
      offset = end;
      return { ...item, start, end };
    });
  }, []);

  const totalChars = segments[segments.length - 1]?.end ?? 1;

  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.45 },
        colors: ["#f43f5e", "#fb7185", "#fda4af", "#fde68a", "#fbcfe8"],
      });
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const vh = window.innerHeight || 800;
      const totalScrollable = Math.max(
        200,
        document.documentElement.scrollHeight - vh
      );
      // Finish typing at ~82% of total scroll so the full letter + "- David" is always visible
      const raw = window.scrollY / (totalScrollable * 0.82);
      const next = Math.max(0.05, Math.min(1, raw));
      setProgress(next);
      if (next >= 0.98) {
        setHasFinished(true);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const visibleGlobalChars = hasFinished
    ? totalChars
    : Math.floor(progress * totalChars);

  const handleAnswerYes = () => {
    setAnswer("yes");
    confetti({
      particleCount: 90,
      angle: 60,
      spread: 65,
      origin: { x: 0, y: 0.78 },
      colors: ["#f43f5e", "#fb7185", "#fda4af", "#fde68a", "#ffffff"],
    });
    confetti({
      particleCount: 90,
      angle: 120,
      spread: 65,
      origin: { x: 1, y: 0.78 },
      colors: ["#f43f5e", "#fb7185", "#fda4af", "#fde68a", "#ffffff"],
    });
  };

  const buildWhatsappUrl = (message: string) => {
    const cleanPhone = birthdayConfig.confession.whatsappNumber.replace(
      /\D/g,
      ""
    );
    const encoded = encodeURIComponent(message);
    return cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  };

  return (
    <section
      id="letter"
      className="mx-auto w-full max-w-3xl px-6 pt-6 pb-24"
    >
      {/* Top Row: Photo with Party Hat & Balloons + HAPPY BIRTHDAY */}
      <div className="animate-fade-up-bloom flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10">
        <div className="relative w-52 shrink-0 sm:w-60">
          {/* Balloon stickers floating around her Polaroid frame */}
          <div className="animate-float-slow pointer-events-none absolute -top-6 -left-10 z-20 h-20 w-14 -rotate-12 sm:h-24 sm:w-16">
            <Image
              src="/icons/Ballon.webp"
              alt=""
              fill
              sizes="64px"
              className="object-contain drop-shadow-md"
            />
          </div>
          <div
            className="animate-float-slow pointer-events-none absolute top-14 -left-12 z-20 h-16 w-12 -rotate-6 sm:h-20 sm:w-14"
            style={{ animationDelay: "0.8s" }}
          >
            <Image
              src="/icons/ballon2.webp"
              alt=""
              fill
              sizes="56px"
              className="object-contain drop-shadow-md"
            />
          </div>
          <div
            className="animate-float-slow pointer-events-none absolute -top-5 -right-10 z-20 h-20 w-14 rotate-12 sm:h-24 sm:w-16"
            style={{ animationDelay: "0.4s" }}
          >
            <Image
              src="/icons/ballon2.webp"
              alt=""
              fill
              sizes="64px"
              className="object-contain drop-shadow-md"
            />
          </div>
          <div
            className="animate-float-slow pointer-events-none absolute top-16 -right-11 z-20 h-16 w-12 rotate-6 sm:h-20 sm:w-14"
            style={{ animationDelay: "1.2s" }}
          >
            <Image
              src="/icons/Ballon.webp"
              alt=""
              fill
              sizes="56px"
              className="object-contain drop-shadow-md"
            />
          </div>

          {/* Photo Frame around Hasya */}
          <div className="relative -rotate-2 rounded-2xl border border-rose-200/80 bg-white p-3 pb-7 shadow-xl shadow-rose-200/60">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-gradient-to-b from-rose-100 via-pink-50 to-amber-50">
              <Image
                src="/icons/hasya.png"
                alt={birthdayConfig.recipientName}
                fill
                priority
                sizes="(max-width: 640px) 208px, 240px"
                className="object-contain object-bottom pt-4 drop-shadow-[0_10px_18px_rgba(61,36,48,0.16)]"
              />
            </div>

            <p className="font-handwriting mt-2 text-center text-xl font-bold text-rose-500">
              {birthdayConfig.recipientName} ♡
            </p>

            {/* Tilted party hat resting snugly on top-left of her hijab */}
            <div className="animate-boing pointer-events-none absolute top-[7%] left-[37%] z-10 h-14 w-14 -rotate-[20deg] sm:top-[8%] sm:left-[38%] sm:h-16 sm:w-16">
              <Image
                src="/icons/topi.webp"
                alt="Birthday Hat"
                fill
                sizes="(max-width: 640px) 56px, 64px"
                className="object-contain drop-shadow-[0_6px_12px_rgba(61,36,48,0.2)]"
              />
            </div>
          </div>
        </div>

        <h2 className="font-handwriting text-center text-6xl font-bold leading-[0.95] tracking-wide text-rose-600 sm:text-left sm:text-7xl">
          HAPPY
          <br />
          BIRTHDAY
        </h2>
      </div>

      {/* Continuous Scroll-Driven Typewriter Letter (fixed height prevents flicker) */}
      <div
        ref={letterRef}
        className="mt-12 space-y-8 text-left sm:mt-14 sm:px-4"
      >
        {segments.map((seg, idx) => {
          const localCount = Math.max(
            0,
            Math.min(seg.text.length, visibleGlobalChars - seg.start)
          );

          const solidPart = seg.text.slice(0, Math.max(0, localCount - 5));
          const fadingPart = seg.text.slice(
            Math.max(0, localCount - 5),
            localCount
          );
          const isCurrentlyTyping =
            visibleGlobalChars >= seg.start && visibleGlobalChars < seg.end;

          const textClass = `font-handwriting leading-relaxed ${
            seg.isHeading || seg.isSignature
              ? "text-3xl font-bold text-rose-600 sm:text-4xl"
              : "text-2xl text-[#3D2430] sm:text-3xl"
          }`;

          return (
            <div key={idx} className="relative">
              {/* Invisible full text reserves exact height so scrolling never jumps or flickers */}
              <p aria-hidden="true" className={`${textClass} invisible select-none`}>
                {seg.text}
              </p>

              {/* Visible typed text */}
              {localCount > 0 ? (
                <p className={`${textClass} absolute inset-0`}>
                  <span>{solidPart}</span>
                  <span className="opacity-65">{fadingPart}</span>
                  {isCurrentlyTyping ? (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-[0.9em] w-[2px] bg-rose-500 align-middle"
                    />
                  ) : null}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Confession Answer Section (appears once letter finishes typing) */}
      {hasFinished ? (
        <div className="animate-fade-up-bloom mx-auto mt-14 max-w-xl rounded-3xl border border-rose-200/80 bg-white/90 p-7 text-center shadow-xl shadow-rose-100/70 backdrop-blur-xs sm:p-9">
          {answer === null ? (
            <>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-500">
                <Heart className="h-6 w-6 fill-rose-500" />
              </div>
              <p className="font-handwriting mt-4 text-3xl font-bold leading-snug text-[#3D2430] sm:text-4xl">
                {birthdayConfig.confession.question}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleAnswerYes}
                  className="rounded-full bg-rose-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-300/60 transition hover:bg-rose-600 active:scale-95 cursor-pointer"
                >
                  {birthdayConfig.confession.yesLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setAnswer("think")}
                  className="rounded-full border border-rose-200 bg-white px-6 py-3 text-sm font-semibold text-[#6E4B5B] transition hover:border-rose-300 hover:bg-rose-50 active:scale-95 cursor-pointer"
                >
                  {birthdayConfig.confession.thinkLabel}
                </button>
              </div>
            </>
          ) : answer === "yes" ? (
            <div className="animate-fade-up-bloom">
              <div className="text-4xl">🤍✨</div>
              <h3 className="mt-3 font-serif text-2xl font-bold text-rose-600 sm:text-3xl">
                {birthdayConfig.confession.yesTitle}
              </h3>
              <p className="font-handwriting mt-3 text-2xl leading-relaxed text-[#4A2F3B] sm:text-3xl">
                “{birthdayConfig.confession.yesMessage}”
              </p>
              <a
                href={buildWhatsappUrl(
                  birthdayConfig.confession.yesWhatsappText
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-600 active:scale-95"
              >
                <MessageCircleHeart className="h-4 w-4" />
                Kirim Jawaban ke WhatsApp {birthdayConfig.senderName}
              </a>
            </div>
          ) : (
            <div className="animate-fade-up-bloom">
              <div className="text-4xl">🌷</div>
              <h3 className="mt-3 font-serif text-2xl font-bold text-[#3D2430] sm:text-3xl">
                {birthdayConfig.confession.thinkTitle}
              </h3>
              <p className="font-handwriting mt-3 text-2xl leading-relaxed text-[#4A2F3B] sm:text-3xl">
                “{birthdayConfig.confession.thinkMessage}”
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildWhatsappUrl(
                    birthdayConfig.confession.thinkWhatsappText
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-rose-500 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-rose-300/60 transition hover:bg-rose-600 active:scale-95 sm:text-sm"
                >
                  <MessageCircleHeart className="h-4 w-4" />
                  Kirim Pesan ke {birthdayConfig.senderName}
                </a>
                <button
                  type="button"
                  onClick={() => setAnswer(null)}
                  className="rounded-full border border-rose-200 bg-white px-5 py-2.5 text-xs font-semibold text-[#6E4B5B] transition hover:bg-rose-50 cursor-pointer sm:text-sm"
                >
                  Kembali ke Pilihan
                </button>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </section>
  );
}
