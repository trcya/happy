"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Camera, ChevronRight, Heart, X } from "lucide-react";
import { birthdayConfig, MemoryItem } from "@/data/birthday";

interface TogetherTime {
  days: number;
  hours: number;
  minutes: number;
}

function getTogetherTime(): TogetherTime {
  const startMs = Date.parse(birthdayConfig.couple.anniversaryDate);
  const diff = Math.max(0, Date.now() - startMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, minutes };
}

export default function MemoryGallery() {
  const [selected, setSelected] = useState<MemoryItem | null>(null);
  const [filter, setFilter] = useState<"all" | "hasya" | "roblox">("all");
  const [together, setTogether] = useState<TogetherTime | null>(null);
  const [reasonIdx, setReasonIdx] = useState(0);

  const reasons = birthdayConfig.couple.reasonsILoveYou;
  const visibleMemories =
    filter === "all"
      ? birthdayConfig.memories
      : birthdayConfig.memories.filter((m) => m.category === filter);

  useEffect(() => {
    const update = () => setTogether(getTogetherTime());
    const init = setTimeout(update, 0);
    const timer = setInterval(update, 60000);
    return () => {
      clearTimeout(init);
      clearInterval(timer);
    };
  }, []);

  return (
    <section id="memories" className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold text-rose-700">
          <Camera className="h-3.5 w-3.5" />
          Polaroid Memories
        </span>
        <h2 className="mt-4 font-serif text-3xl font-bold text-[#3D2430] sm:text-4xl">
          Foto {birthdayConfig.recipientName} & Main Roblox Bareng
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#7A5766] sm:text-base">
          Kumpulan foto {birthdayConfig.recipientName} dan momen mabar Roblox
          bareng. Tinggal taruh foto kalian di folder{" "}
          <code className="rounded bg-rose-100 px-1.5 py-0.5 text-xs text-rose-700">
            public/images
          </code>{" "}
          lalu isi nama filenya di{" "}
          <code className="rounded bg-rose-100 px-1.5 py-0.5 text-xs text-rose-700">
            src/data/birthday.ts
          </code>
          .
        </p>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {[
            { id: "all" as const, label: "Semua" },
            { id: "hasya" as const, label: `Foto ${birthdayConfig.recipientName} 🤍` },
            { id: "roblox" as const, label: "Main Roblox Bareng 🎮" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                filter === tab.id
                  ? "bg-rose-500 text-white shadow-md shadow-rose-300/60"
                  : "border border-rose-200 bg-white/90 text-[#5C3A47] hover:bg-rose-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Couple Time Together Counter */}
      <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-rose-200/80 bg-white/85 px-6 py-5 text-center shadow-lg shadow-rose-100/60 backdrop-blur-xs">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-rose-500">
          <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
          {birthdayConfig.senderName} & {birthdayConfig.recipientName} Together
        </p>
        <div className="mt-3 flex items-center justify-center gap-6 sm:gap-10">
          <div>
            <p className="font-serif text-3xl font-bold tabular-nums text-[#3D2430] sm:text-4xl">
              {together ? together.days : "--"}
            </p>
            <p className="text-[11px] font-medium text-[#7A5766]">Hari</p>
          </div>
          <span className="text-rose-300">•</span>
          <div>
            <p className="font-serif text-3xl font-bold tabular-nums text-[#3D2430] sm:text-4xl">
              {together ? String(together.hours).padStart(2, "0") : "--"}
            </p>
            <p className="text-[11px] font-medium text-[#7A5766]">Jam</p>
          </div>
          <span className="text-rose-300">•</span>
          <div>
            <p className="font-serif text-3xl font-bold tabular-nums text-[#3D2430] sm:text-4xl">
              {together ? String(together.minutes).padStart(2, "0") : "--"}
            </p>
            <p className="text-[11px] font-medium text-[#7A5766]">Menit</p>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visibleMemories.map((memory) => (
          <button
            key={memory.id}
            type="button"
            onClick={() => setSelected(memory)}
            className={`group relative flex flex-col rounded-2xl border border-rose-100 bg-white p-3.5 pb-6 text-left shadow-lg shadow-rose-100/70 transition duration-300 hover:z-10 hover:rotate-0 hover:scale-105 cursor-pointer ${memory.rotation}`}
          >
            {/* Washi Tape Accent */}
            <span className="mx-auto -mt-6 mb-3 h-4 w-16 rounded-sm bg-rose-200/70 shadow-xs" />

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
              {memory.image ? (
                <Image
                  src={memory.image}
                  alt={memory.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div
                  className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${memory.gradient}`}
                >
                  <span className="text-4xl transition duration-300 group-hover:scale-110">
                    {memory.emoji}
                  </span>
                  <span className="mt-2 text-[11px] font-medium text-[#6E4B5B]/80">
                    {memory.date}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-4 px-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-rose-500">
                {memory.title}
              </p>
              <p className="font-handwriting mt-1 text-xl leading-snug text-[#3D2430]">
                {memory.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Interactive "Reasons I Love You" Deck */}
      <div className="mx-auto mt-16 max-w-xl rounded-3xl border border-rose-200/80 bg-gradient-to-br from-rose-50/90 via-white to-amber-50/70 p-8 text-center shadow-lg shadow-rose-100/60">
        <p className="text-xs font-semibold uppercase tracking-widest text-rose-500">
          Reason #{reasonIdx + 1} of {reasons.length}
        </p>
        <p className="font-handwriting mt-3 min-h-[4.5rem] text-2xl leading-relaxed text-[#3D2430] sm:text-3xl">
          “{reasons[reasonIdx]}”
        </p>
        <button
          type="button"
          onClick={() => setReasonIdx((prev) => (prev + 1) % reasons.length)}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-rose-300/60 transition hover:bg-rose-600 active:scale-95 cursor-pointer"
        >
          Alasan Berikutnya
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Lightbox Modal */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-rose-100 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-600 transition hover:bg-rose-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative mt-2 aspect-[4/3] w-full overflow-hidden rounded-2xl">
              {selected.image ? (
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  className="object-cover"
                />
              ) : (
                <div
                  className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${selected.gradient}`}
                >
                  <span className="text-5xl">{selected.emoji}</span>
                </div>
              )}
            </div>

            <div className="mt-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-rose-500">
                {selected.date} • {selected.title}
              </span>
              <h3 className="font-handwriting mt-1 text-2xl font-bold text-[#3D2430]">
                {selected.caption}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C3A47]">
                {selected.story}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
