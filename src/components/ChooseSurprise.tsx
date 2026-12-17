"use client";

import Image from "next/image";

export type SurpriseSection = "memories" | "letter" | "quiz" | "cake";

interface SurpriseChoice {
  id: SurpriseSection;
  label: string;
  image: string;
  imageClass?: string;
}

const CHOICES: SurpriseChoice[] = [
  {
    id: "memories",
    label: "Memories",
    image: "/icons/camera.webp",
  },
  {
    id: "letter",
    label: "Letter",
    image: "/icons/kop-surat.webp",
  },
  {
    id: "quiz",
    label: "Mini Game",
    image: "/icons/gameconsole.png",
  },
  {
    id: "cake",
    label: "Gift",
    image: "/icons/gitfbox.webp",
    imageClass: "-translate-x-2.5",
  },
];

interface ChooseSurpriseProps {
  onSelect: (section: SurpriseSection) => void;
}

export default function ChooseSurprise({ onSelect }: ChooseSurpriseProps) {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_78%_52%,#ff1493_0%,#a60d63_38%,#3a0628_76%,#14020f_100%)] px-6 py-16 text-center">
      {/* Subtle ambient vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(255,210,160,0.12),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center">
        <h1 className="animate-fade-up-bloom font-script text-6xl text-white drop-shadow-[0_4px_24px_rgba(255,180,220,0.45)] sm:text-8xl">
          Choose the Surprise
        </h1>

        <div className="mt-12 grid w-full grid-cols-2 gap-x-6 gap-y-12 sm:mt-16 sm:grid-cols-4 sm:gap-x-8">
          {CHOICES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              style={{ animationDelay: `${140 + idx * 110}ms` }}
              className="animate-fade-up-bloom group flex flex-col items-center cursor-pointer focus:outline-none"
            >
              {/* Warm golden starburst glow behind large bouncy icon */}
              <div
                className="animate-boing relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56 lg:h-72 lg:w-72"
                style={{ animationDelay: `${idx * 0.35}s` }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,220,145,0.72)_0%,rgba(255,175,95,0.28)_42%,transparent_72%)] blur-md transition duration-300 group-hover:scale-110 group-hover:opacity-100"
                />
                <div
                  className={`relative h-40 w-40 transition duration-300 group-hover:-translate-y-2 group-hover:scale-110 sm:h-52 sm:w-52 lg:h-64 lg:w-64 ${
                    item.imageClass ?? ""
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.label}
                    fill
                    sizes="(max-width: 640px) 160px, (max-width: 1024px) 208px, 256px"
                    className="object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.5)]"
                  />
                </div>
              </div>

              <span className="font-script mt-3 border-b-2 border-white/85 px-2 pb-0.5 text-3xl text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] transition group-hover:border-amber-200 group-hover:text-amber-100 sm:text-4xl lg:text-5xl">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
