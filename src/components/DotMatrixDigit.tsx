"use client";

// 5x7 dot-matrix patterns for digits 0-9, colon (:), and dash (-)
const PATTERNS: Record<string, number[][]> = {
  "0": [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 1, 1],
    [1, 0, 1, 0, 1],
    [1, 1, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  "1": [
    [0, 0, 1, 0, 0],
    [0, 1, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0],
  ],
  "2": [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [0, 0, 0, 0, 1],
    [0, 0, 1, 1, 0],
    [0, 1, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  "3": [
    [1, 1, 1, 1, 0],
    [0, 0, 0, 0, 1],
    [0, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 1],
    [0, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
  ],
  "4": [
    [0, 0, 0, 1, 0],
    [0, 0, 1, 1, 0],
    [0, 1, 0, 1, 0],
    [1, 0, 0, 1, 0],
    [1, 1, 1, 1, 1],
    [0, 0, 0, 1, 0],
    [0, 0, 0, 1, 0],
  ],
  "5": [
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 0],
    [0, 0, 0, 0, 1],
    [0, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  "6": [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  "7": [
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1],
    [0, 0, 0, 1, 0],
    [0, 0, 1, 0, 0],
    [0, 1, 0, 0, 0],
    [0, 1, 0, 0, 0],
    [0, 1, 0, 0, 0],
  ],
  "8": [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  "9": [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 1],
    [0, 0, 0, 0, 1],
    [0, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  "-": [
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ],
  ":": [
    [0, 0],
    [0, 0],
    [1, 1],
    [0, 0],
    [1, 1],
    [0, 0],
    [0, 0],
  ],
};

interface DotMatrixCharProps {
  char: string;
  dark?: boolean;
}

export function DotMatrixChar({ char, dark = false }: DotMatrixCharProps) {
  const grid = PATTERNS[char] ?? PATTERNS["-"];

  return (
    <div
      className="inline-flex flex-col gap-[3px] sm:gap-1"
      aria-hidden="true"
    >
      {grid.map((row, rIdx) => (
        <div key={rIdx} className="flex gap-[3px] sm:gap-1">
          {row.map((cell, cIdx) => (
            <span
              key={cIdx}
              className={`h-1.5 w-1.5 rounded-full transition-all duration-300 sm:h-2 sm:w-2 ${
                cell === 1
                  ? dark
                    ? "bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.9)]"
                    : "bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.7)]"
                  : dark
                    ? "bg-white/10"
                    : "bg-rose-200/35"
              }`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

interface DotMatrixValueProps {
  value: string;
  label: string;
  dark?: boolean;
}

export function DotMatrixValue({
  value,
  label,
  dark = false,
}: DotMatrixValueProps) {
  return (
    <div className="flex flex-col items-center px-2 py-2 sm:px-4 sm:py-3">
      <div className="flex items-center gap-2 sm:gap-2.5">
        {value.split("").map((ch, idx) => (
          <DotMatrixChar key={idx} char={ch} dark={dark} />
        ))}
      </div>
      <span
        className={`mt-3 text-[10px] font-semibold uppercase tracking-widest sm:text-xs ${
          dark ? "text-zinc-400" : "text-[#7A5766]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
