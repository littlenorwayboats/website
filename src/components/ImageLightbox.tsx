"use client";

import dynamic from "next/dynamic";
import { useRef, useState, type ReactNode } from "react";

const loadDialog = () =>
  import("./LightboxDialog").then((module) => module.LightboxDialog);

const LightboxDialog = dynamic(loadDialog, { ssr: false });

/** Starts the download on hover, focus or touch, so it is usually ready by the click. */
function preloadDialog() {
  loadDialog().catch(() => {});
}

type ImageLightboxProps = {
  src: string;
  alt: string;
  /** The thumbnail that opens the larger image. */
  children: ReactNode;
  className?: string;
};

export function ImageLightbox({
  src,
  alt,
  children,
  className = "",
}: ImageLightboxProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Enlarge image: ${alt}`}
        className={`block w-full cursor-zoom-in overflow-hidden rounded-xl ${className}`}
        onPointerEnter={preloadDialog}
        onFocus={preloadDialog}
        onClick={() => {
          setHasOpened(true);
          setOpen(true);
        }}
      >
        {children}
      </button>
      {hasOpened && (
        <LightboxDialog
          src={src}
          alt={alt}
          open={open}
          onOpenChange={setOpen}
          triggerRef={triggerRef}
        />
      )}
    </>
  );
}
