import { useEffect, useRef } from 'react';
import type { AcousticVerdict } from '../audio/dspEngine';

interface TracePoint {
  cents: number | null;
  verdict: AcousticVerdict;
}

interface TelemetryChartsProps {
  spectrum: Float32Array;
  trace: TracePoint[];
  toleranceCents: number;
  spectrumTitle: string;
  traceTitle: string;
}

function verdictColor(verdict: AcousticVerdict): string {
  switch (verdict) {
    case 'IN_TUNE':
      return '#42A871';
    case 'MINOR_DRIFT':
      return '#D99B38';
    case 'SHOUTING_STRAIN':
    case 'OFF_PITCH':
    case 'UNSTABLE':
      return '#DC5454';
    default:
      return '#525760';
  }
}

function renderHeadingPreservingUnits(title: string) {
  // Preserves SI / acoustic unit casing (kHz, Hz, dBFS, dB, cent, ms) inside uppercase headings
  const parts = title.split(/(\b\d*(?:\.\d+)?\s*(?:kHz|Hz|dBFS|dB|cent|ms)\b|\([0-9.\s\-–]+(?:kHz|Hz|dBFS|dB|c)\))/g);
  return parts.map((part, idx) =>
    /(?:kHz|Hz|dBFS|dB|cent|ms|\dc\))/.test(part) ? (
      <span key={idx} className="normal-case font-mono-num">
        {part}
      </span>
    ) : (
      <span key={idx}>{part}</span>
    ),
  );
}

export function TelemetryCharts({
  spectrum,
  trace,
  toleranceCents,
  spectrumTitle,
  traceTitle,
}: TelemetryChartsProps) {
  const specCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const traceCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Draw FFT spectrum
  useEffect(() => {
    const canvas = specCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle horizontal grid
    ctx.strokeStyle = '#1E2228';
    ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      const y = (h / 4) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const bins = spectrum.length;
    const gap = 2;
    const barW = Math.max(2, (w - gap * (bins - 1)) / bins);
    for (let i = 0; i < bins; i++) {
      const val = spectrum[i] ?? 0;
      const barH = Math.max(2, val * (h - 10));
      const x = i * (barW + gap);
      const y = h - barH - 2;
      // Highlight upper harsh zone (~2.2kHz+ approx upper 30% of log bins)
      const isHighHarmonic = i > bins * 0.68 && val > 0.35;
      ctx.fillStyle = isHighHarmonic ? '#DC5454' : i > bins * 0.5 ? '#D4943A' : '#42A871';
      ctx.globalAlpha = 0.25 + val * 0.72;
      ctx.fillRect(x, y, barW, barH);
    }
    ctx.globalAlpha = 1;
  }, [spectrum]);

  // Draw rolling cent trace
  useEffect(() => {
    const canvas = traceCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const maxCents = 80;
    const toY = (c: number) => h / 2 - (Math.max(-maxCents, Math.min(maxCents, c)) / maxCents) * (h / 2 - 8);

    // Tolerance band
    const yTolTop = toY(toleranceCents);
    const yTolBot = toY(-toleranceCents);
    ctx.fillStyle = 'rgba(66, 168, 113, 0.09)';
    ctx.fillRect(0, yTolTop, w, yTolBot - yTolTop);

    // Zero line
    ctx.strokeStyle = 'rgba(236, 234, 228, 0.32)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    // +-50c dashed rails
    ctx.strokeStyle = 'rgba(220, 84, 84, 0.35)';
    ctx.setLineDash([4, 4]);
    [50, -50].forEach((c) => {
      const y = toY(c);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    if (trace.length < 2) return;
    const stepX = w / Math.max(1, 90 - 1);
    const offsetX = Math.max(0, 90 - trace.length) * stepX;

    ctx.lineWidth = 2;
    for (let i = 1; i < trace.length; i++) {
      const prev = trace[i - 1];
      const curr = trace[i];
      if (prev.cents === null || curr.cents === null) continue;
      ctx.strokeStyle = verdictColor(curr.verdict);
      ctx.beginPath();
      ctx.moveTo(offsetX + (i - 1) * stepX, toY(prev.cents));
      ctx.lineTo(offsetX + i * stepX, toY(curr.cents));
      ctx.stroke();
    }
  }, [trace, toleranceCents]);

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      <div className="acoustic-well rounded-lg p-3">
        <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-wider text-[#B4B0A8]">
          <span>{renderHeadingPreservingUnits(traceTitle)}</span>
          <span className="normal-case font-mono-num text-[#8E8B83]">±80c</span>
        </div>
        <canvas
          ref={traceCanvasRef}
          width={420}
          height={120}
          className="h-[112px] w-full block"
          aria-label={traceTitle}
        />
      </div>

      <div className="acoustic-well rounded-lg p-3">
        <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-wider text-[#B4B0A8]">
          <span>{renderHeadingPreservingUnits(spectrumTitle)}</span>
          <span className="font-mono-num text-[#8E8B83]">FFT 2048</span>
        </div>
        <canvas
          ref={specCanvasRef}
          width={420}
          height={120}
          className="h-[112px] w-full block"
          aria-label={spectrumTitle}
        />
      </div>
    </div>
  );
}
