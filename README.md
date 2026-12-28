# Kalibrato

Client-side acoustic vocal measurement, singing calibration, and diction training web app (PWA).

## What It Does

- **Singing Studio (San Dersi):**
  - Real-time YIN pitch estimation (CMNDF + parabolic interpolation)
  - Logarithmic cent deviation meter (`1200 * log2(f / f0)`)
  - 2048-point Hann-windowed Radix-2 FFT spectrum and spectral centroid
  - Harmonics-to-Noise Ratio (HNR) and clipping-based strain/shouting rejection
  - Web Audio studio piano synthesis with dynamic key transposition (`-12` to `+12` semitones)
  - Honest vocal range scan and 4 guided exercises
  - Built-in signal simulator passing synthetic tones through the live DSP pipeline
- **Diction Training (Diksiyon Egitimi):**
  - Rolling syllable onset rate estimator (`syl/min`)
  - Pitch dynamic range (monotony vs prosody) in semitones
  - High-band consonant definition index
  - Pause ratio and continuous breath-run timer
  - Native TR and EN reading drills and tongue twisters
- **Bilingual (TR / EN):** Strict TypeScript translation parity with zero emojis.
- **Privacy:** All audio processing happens locally in the browser. Zero audio bytes are uploaded.

## Local Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run check:i18n
npm run build
```
