"use client";

import { useEffect, useState } from "react";

function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0",
  )}`;
}

export default function BookDuration({ audioLink }: { audioLink: string }) {
  const [duration, setDuration] = useState("");

  useEffect(() => {
    if (!audioLink) return;

    const audio = new Audio();

    const handleMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(formatDuration(audio.duration));
      }
    };

    audio.preload = "metadata";
    audio.addEventListener("loadedmetadata", handleMetadata);
    audio.src = audioLink;

    return () => {
      audio.removeEventListener("loadedmetadata", handleMetadata);
      audio.removeAttribute("src");
      audio.load();
    };
  }, [audioLink]);

  return duration || "--:--";
}
