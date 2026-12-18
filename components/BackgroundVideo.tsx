"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Looping, muted opening video with a visible pause/play control.
 *
 * WCAG 2.2.2 (Pause, Stop, Hide): moving content that starts automatically
 * and lasts more than five seconds needs a way to pause it. Visitors who
 * prefer reduced motion get the first frame, paused, until they press play.
 */

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

/** Follows the motion preference until the visitor presses the button. */
function usePlayback() {
  const reduced = usePrefersReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;
  return {
    playing,
    toggle: () => setChoice(!playing),
    stop: useCallback(() => setChoice(false), []),
  };
}

function PlaybackButton({
  playing,
  onToggle,
  label,
}: {
  playing: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`${playing ? "Pause" : "Play"} ${label}`}
      className="absolute bottom-3 left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {playing ? (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor">
          <rect x="3" y="2" width="3.5" height="12" rx="1" />
          <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor">
          <path d="M4 2.5v11a.75.75 0 0 0 1.14.64l9-5.5a.75.75 0 0 0 0-1.28l-9-5.5A.75.75 0 0 0 4 2.5Z" />
        </svg>
      )}
    </button>
  );
}

export function BackgroundVideo({
  src,
  label,
  width,
  height,
  className = "",
}: {
  src: string;
  label: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const { playing, toggle, stop } = usePlayback();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (playing) video.play().catch(stop);
    else video.pause();
  }, [playing, stop]);

  return (
    <div className="relative w-full">
      <video
        ref={ref}
        src={src}
        aria-label={label}
        width={width}
        height={height}
        className={`pointer-events-none block h-auto w-full ${className}`}
        muted
        loop
        playsInline
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        preload="auto"
      />
      <PlaybackButton
        playing={playing}
        label={label}
        onToggle={toggle}
      />
    </div>
  );
}

/** Vimeo background player with the same control, via Vimeo's postMessage API. */
export function VimeoBackgroundVideo({
  videoId,
  hash,
  title,
}: {
  videoId: string;
  hash: string;
  title: string;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const { playing, toggle } = usePlayback();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== "https://player.vimeo.com") return;
      if (event.source !== ref.current?.contentWindow) return;
      try {
        const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (data?.event === "ready") setReady(true);
      } catch {
        /* ignore non-JSON messages */
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    ref.current?.contentWindow?.postMessage(
      JSON.stringify({ method: playing ? "play" : "pause" }),
      "https://player.vimeo.com",
    );
  }, [playing, ready]);

  return (
    <div className="relative w-full">
      <iframe
        ref={ref}
        src={`https://player.vimeo.com/video/${videoId}?h=${hash}&background=1&autoplay=1&loop=1&muted=1&controls=0&api=1`}
        title={title}
        width={1920}
        height={1080}
        // The background player has no controls of its own. Keep pointer
        // movement on the page so the trailing cursor can follow.
        className="pointer-events-none aspect-video h-auto w-full border-0"
        tabIndex={-1}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
      />
      <PlaybackButton
        playing={playing}
        label={title}
        onToggle={toggle}
      />
    </div>
  );
}
