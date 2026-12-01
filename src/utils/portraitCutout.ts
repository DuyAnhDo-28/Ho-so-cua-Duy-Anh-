import { useEffect, useState } from 'react';

/**
 * Removes only the exterior border-connected near-white background from a
 * studio portrait JPEG via BFS flood-fill + subtle 1px alpha feathering,
 * keeping interior white clothing (e.g., white polo shirt) completely opaque.
 */
export function useTransparentPortrait(src: string): string {
  const [processedSrc, setProcessedSrc] = useState<string>(src);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      if (cancelled) return;

      const maxHeight = 1100;
      const scale = img.naturalHeight > maxHeight ? maxHeight / img.naturalHeight : 1;
      const width = Math.max(1, Math.round(img.naturalWidth * scale));
      const height = Math.max(1, Math.round(img.naturalHeight * scale));

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, width, height);

      let imageData: ImageData;
      try {
        imageData = ctx.getImageData(0, 0, width, height);
      } catch {
        return;
      }

      const data = imageData.data;
      const total = width * height;
      const visited = new Uint8Array(total);
      const isBg = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      const isPureExteriorWhite = (idx: number): boolean => {
        const o = idx * 4;
        const r = data[o];
        const g = data[o + 1];
        const b = data[o + 2];
        const minC = r < g ? (r < b ? r : b) : (g < b ? g : b);
        const maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
        return minC >= 245 && maxC - minC <= 10;
      };

      const enqueue = (idx: number) => {
        if (visited[idx]) return;
        visited[idx] = 1;
        if (isPureExteriorWhite(idx)) {
          isBg[idx] = 1;
          queue[tail++] = idx;
        }
      };

      // Seed BFS from all 4 image edges so interior white shirt pixels are never touched
      for (let x = 0; x < width; x++) {
        enqueue(x);
        enqueue((height - 1) * width + x);
      }
      for (let y = 0; y < height; y++) {
        enqueue(y * width);
        enqueue(y * width + (width - 1));
      }

      while (head < tail) {
        const idx = queue[head++];
        const x = idx % width;
        const y = (idx - x) / width;

        if (x > 0) enqueue(idx - 1);
        if (x < width - 1) enqueue(idx + 1);
        if (y > 0) enqueue(idx - width);
        if (y < height - 1) enqueue(idx + width);
      }

      // Clear background pixels, softly anti-alias 1px outer silhouette border,
      // and compute tight horizontal + top crop bounds (keeping bottom edge flush)
      let minX = width;
      let maxX = 0;
      let minY = height;

      for (let idx = 0; idx < total; idx++) {
        if (isBg[idx]) {
          data[idx * 4 + 3] = 0;
        } else {
          const x = idx % width;
          const y = (idx - x) / width;

          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;

          const touchesBg =
            (x > 0 && isBg[idx - 1]) ||
            (x < width - 1 && isBg[idx + 1]) ||
            (y > 0 && isBg[idx - width]) ||
            (y < height - 1 && isBg[idx + width]);

          if (touchesBg) {
            const o = idx * 4;
            const lum = (data[o] + data[o + 1] + data[o + 2]) / 3;
            if (lum > 220) {
              data[o + 3] = Math.round(data[o + 3] * Math.max(0.25, (255 - lum) / 40));
            }
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);

      if (minX <= maxX && minY < height) {
        const padX = 6;
        const padTop = 4;
        const sx = Math.max(0, minX - padX);
        const sy = Math.max(0, minY - padTop);
        const sw = Math.min(width - sx, maxX - minX + 1 + padX * 2);
        const sh = height - sy;

        const outCanvas = document.createElement('canvas');
        outCanvas.width = sw;
        outCanvas.height = sh;
        const outCtx = outCanvas.getContext('2d');
        if (outCtx) {
          outCtx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
          if (!cancelled) {
            setProcessedSrc(outCanvas.toDataURL('image/png'));
          }
          return;
        }
      }

      if (!cancelled) {
        setProcessedSrc(canvas.toDataURL('image/png'));
      }
    };

    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src]);

  return processedSrc;
}
