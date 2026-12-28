/**
 * Lightweight, dependency-free inline technical SVG diagrams for Kalibrato.
 * Designed as accessible precision acoustic schematics matching the dark studio palette.
 */

export function HeroAcousticGraphic({ locale }: { locale: 'tr' | 'en' }) {
  const labelTargetPrefix = locale === 'tr' ? 'HEDEF A3 · 220.0' : 'TARGET A3 · 220.0';
  const labelDrift = locale === 'tr' ? 'GİRİŞ -34c → MERKEZ ±4c' : 'ATTACK -34c → LOCK ±4c';
  const labelHarmonics = locale === 'tr' ? 'HARMONİK DİZİ (f₀–5f₀)' : 'HARMONIC COMB (f₀–5f₀)';
  const ariaTitle =
    locale === 'tr'
      ? 'A3 (220 Hz) hedef notasına oturan örnek perde eğrisi ve f0–5f0 harmonik spektrumu'
      : 'Sample vocal pitch curve locking onto A3 (220 Hz) with f0–5f0 harmonic comb spectrum';

  return (
    <div className="acoustic-well rounded-xl p-4 border border-[#272B31] bg-[#0E0F11]">
      <div className="mb-2.5 flex items-center justify-between text-[10px] font-mono-num tracking-wider text-[#A6A39B]">
        <span>
          <span className="uppercase">{labelTargetPrefix}</span>{' '}
          <span className="normal-case">Hz</span>
        </span>
        <span className="text-[#42A871]">HNR 26.4 dB</span>
      </div>

      <svg
        viewBox="0 0 400 190"
        className="w-full h-auto block"
        fill="none"
        role="img"
        aria-label={ariaTitle}
        xmlns="http://www.w3.org/2000/svg"
      >
        <title>{ariaTitle}</title>

        {/* Subtle vertical time grid */}
        <g stroke="#1C2026" strokeWidth="1">
          <line x1="60" y1="12" x2="60" y2="124" />
          <line x1="140" y1="12" x2="140" y2="124" />
          <line x1="220" y1="12" x2="220" y2="124" />
          <line x1="300" y1="12" x2="300" y2="124" />
          <line x1="380" y1="12" x2="380" y2="124" />
        </g>

        {/* +-50c outer reference rails */}
        <line x1="40" y1="20" x2="388" y2="20" stroke="#DC5454" strokeOpacity="0.32" strokeDasharray="3 3" />
        <line x1="40" y1="116" x2="388" y2="116" stroke="#DC5454" strokeOpacity="0.32" strokeDasharray="3 3" />

        {/* +-22c in-tune tolerance corridor */}
        <rect x="40" y="47" width="348" height="42" fill="#42A871" fillOpacity="0.08" />
        <line x1="40" y1="47" x2="388" y2="47" stroke="#42A871" strokeOpacity="0.32" strokeWidth="1" />
        <line x1="40" y1="89" x2="388" y2="89" stroke="#42A871" strokeOpacity="0.32" strokeWidth="1" />

        {/* 0c center pitch axis */}
        <line x1="40" y1="68" x2="388" y2="68" stroke="#ECEAE4" strokeOpacity="0.35" strokeWidth="1" />

        {/* Y-axis cent labels (strictly preserving lowercase 'c' and readable contrast) */}
        <g fill="#A6A39B" fontFamily="IBM Plex Mono, monospace" fontSize="10">
          <text x="6" y="23">+50c</text>
          <text x="16" y="71" fill="#ECEAE4">0c</text>
          <text x="6" y="119">-50c</text>
        </g>

        {/* Initial flat onset segment (-34c -> pulling up) */}
        <path
          d="M 44 102 C 70 101, 88 94, 114 78"
          stroke="#D99B38"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Stabilized vocal pitch contour with controlled 5.6 Hz vibrato */}
        <path
          d="M 114 78 C 130 69, 142 65, 158 67 C 174 70, 186 63, 202 68 C 218 73, 230 63, 246 68 C 262 73, 274 63, 290 68 C 306 73, 318 64, 334 68 C 350 72, 364 65, 384 68"
          stroke="#D4943A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Lock-in node marker */}
        <circle cx="158" cy="67" r="3.5" fill="#121315" stroke="#D4943A" strokeWidth="2" />
        <circle cx="384" cy="68" r="3.5" fill="#42A871" />

        {/* Divider between pitch contour and mini FFT harmonic comb */}
        <line x1="40" y1="136" x2="388" y2="136" stroke="#272B31" strokeWidth="1" />

        {/* Mini FFT harmonic comb (f0 .. 5f0 + low upper-band floor) */}
        <g>
          <rect x="52" y="146" width="6" height="30" rx="1" fill="#42A871" fillOpacity="0.88" />
          <rect x="82" y="150" width="6" height="26" rx="1" fill="#42A871" fillOpacity="0.78" />
          <rect x="112" y="155" width="6" height="21" rx="1" fill="#D4943A" fillOpacity="0.88" />
          <rect x="142" y="160" width="6" height="16" rx="1" fill="#D4943A" fillOpacity="0.74" />
          <rect x="172" y="165" width="6" height="11" rx="1" fill="#D4943A" fillOpacity="0.6" />
          {/* Quiet inter-harmonic noise floor */}
          <rect x="67" y="172" width="4" height="4" fill="#373C45" />
          <rect x="97" y="172" width="4" height="4" fill="#373C45" />
          <rect x="127" y="173" width="4" height="3" fill="#373C45" />
          <rect x="157" y="173" width="4" height="3" fill="#373C45" />
          <rect x="200" y="170" width="5" height="6" fill="#373C45" />
          <rect x="226" y="172" width="5" height="4" fill="#373C45" />
        </g>

        <text
          x="386"
          y="169"
          textAnchor="end"
          fill="#A6A39B"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9.5"
        >
          {labelHarmonics}
        </text>
      </svg>

      <div className="mt-2 flex items-center justify-between border-t border-[#1E2228] pt-2 text-[10px] font-mono-num text-[#A6A39B]">
        <span>{labelDrift}</span>
        <span className="text-[#D4943A]">YIN τ₀ · FFT 2048</span>
      </div>
    </div>
  );
}

export function MathMethodDiagram({ id, locale = 'tr' }: { id: string; locale?: 'tr' | 'en' }) {
  if (id === 'yin') {
    const aria =
      locale === 'tr'
        ? 'YIN kümülatif normalize fark eğrisi: 0.14 eşiğinin altında τ₀ (f₀) minimum noktası'
        : 'YIN cumulative mean normalized difference curve dipping below 0.14 at τ₀ (f₀)';
    return (
      <div className="mt-3 rounded-md border border-[#23272E] bg-[#101214] px-3 py-2">
        <svg viewBox="0 0 280 68" className="w-full h-16 block" fill="none" role="img" aria-label={aria}>
          <title>{aria}</title>
          {/* Threshold line d'(tau) = 0.14 */}
          <line x1="28" y1="45" x2="268" y2="45" stroke="#D4943A" strokeOpacity="0.55" strokeDasharray="3 3" />
          <text x="266" y="40" textAnchor="end" fill="#D4943A" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
            0.14
          </text>
          {/* Baseline */}
          <line x1="28" y1="58" x2="268" y2="58" stroke="#272B31" />
          {/* CMNDF curve */}
          <path
            d="M 30 14 C 46 14, 56 34, 70 30 C 84 26, 96 16, 110 24 C 124 32, 134 55, 144 55 C 154 55, 164 24, 180 20 C 198 16, 212 36, 228 28 C 244 20, 256 22, 266 26"
            stroke="#ECEAE4"
            strokeOpacity="0.88"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Parabolic minimum at tau_0 */}
          <circle cx="144" cy="55" r="3.4" fill="#42A871" />
          <line x1="144" y1="12" x2="144" y2="58" stroke="#42A871" strokeOpacity="0.4" strokeDasharray="2 2" />
          <text x="150" y="20" fill="#42A871" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
            τ₀ (f₀)
          </text>
          <text x="4" y="17" fill="#A6A39B" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
            1.0
          </text>
          <text x="4" y="58" fill="#A6A39B" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
            0.0
          </text>
        </svg>
      </div>
    );
  }

  if (id === 'cents') {
    const aria =
      locale === 'tr'
        ? 'Logaritmik cent sapma cetveli: ±50c yarım ses sınırı ve merkezde tolerans bandı'
        : 'Logarithmic cent deviation scale with ±50c semitone bounds and center tolerance band';
    return (
      <div className="mt-3 rounded-md border border-[#23272E] bg-[#101214] px-3 py-2">
        <svg viewBox="0 0 280 68" className="w-full h-16 block" fill="none" role="img" aria-label={aria}>
          <title>{aria}</title>
          {/* Tolerance zone */}
          <rect x="98" y="17" width="84" height="24" rx="2" fill="#42A871" fillOpacity="0.16" stroke="#42A871" strokeOpacity="0.45" />
          {/* Main axis */}
          <line x1="20" y1="29" x2="260" y2="29" stroke="#373C45" strokeWidth="1.5" />
          {/* Ticks: -50c, 0c, +50c */}
          <line x1="56" y1="19" x2="56" y2="39" stroke="#DC5454" strokeOpacity="0.75" strokeWidth="1.5" />
          <line x1="140" y1="13" x2="140" y2="45" stroke="#ECEAE4" strokeWidth="1.8" />
          <line x1="224" y1="19" x2="224" y2="39" stroke="#DC5454" strokeOpacity="0.75" strokeWidth="1.5" />
          {/* Sample measured needle at -14c */}
          <circle cx="116" cy="29" r="4" fill="#D4943A" />
          <g fill="#A6A39B" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" textAnchor="middle">
            <text x="56" y="56">-50c</text>
            <text x="140" y="57" fill="#ECEAE4">0c (f₀)</text>
            <text x="224" y="56">+50c</text>
          </g>
        </svg>
      </div>
    );
  }

  if (id === 'hnr') {
    const aria =
      locale === 'tr'
        ? 'Harmonik-gürültü oranı karşılaştırması: solda düzenli temiz dalga (24 dB), sağda kırpılmış zorlamalı dalga (7 dB)'
        : 'HNR comparison: clean periodic wave (24 dB) on the left versus clipped strained wave (7 dB) on the right';
    return (
      <div className="mt-3 rounded-md border border-[#23272E] bg-[#101214] px-3 py-2">
        <svg viewBox="0 0 280 68" className="w-full h-16 block" fill="none" role="img" aria-label={aria}>
          <title>{aria}</title>
          <line x1="140" y1="8" x2="140" y2="60" stroke="#272B31" strokeDasharray="3 3" />
          {/* Clean periodic wave */}
          <path
            d="M 14 31 Q 25 11, 36 31 T 58 31 T 80 31 T 102 31 T 124 31"
            stroke="#42A871"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <text x="14" y="58" fill="#42A871" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
            HNR 24 dB
          </text>
          {/* Strained / clipped noisy wave */}
          <path
            d="M 154 31 L 160 12 L 166 12 L 171 48 L 176 13 L 182 48 L 188 48 L 194 17 L 199 43 L 205 12 L 212 12 L 218 48 L 224 21 L 231 46 L 238 13 L 245 47 L 254 28 L 264 33"
            stroke="#DC5454"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <text x="154" y="58" fill="#DC5454" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
            HNR 7 dB · CLIP
          </text>
        </svg>
      </div>
    );
  }

  // fft: Discrete harmonic peaks + spectral centroid fulcrum + >2.2 kHz band
  const aria =
    locale === 'tr'
      ? 'FFT spektrum diyagramı: harmonik tepe noktaları, C (Hz) spektral merkezi ve 2.2 kHz üzeri sertlik bölgesi'
      : 'FFT spectrum diagram showing harmonic peaks, C (Hz) spectral centroid, and >2.2 kHz harshness band';
  return (
    <div className="mt-3 rounded-md border border-[#23272E] bg-[#101214] px-3 py-2">
      <svg viewBox="0 0 280 68" className="w-full h-16 block" fill="none" role="img" aria-label={aria}>
        <title>{aria}</title>
        {/* >2.2 kHz upper harshness region */}
        <rect x="180" y="10" width="88" height="38" fill="#DC5454" fillOpacity="0.09" />
        <line x1="180" y1="10" x2="180" y2="48" stroke="#DC5454" strokeOpacity="0.45" strokeDasharray="2 2" />
        <line x1="16" y1="48" x2="268" y2="48" stroke="#272B31" />
        {/* Harmonic bars */}
        <rect x="28" y="14" width="7" height="34" rx="1" fill="#42A871" />
        <rect x="52" y="19" width="7" height="29" rx="1" fill="#42A871" fillOpacity="0.88" />
        <rect x="76" y="25" width="7" height="23" rx="1" fill="#D4943A" />
        <rect x="100" y="30" width="7" height="18" rx="1" fill="#D4943A" fillOpacity="0.84" />
        <rect x="124" y="35" width="7" height="13" rx="1" fill="#D4943A" fillOpacity="0.7" />
        <rect x="148" y="39" width="7" height="9" rx="1" fill="#A6A39B" />
        <rect x="196" y="41" width="6" height="7" rx="1" fill="#DC5454" fillOpacity="0.75" />
        <rect x="220" y="43" width="6" height="5" rx="1" fill="#DC5454" fillOpacity="0.6" />
        {/* Spectral Centroid marker C */}
        <polygon points="92,55 87,49 97,49" fill="#D4943A" />
        <text x="102" y="60" fill="#D4943A" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
          C (Hz)
        </text>
        <text x="263" y="22" textAnchor="end" fill="#DC5454" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
          &gt;2.2 kHz
        </text>
      </svg>
    </div>
  );
}
