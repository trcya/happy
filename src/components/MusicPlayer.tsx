"use client";

import { useEffect, useRef, useState } from "react";
import { Disc3, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { birthdayConfig } from "@/data/birthday";

// Soft music-box melody notes (Happy Birthday) in Hz and duration (seconds)
const MELODY: Array<[number, number]> = [
  [261.63, 0.35], // C4
  [261.63, 0.25], // C4
  [293.66, 0.55], // D4
  [261.63, 0.55], // C4
  [349.23, 0.55], // F4
  [329.63, 0.95], // E4
  [261.63, 0.35], // C4
  [261.63, 0.25], // C4
  [293.66, 0.55], // D4
  [261.63, 0.55], // C4
  [392.0, 0.55], // G4
  [349.23, 0.95], // F4
  [261.63, 0.35], // C4
  [261.63, 0.25], // C4
  [523.25, 0.55], // C5
  [440.0, 0.55], // A4
  [349.23, 0.55], // F4
  [329.63, 0.55], // E4
  [293.66, 0.95], // D4
  [466.16, 0.35], // Bb4
  [466.16, 0.25], // Bb4
  [440.0, 0.55], // A4
  [349.23, 0.55], // F4
  [392.0, 0.55], // G4
  [349.23, 1.15], // F4
];

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const noteIndexRef = useRef(0);
  const mutedRef = useRef(false);

  useEffect(() => {
    mutedRef.current = isMuted;
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const stopSynth = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const playNextNote = () => {
    const ctx = ctxRef.current;
    if (!ctx) return;

    const [freq, duration] = MELODY[noteIndexRef.current];
    noteIndexRef.current = (noteIndexRef.current + 1) % MELODY.length;

    if (!mutedRef.current) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration + 0.02);
    }

    timerRef.current = setTimeout(playNextNote, duration * 1000);
  };

  useEffect(() => {
    return () => {
      stopSynth();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const togglePlay = async () => {
    const customSrc = birthdayConfig.music.audioSrc;

    if (customSrc && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
      return;
    }

    // Built-in Web Audio API music-box fallback
    if (isPlaying) {
      stopSynth();
      setIsPlaying(false);
    } else {
      if (!ctxRef.current) {
        ctxRef.current = new AudioContext();
      }
      if (ctxRef.current.state === "suspended") {
        await ctxRef.current.resume();
      }
      setIsPlaying(true);
      playNextNote();
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {birthdayConfig.music.audioSrc ? (
        <audio
          ref={audioRef}
          src={birthdayConfig.music.audioSrc}
          loop
          preload="none"
        />
      ) : null}

      <div className="flex items-center gap-3 rounded-full border border-rose-200/80 bg-white/90 px-4 py-2.5 shadow-lg shadow-rose-200/50 backdrop-blur-md">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-full bg-rose-100 text-rose-600 ${
            isPlaying ? "animate-spin-slow" : ""
          }`}
        >
          <Disc3 className="h-5 w-5" />
        </div>

        <div className="hidden sm:block pr-1">
          <p className="text-xs font-semibold text-[#3D2430] leading-tight">
            {birthdayConfig.music.title}
          </p>
          <p className="text-[11px] text-[#7A5766]">
            {isPlaying ? "Playing ♪" : birthdayConfig.music.artist}
          </p>
        </div>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-500 text-white transition hover:bg-rose-600 active:scale-95 cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4 translate-x-[1px]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setIsMuted((prev) => !prev)}
          aria-label={isMuted ? "Unmute music" : "Mute music"}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#7A5766] transition hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
