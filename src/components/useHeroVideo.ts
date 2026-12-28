import { useEffect, type RefObject } from "react";

/** The canvas only shows through the small wave cutouts, so half size is plenty. */
const CANVAS_SCALE = 0.5;

/**
 * Plays the hero video only when it is worth the bytes and battery: after the
 * page has loaded, while the hero is on screen, and never for visitors who
 * prefer reduced motion or have data saver on (they keep the poster).
 *
 * Each frame is copied to the canvas behind the wave mask, which keeps that
 * layer in step without decoding a second video.
 */
export function useHeroVideo(
  videoRef: RefObject<HTMLVideoElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
) {
  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (connection?.saveData) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const context = canvas.getContext("2d");
    const canCopyFrames = "requestVideoFrameCallback" in video;
    let loaded = document.readyState === "complete";
    let visible = false;
    let frame = 0;

    function update() {
      if (!video) return;
      if (loaded && visible && !motion.matches) {
        // Rejected when the browser blocks autoplay (e.g. iOS Low Power Mode); the poster stays.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }

    function copyFrame() {
      if (!video || !canvas) return;
      const width = Math.round(video.videoWidth * CANVAS_SCALE);
      const height = Math.round(video.videoHeight * CANVAS_SCALE);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      context?.drawImage(video, 0, 0, width, height);
      frame = video.requestVideoFrameCallback(copyFrame);
    }

    function onLoad() {
      loaded = true;
      update();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    observer.observe(video);
    motion.addEventListener("change", update);
    window.addEventListener("load", onLoad);
    if (canCopyFrames) frame = video.requestVideoFrameCallback(copyFrame);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      window.removeEventListener("load", onLoad);
      if (canCopyFrames) video.cancelVideoFrameCallback(frame);
      video.pause();
    };
  }, [videoRef, canvasRef]);
}
