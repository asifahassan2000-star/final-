import React, { useEffect, useRef, useState } from 'react';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Loader2 } from 'lucide-react';
import { preloadPdfDocument } from '../utils/pdfPreloader';

interface PdfCanvasViewerProps {
  primaryUrl: string;
  fallbackUrl?: string;
  title?: string;
}

export const PdfCanvasViewer: React.FC<PdfCanvasViewerProps> = ({
  primaryUrl,
  fallbackUrl,
  title = 'Curriculum Vitae PDF',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [page1Snapshot, setPage1Snapshot] = useState<string | undefined>(undefined);
  const [canvasReady, setCanvasReady] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1.25);
  const [loading, setLoading] = useState(true);
  const [rendering, setRendering] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Pull from shared preloader cache (instant if already warmed when modal opened)
  useEffect(() => {
    let cancelled = false;

    const initPdf = async () => {
      setError(null);
      setPageNumber(1);

      const cached = await preloadPdfDocument(primaryUrl, fallbackUrl);
      if (cancelled) return;

      if (!cached) {
        setError('Unable to load the PDF preview right now. Please use Open CV or Download.');
        setLoading(false);
        return;
      }

      setPdfDoc(cached.doc);
      setNumPages(cached.doc.numPages);
      setPage1Snapshot(cached.page1DataUrl);
      setLoading(false);
    };

    initPdf();

    return () => {
      cancelled = true;
    };
  }, [primaryUrl, fallbackUrl]);

  // Render active page onto high-DPI canvas and warm next page in background
  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;

    let cancelled = false;
    let renderTask: RenderTask | null = null;

    const renderPage = async () => {
      setRendering(true);
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled || !canvasRef.current) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        if (!context) return;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        context.setTransform(dpr, 0, 0, dpr, 0, 0);

        renderTask = page.render({
          canvasContext: context,
          canvas,
          viewport,
        });
        await renderTask.promise;
        if (!cancelled) {
          setCanvasReady(true);
        }

        // Pre-warm next page in background for snappy paging
        if (!cancelled && pageNumber < pdfDoc.numPages) {
          pdfDoc.getPage(pageNumber + 1).catch(() => undefined);
        }
      } catch {
        // Ignore cancelled render task errors
      } finally {
        if (!cancelled) {
          setRendering(false);
        }
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, pageNumber, scale]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-slate-600 gap-2.5 bg-slate-50 rounded-xl border border-slate-200">
        <Loader2 size={22} className="animate-spin text-[#0F2C61]" />
        <span className="text-xs font-medium">Opening CV preview...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-5 text-center text-xs text-slate-600 bg-slate-50 rounded-xl border border-slate-200">
        {error}
      </div>
    );
  }

  const showInstantSnapshot = pageNumber === 1 && scale === 1.25 && page1Snapshot && !canvasReady;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-100/80 overflow-hidden">
      {/* Viewer Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#092242] text-white text-xs">
        <span className="font-mono text-[11px] font-semibold text-[#E6C98A] truncate">
          {title} • Page {pageNumber} of {numPages}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setCanvasReady(false);
              setScale((s) => Math.max(0.75, +(s - 0.15).toFixed(2)));
            }}
            aria-label="Zoom out"
            className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <ZoomOut size={13} />
          </button>
          <span className="font-mono text-[11px] w-11 text-center">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => {
              setCanvasReady(false);
              setScale((s) => Math.min(2, +(s + 0.15).toFixed(2)));
            }}
            aria-label="Zoom in"
            className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <ZoomIn size={13} />
          </button>

          <span className="w-px h-4 bg-white/20 mx-1" />

          <button
            type="button"
            onClick={() => {
              setCanvasReady(false);
              setPageNumber((p) => Math.max(1, p - 1));
            }}
            disabled={pageNumber <= 1}
            aria-label="Previous page"
            className="inline-flex items-center gap-0.5 px-2 py-1 rounded bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft size={13} />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setCanvasReady(false);
              setPageNumber((p) => Math.min(numPages, p + 1));
            }}
            disabled={pageNumber >= numPages}
            aria-label="Next page"
            className="inline-flex items-center gap-0.5 px-2 py-1 rounded bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white cursor-pointer disabled:cursor-not-allowed"
          >
            <span>Next</span>
            <ChevronRight size={13} />
          </button>
        </div>
      </div>

      {/* Scrollable Canvas Page Viewport */}
      <div className="relative max-h-[520px] overflow-auto p-3 sm:p-4 flex justify-center bg-slate-200/70">
        {rendering && !showInstantSnapshot && (
          <div className="absolute top-3 right-3 bg-[#092242]/80 text-white px-2.5 py-1 rounded-full text-[10px] font-mono flex items-center gap-1.5 z-10">
            <Loader2 size={11} className="animate-spin" />
            <span>Rendering...</span>
          </div>
        )}
        {showInstantSnapshot && (
          <img
            src={page1Snapshot}
            alt={`${title} Page 1`}
            className="shadow-md rounded bg-white max-w-full h-auto"
          />
        )}
        <canvas
          ref={canvasRef}
          className={`shadow-md rounded bg-white max-w-full h-auto ${showInstantSnapshot ? 'hidden' : 'block'}`}
        />
      </div>
    </div>
  );
};
