"use client";

import { useEffect, useRef } from "react";

export default function AlertPlayer({ trigger }) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (trigger && audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.error("Audio playback failed:", err);
      });
    }
  }, [trigger]);

  return (
    <audio
      ref={audioRef}
      src="https://twbyxpuyjkinudrxnvlt.supabase.co/storage/v1/object/public/assets/firetruck-siren-ringtone.mp3"
      preload="auto"
    />
  );
}