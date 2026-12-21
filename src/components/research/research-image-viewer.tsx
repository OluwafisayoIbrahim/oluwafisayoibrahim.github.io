"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import type { ImageAsset } from "@/types/content";

export function ResearchImageViewer({
  image,
  className,
  children,
}: {
  image: ImageAsset;
  className: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const bitmap = useRef<HTMLCanvasElement>(null);
  const preview = useRef<HTMLImageElement>(null);
  const ratio = image.aspectRatio ?? "720 / 432";

  useEffect(() => {
    const source = preview.current;
    const canvas = bitmap.current;
    const viewer = dialog.current;
    if (!source || !canvas || !viewer || !image.src.endsWith(".svg")) return;

    // SVG decoding alone doesn't paint the paths at the enlarged size.
    // Keep the original available for immediate clicks and unsupported browsers.
    let cancelled = false;
    let idle: number | undefined;
    const paint = () => {
      if (cancelled) return;
      if (viewer.open) {
        viewer.addEventListener("close", schedulePaint, { once: true });
        return;
      }
      const context = canvas.getContext("2d");
      if (!context) return;
      canvas.width = Math.ceil(1152 * Math.min(window.devicePixelRatio, 2));
      canvas.height = Math.round(
        (canvas.width * source.naturalHeight) / source.naturalWidth,
      );
      context.drawImage(source, 0, 0, canvas.width, canvas.height);
      canvas.hidden = false;
      source.hidden = true;
    };

    function schedulePaint() {
      if (cancelled) return;
      if (typeof window.requestIdleCallback === "function")
        idle = window.requestIdleCallback(paint);
      else paint();
    }

    source.decode().then(schedulePaint).catch(() => {
      // The original image remains visible if decoding fails.
    });
    return () => {
      cancelled = true;
      viewer.removeEventListener("close", schedulePaint);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      canvas.hidden = true;
      source.hidden = false;
    };
  }, [image.src]);

  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        aria-label={`Enlarge image: ${image.alt}`}
        onClick={() => dialog.current?.showModal()}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        className="research-viewer"
        aria-label="Enlarged research image"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div
          className="research-viewer-image"
          style={{
            aspectRatio: ratio,
            width: `min(100%, 72rem, calc((100dvh - 8rem) * ${ratio}))`,
          }}
        >
          <button
            type="button"
            className="research-viewer-close"
            aria-label="Close image"
            onClick={() => dialog.current?.close()}
          >
            <X size={22} aria-hidden="true" />
          </button>
          <Image
            ref={preview}
            src={image.src}
            alt={image.alt}
            fill
            unoptimized
            loading="eager"
          />
          <canvas ref={bitmap} hidden role="img" aria-label={image.alt} />
        </div>
      </dialog>
    </>
  );
}
