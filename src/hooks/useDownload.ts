"use client";
import { useRef, useCallback } from "react";

export function useDownload(filename = "package") {
  const ref = useRef<HTMLDivElement>(null);

  const download = useCallback(async () => {
    if (!ref.current) return;

    const { toPng } = await import("html-to-image");

    try {
      // Step 1: clone the card into a fixed-size offscreen container
      const original = ref.current;
      const CARD_WIDTH = 640;

      // Create an offscreen wrapper at the exact card size
      const offscreen = document.createElement("div");
      offscreen.style.cssText = `
        position: fixed;
        top: -9999px;
        left: -9999px;
        width: ${CARD_WIDTH}px;
        overflow: visible;
        z-index: -1;
      `;
      document.body.appendChild(offscreen);

      // Clone the card into the offscreen container
      const clone = original.cloneNode(true) as HTMLElement;
      clone.style.width = `${CARD_WIDTH}px`;
      clone.style.minWidth = `${CARD_WIDTH}px`;
      clone.style.maxWidth = `${CARD_WIDTH}px`;
      offscreen.appendChild(clone);

      // Wait two frames for layout to settle
      await new Promise(r => requestAnimationFrame(r));
      await new Promise(r => requestAnimationFrame(r));

      const dataUrl = await toPng(clone, {
        width: CARD_WIDTH,
        pixelRatio: 2,
        style: {
          width:    `${CARD_WIDTH}px`,
          minWidth: `${CARD_WIDTH}px`,
          maxWidth: `${CARD_WIDTH}px`,
        },
        // Skip external resources that might fail
        skipFonts: false,
        filter: (node) => {
          // Skip script tags
          if (node instanceof HTMLElement && node.tagName === "SCRIPT") return false;
          return true;
        },
      });

      // Clean up
      document.body.removeChild(offscreen);

      const link = document.createElement("a");
      link.download = `${filename}.png`;
      link.href = dataUrl;
      link.click();

    } catch (err) {
      console.error("❌ Download failed:", err);
    }
  }, [filename]);

  return { ref, download };
}