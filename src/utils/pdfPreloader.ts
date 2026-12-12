import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface CachedPdfEntry {
  doc: pdfjsLib.PDFDocumentProxy;
  page1DataUrl?: string;
}

const pdfEntryCache = new Map<string, Promise<CachedPdfEntry | null>>();

function getCacheKey(primaryUrl: string, fallbackUrl?: string): string {
  return `${primaryUrl}||${fallbackUrl || ''}`;
}

async function fetchPdfBuffer(urls: string[]): Promise<ArrayBuffer | null> {
  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        return await res.arrayBuffer();
      }
    } catch {
      // Try next URL
    }
  }
  return null;
}

async function renderPageToDataUrl(
  doc: pdfjsLib.PDFDocumentProxy,
  pageNum: number,
  scale = 1.25
): Promise<string | undefined> {
  try {
    const page = await doc.getPage(pageNum);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return undefined;

    canvas.width = Math.floor(viewport.width * dpr);
    canvas.height = Math.floor(viewport.height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    await page.render({ canvasContext: context, canvas, viewport }).promise;
    return canvas.toDataURL('image/webp', 0.92);
  } catch {
    return undefined;
  }
}

/**
 * Fetches, parses, and pre-renders Page 1 of a PDF into memory so that clicking
 * "Preview PDF" opens immediately with zero loading lag.
 */
export function preloadPdfDocument(
  primaryUrl: string,
  fallbackUrl?: string
): Promise<CachedPdfEntry | null> {
  const key = getCacheKey(primaryUrl, fallbackUrl);
  const existing = pdfEntryCache.get(key);
  if (existing) return existing;

  const promise = (async (): Promise<CachedPdfEntry | null> => {
    const urls = [primaryUrl, fallbackUrl].filter((u): u is string => Boolean(u));
    const buffer = await fetchPdfBuffer(urls);
    if (!buffer) {
      pdfEntryCache.delete(key);
      return null;
    }

    try {
      const loadingTask = pdfjsLib.getDocument({ data: buffer });
      const doc = await loadingTask.promise;
      const page1DataUrl = await renderPageToDataUrl(doc, 1, 1.25);
      return { doc, page1DataUrl };
    } catch {
      pdfEntryCache.delete(key);
      return null;
    }
  })();

  pdfEntryCache.set(key, promise);
  return promise;
}
