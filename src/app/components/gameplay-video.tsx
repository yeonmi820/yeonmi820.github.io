import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import type { ProjectVideo } from "../projects";

interface GameplayVideoProps {
  video: ProjectVideo;
  className: string;
}

export function GameplayVideo({ video, className }: GameplayVideoProps) {
  const { language } = useLanguage();
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const player = ref.current;
    if (!player) return;

    if (!inView || reduceMotion) {
      player.pause();
      return;
    }

    // Native controls stay available if the browser blocks autoplay.
    player.play().catch(() => {});
  }, [inView, reduceMotion, video.src]);

  return (
    <video
      ref={ref}
      src={video.src}
      poster={video.poster}
      aria-label={video.label[language]}
      controls
      muted
      loop
      playsInline
      preload="none"
      className={`block w-full rounded-lg bg-muted ${className}`}
    />
  );
}
