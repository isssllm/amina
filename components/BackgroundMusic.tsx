"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const TRACK_URL = "/audio/konil-tolkyny.mp3";
const DEFAULT_VOLUME = 0.45;

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const manualOverrideRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const startPlayback = useCallback(async (fromButton = false) => {
    const audio = audioRef.current;
    if (!audio) return false;

    audio.volume = DEFAULT_VOLUME;
    try {
      await audio.play();
      setPlaying(true);
      setHasStarted(true);
      setUnavailable(false);
      if (fromButton) manualOverrideRef.current = true;
      return true;
    } catch (error) {
      // Autoplay restriction before user interaction is expected in modern browsers.
      const isAutoplayBlock =
        error instanceof DOMException && error.name === "NotAllowedError";
      if (!isAutoplayBlock) {
        console.warn("Background music could not start:", error);
      }
      setPlaying(false);
      return false;
    }
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    manualOverrideRef.current = true;

    if (audio.paused) {
      void startPlayback(true);
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = DEFAULT_VOLUME;

    let cleanedUp = false;

    const removeGestureListeners = () => {
      document.removeEventListener("pointerdown", handleFirstGesture);
      document.removeEventListener("click", handleFirstGesture);
      document.removeEventListener("keydown", handleFirstGesture);
      document.removeEventListener("touchstart", handleFirstGesture);
    };

    const handleFirstGesture = (event: Event) => {
      if (cleanedUp || manualOverrideRef.current) {
        removeGestureListeners();
        return;
      }
      const target = event.target;
      if (target instanceof Element && target.closest(".sound-toggle")) {
        return;
      }
      void startPlayback(false).then((started) => {
        if (started) removeGestureListeners();
      });
    };

    // Try immediate autoplay first; if blocked by browser policy, start on the first user gesture.
    void startPlayback(false).then((started) => {
      if (!started && !cleanedUp && !manualOverrideRef.current) {
        document.addEventListener("pointerdown", handleFirstGesture, { passive: true });
        document.addEventListener("click", handleFirstGesture, { passive: true });
        document.addEventListener("keydown", handleFirstGesture);
        document.addEventListener("touchstart", handleFirstGesture, { passive: true });
      }
    });

    return () => {
      cleanedUp = true;
      removeGestureListeners();
    };
  }, [startPlayback]);

  const label = unavailable
    ? "AUDIO UNAVAILABLE"
    : playing
      ? "SOUND ON"
      : hasStarted
        ? "SOUND OFF"
        : "PLAY MUSIC";

  return (
    <>
      <audio
        ref={audioRef}
        src={TRACK_URL}
        loop
        playsInline
        preload="auto"
        onPlay={() => {
          setPlaying(true);
          setHasStarted(true);
          setUnavailable(false);
        }}
        onPause={() => setPlaying(false)}
        onError={() => {
          setUnavailable(true);
          setPlaying(false);
        }}
      />
      <button
        type="button"
        className={`sound-toggle${playing ? " sound-toggle-playing" : ""}`}
        onClick={toggle}
        aria-label={playing ? "Выключить фоновую музыку" : "Включить фоновую музыку"}
        title={
          unavailable
            ? "Не удалось загрузить аудио"
            : playing
              ? "Выключить музыку"
              : "Включить фоновую музыку (Көңіл толқыны)"
        }
      >
        {playing ? <Volume2 size={15} /> : <VolumeX size={15} />}
        <span>{label}</span>
      </button>
    </>
  );
}
