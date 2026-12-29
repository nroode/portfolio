"use client";

import type { StaticImageData } from "next/image";

interface LoopingVideoProps {
  src: string;
  poster: StaticImageData;
  label: string;
}

export default function LoopingVideo({ src, poster, label }: LoopingVideoProps) {
  const observe = (video: HTMLVideoElement | null) => {
    if (!video) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
    observer.observe(video);

    return () => observer.disconnect();
  };

  return (
    <video
      ref={observe}
      aria-label={label}
      poster={poster.src}
      width={poster.width}
      height={poster.height}
      muted
      loop
      playsInline
      preload="metadata"
      className="block w-full h-auto"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
