"use client";

import { useState } from "react-chartjs"
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function SirenTest() {
  const [status, setStatus] = useState("");

  const playSiren = async () => {
    setStatus("Fetching siren...");

    // ❗ MUST be the file path inside the bucket, not the full URL
    const filePath = "firetruck-siren-ringtone.mp3";

    const { data, error } = await supabase.storage
      .from("assets") // bucket name
      .createSignedUrl(filePath, 60); // 60 seconds

    if (error) {
      console.error("Signed URL error:", error);
      setStatus("❌ Failed to fetch siren file");
      return;
    }

    try {
      const audio = new Audio(data.signedUrl);
      await audio.play();
      setStatus("🔊 Siren playing...");
    } catch (err) {
      console.error("Audio error:", err);
      setStatus("❌ Failed to play siren");
    }
  };

  return (
    <div className="p-6 text-center">
      <button
        onClick={playSiren}
        className="px-6 py-3 bg-red-600 text-white rounded shadow hover:bg-red-700"
      >
        Test Siren (Supabase Storage)
      </button>

      {status && <p className="mt-4 font-semibold">{status}</p>}
    </div>
  );
}