"use client";

import type { RefObject } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { getImageEntry } from "@/lib/images";
import { OptimizedImage } from "./OptimizedImage";

type LightboxDialogProps = {
  src: string;
  alt: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Gets focus back when the dialog closes. */
  triggerRef: RefObject<HTMLButtonElement | null>;
};

/** Loaded on demand by ImageLightbox so Radix stays out of the initial page bundle. */
export function LightboxDialog({
  src,
  alt,
  open,
  onOpenChange,
  triggerRef,
}: LightboxDialogProps) {
  const { width, height } = getImageEntry(src) ?? { width: 1024, height: 768 };
  // Fits the image to the screen at its own proportions, leaving room above for the
  // close button, and never stretches it past its real size.
  const fittedWidth = `min(${width}px, 100vw - 2rem, (100dvh - 8rem) * ${width / height})`;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/85 transition-opacity duration-200 starting:opacity-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 focus:outline-none starting:opacity-0"
          style={{ width: fittedWidth }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            triggerRef.current?.focus();
          }}
        >
          <Dialog.Title className="sr-only">Enlarged image</Dialog.Title>
          <OptimizedImage
            src={src}
            alt={alt}
            priority
            sizes={fittedWidth}
            className="block h-auto w-full rounded-xl"
          />
          <Dialog.Close
            aria-label="Close"
            className="absolute right-0 bottom-full mb-2 inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-parchment text-norse-950 transition-colors hover:bg-gold focus-visible:outline-parchment"
          >
            <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6 6 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
