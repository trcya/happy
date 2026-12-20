"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, RefreshCw, X } from "lucide-react";
import { birthdayConfig, MemoryItem } from "@/data/birthday";

export default function MemoryGallery() {
  const [selected, setSelected] = useState<MemoryItem | null>(null);
  const [tab, setTab] = useState<"all" | "hasya" | "roblox">("all");
  const [noteIdx, setNoteIdx] = useState(0);

  const reasons = birthdayConfig.couple.reasonsILoveYou;
  const hasyaPhotos = birthdayConfig.memories.filter(
    (m) => m.category === "hasya"
  );
  const robloxPhotos = birthdayConfig.memories.filter(
    (m) => m.category === "roblox"
  );

  return (
    <section id="memories" className="mx-auto w-full max-w-6xl px-6 py-10 sm:py-14">
      {/* Compact Header + Segmented Filter */}
      <div className="flex flex-col items-center justify-between gap-4 border-b border-rose-200/70 pb-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <h2 className="font-script text-5xl text-rose-600 sm:text-6xl">
            Our Memories
          </h2>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#7A5766]">
            <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
            <span>
              Special Moments for {birthdayConfig.recipientName} • from{" "}
              {birthdayConfig.senderName}
            </span>
          </p>
        </div>

        {/* Clean Segmented Control */}
        <div className="inline-flex rounded-full border border-rose-200 bg-white/90 p-1 shadow-xs">
          {[
            { id: "all" as const, label: "Semua" },
            { id: "hasya" as const, label: `${birthdayConfig.recipientName} 🤍` },
            { id: "roblox" as const, label: "Roblox 🎮" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === item.id
                  ? "bg-rose-500 text-white shadow-xs"
                  : "text-[#6E4B5B] hover:text-rose-600"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Section 1: Hasya Instax Strip (4-column neat portrait grid) */}
      {tab === "all" || tab === "hasya" ? (
        <div className="mt-10">
          <div className="mb-5 flex items-center gap-2">
            <span className="text-lg">🌸</span>
            <h3 className="font-serif text-xl font-bold text-[#3D2430]">
              {birthdayConfig.recipientName}&apos;s Gallery
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-6">
            {hasyaPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelected(photo)}
                className="group flex flex-col rounded-2xl border border-rose-100 bg-white p-2.5 pb-4 text-left shadow-md shadow-rose-100/60 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-rose-50">
                  {photo.image ? (
                    <Image
                      src={photo.image}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : null}
                </div>
                <p className="font-handwriting mt-3 px-1 text-center text-xl text-[#3D2430] sm:text-2xl">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* Section 2: Roblox Dates (3-column cute mini-window landscape grid) */}
      {tab === "all" || tab === "roblox" ? (
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-2">
            <span className="text-lg">🎮</span>
            <h3 className="font-serif text-xl font-bold text-[#3D2430]">
              Mabar Roblox Bareng
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {robloxPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelected(photo)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-rose-200/80 bg-white text-left shadow-md shadow-rose-100/60 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer"
              >
                {/* Cute pastel window title bar */}
                <div className="flex items-center justify-between border-b border-rose-100 bg-rose-50/80 px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-rose-400">
                    {photo.title}
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-rose-50">
                  {photo.image ? (
                    <Image
                      src={photo.image}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : null}
                </div>

                <div className="px-4 py-3.5">
                  <p className="font-handwriting text-xl text-[#3D2430] sm:text-2xl">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* Cute Sticky Note (Reasons I Love You) */}
      <div className="mx-auto mt-16 max-w-md">
        <button
          type="button"
          onClick={() => setNoteIdx((prev) => (prev + 1) % reasons.length)}
          className="group relative w-full -rotate-1 rounded-2xl border border-amber-200 bg-[#FFFBEB] p-6 text-center shadow-md shadow-amber-100/70 transition hover:rotate-0 hover:shadow-lg cursor-pointer"
        >
          {/* Washi tape */}
          <span className="mx-auto -mt-9 mb-3 block h-4 w-16 rounded-sm bg-rose-200/80" />
          <p className="font-handwriting text-2xl leading-snug text-[#3D2430]">
            “{reasons[noteIdx]}”
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-rose-500">
            <RefreshCw className="h-3 w-3 transition group-hover:rotate-90" />
            Tap untuk catatan lain ({noteIdx + 1}/{reasons.length})
          </span>
        </button>
      </div>

      {/* Clean Lightbox Modal (shows uncropped photo) */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl border border-rose-100 bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-600 transition hover:bg-rose-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative h-[55vh] max-h-[420px] w-full overflow-hidden rounded-2xl bg-rose-50/60">
              {selected.image ? (
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 512px"
                  className="object-contain"
                />
              ) : null}
            </div>

            <div className="mt-4 px-1 text-center">
              <h3 className="font-handwriting text-3xl font-bold text-rose-600">
                {selected.caption}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C3A47]">
                {selected.story}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
