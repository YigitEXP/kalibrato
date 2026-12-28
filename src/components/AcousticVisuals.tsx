/**
 * Lightweight, dependency-free inline technical SVG diagrams for Kalibrato.
 * Designed as precision acoustic measurement schematics matching the dark studio palette.
 */

export function HeroAcousticGraphic({ locale }: { locale: 'tr' | 'en' }) {
  const labelTarget = locale === 'tr' ? 'HEDEF A3 · 220.0 Hz' : 'TARGET A3 · 220.0 Hz';
  const labelDrift = locale === 'tr' ? 'GİRİŞ -34c → MERKEZ ±4c' : 'ATTACK -34c → LOCK ±4c';
  const labelHarmonics = locale === 'tr' ? 'HARMONİK DİZİ (f₀–5f₀)' : 'HARMONIC COMB (f₀–5f₀)';

  return (
    <div
      className="acoustic-well rounded-xl p-4 border border-[#272B31] bg-[#0E0F11]"
      aria-hidden="true"
    >
      <div className="mb-2.5 flex items-center justify-between text-[10px] font-mono-num tracking-wider text-[#8E8B83]">
        <span className="uppercase">{labelTarget}</span>
        <span className="text-[#42A871]">HNR 26.4 dB</span>
      </div>

      <svg
        viewBox="0 0 400 186"
        className="w-full h-auto block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle vertical time grid */}
        <g stroke="#1C2026" strokeWidth="1">
          <line x1="60" y1="12" x2="60" y2="124" />
          <line x1="140" y1="12" x2="140" y2="124" />
          <line x1="220" y1="12" x2="220" y2="124" />
          <line x1="300" y1="12" x2="300" y2="124" />
          <line x1="380" y1="12" x2="380" y2="124" />
        </g>

        {/* +-50c outer reference rails */}
        <line x1="34" y1="20" x2="390" y2="20" stroke="#DC5454" strokeOpacity="0.28" strokeDasharray="3 3" />
        <line x1="34" y1="116" x2="390" y2="116" stroke="#DC5454" strokeOpacity="0.28" strokeDasharray="3 3" />

        {/* +-22c in-tune tolerance corridor */}
        <rect x="34" y="47" width="356" height="42" fill="#42A871" fillOpacity="0.07" />
        <line x1="34" y1="47" x2="390" y2="47" stroke="#42A871" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="34" y1="89" x2="390" y2="89" stroke="#42A871" strokeOpacity="0.28" strokeWidth="1" />

        {/* 0c center pitch axis */}
        <line x1="34" y1="68" x2="390" y2="68" stroke="#ECEAE4" strokeOpacity="0.32" strokeWidth="1" />

        {/* Y-axis cent labels (strictly preserving lowercase 'c') */}
        <g fill="#8E8B83" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
          <text x="4" y="23">+50c</text>
          <text x="12" y="71" fill="#ECEAE4">0c</text>
          <text x="4" y="119">-50c</text>
        </g>

        {/* Initial flat onset segment (-34c -> pulling up) */}
        <path
          d="M 38 102 C 66 101, 84 94, 112 78"
          stroke="#D99B38"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Stabilized vocal pitch contour with controlled 5.6 Hz vibrato */}
        <path
          d="M 112 78 C 128 69, 140 65, 156 67 C 172 70, 184 63, 200 68 C 216 73, 228 63, 244 68 C 260 73, 272 63, 288 68 C 304 73, 316 64, 332 68 C 348 72, 362 65, 384 68"
          stroke="#D4943A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Lock-in node marker */}
        <circle cx="156" cy="67" r="3.5" fill="#121315" stroke="#D4943A" strokeWidth="2" />
        <circle cx="384" cy="68" r="3.5" fill="#42A871" />

        {/* Divider between pitch contour and mini FFT harmonic comb */}
        <line x1="34" y1="136" x2="390" y2="136" stroke="#272B31" strokeWidth="1" />

        {/* Mini FFT harmonic comb (f0 .. 5f0 + low upper-band floor) */}
        <g>
          {/* Fundamental and clean vocal formants */}
          <rect x="56" y="146" width="6" height="28" rx="1" fill="#42A871" fillOpacity="0.85" />
          <rect x="92" y="150" width="6" height="24" rx="1" fill="#42A871" fillOpacity="0.75" />
          <rect x="128" y="155" width="6" height="19" rx="1" fill="#D4943A" fillOpacity="0.85" />
          <rect x="164" y="160" width="6" height="14" rx="1" fill="#D4943A" fillOpacity="0.7" />
          <rect x="200" y="164" width="6" height="10" rx="1" fill="#D4943A" fillOpacity="0.55" />
          {/* Quiet inter-harmonic noise floor */}
          <rect x="74" y="170" width="4" height="4" fill="#373C45" />
          <rect x="110" y="170" width="4" height="4" fill="#373C45" />
          <rect x="146" y="171" width="4" height="3" fill="#373C45" />
          <rect x="182" y="171" width="4" height="3" fill="#373C45" />
          <rect x="236" y="168" width="5" height="6" fill="#373C45" />
          <rect x="272" y="170" width="5" height="4" fill="#373C45" />
          <rect x="308" y="171" width="5" height="3" fill="#373C45" />
        </g>

        <text
          x="388"
          y="168"
          textAnchor="end"
          fill="#8E8B83"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8.5"
        >
          {labelHarmonics}
        </text>
      </svg>

      <div className="mt-2 flex items-center justify-between border-t border-[#1E2228] pt-2 text-[10px] font-mono-num text-[#8E8B83]">
        <span>{labelDrift}</span>
        <span className="text-[#D4943A]">YIN τ₀ · FFT 2048</span>
      </div>
    </div>
  );
}

export function MathMethodDiagram({ id }: { id: string }) {
  if (id === 'yin') {
    // CMNDF dip curve d'(tau) dropping below 0.14 threshold at tau_0
    return (
      <div className="mt-3 rounded-md border border-[#23272E] bg-[#101214] px-3 py-2" aria-hidden="true">
        <svg viewBox="0 0 280 64" className="w-full h-14 block" fill="none">
          {/* Threshold line d'(tau) = 0.14 */}
          <line x1="24" y1="44" x2="268" y2="44" stroke="#D4943A" strokeOpacity="0.45" strokeDasharray="3 3" />
          <text x="268" y="40" textAnchor="end" fill="#D4943A" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
            0.14
          </text>
          {/* Baseline */}
          <line x1="24" y1="56" x2="268" y2="56" stroke="#272B31" />
          {/* CMNDF curve */}
          <path
            d="M 26 14 C 42 14, 52 34, 66 30 C 80 26, 92 16, 108 24 C 122 32, 132 53, 142 53 C 152 53, 162 24, 178 20 C 196 16, 212 36, 228 28 C 244 20, 256 22, 266 26"
            stroke="#ECEAE4"
            strokeOpacity="0.82"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          {/* Parabolic minimum at tau_0 */}
          <circle cx="142" cy="53" r="3.2" fill="#42A871" />
          <line x1="142" y1="12" x2="142" y2="56" stroke="#42A871" strokeOpacity="0.35" strokeDasharray="2 2" />
          <text x="147" y="20" fill="#42A871" fontFamily="IBM Plex Mono, monospace" fontSize="9">
            τ₀ (f₀)
          </text>
          <text x="4" y="17" fill="#8E8B83" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
            1.0
          </text>
          <text x="4" y="56" fill="#8E8B83" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
            0.0
          </text>
        </svg>
      </div>
    );
  }

  if (id === 'cents') {
    // Logarithmic cent scale showing +-25c tolerance band and +-50c semitone boundary
    return (
      <div className="mt-3 rounded-md border border-[#23272E] bg-[#101214] px-3 py-2" aria-hidden="true">
        <svg viewBox="0 0 280 64" className="w-full h-14 block" fill="none">
          {/* Tolerance zone */}
          <rect x="98" y="18" width="84" height="24" rx="2" fill="#42A871" fillOpacity="0.14" stroke="#42A871" strokeOpacity="0.4" />
          {/* Main axis */}
          <line x1="20" y1="30" x2="260" y2="30" stroke="#373C45" strokeWidth="1.5" />
          {/* Ticks: -50c, 0c, +50c */}
          <line x1="56" y1="20" x2="56" y2="40" stroke="#DC5454" strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="140" y1="14" x2="140" y2="46" stroke="#ECEAE4" strokeWidth="1.8" />
          <line x1="224" y1="20" x2="224" y2="40" stroke="#DC5454" strokeOpacity="0.7" strokeWidth="1.5" />
          {/* Sample measured needle at -14c */}
          <circle cx="116" cy="30" r="4" fill="#D4943A" />
          <g fill="#8E8B83" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" textAnchor="middle">
            <text x="56" y="54">-50c</text>
            <text x="140" y="55" fill="#ECEAE4">0c (f₀)</text>
            <text x="224" y="54">+50c</text>
          </g>
        </svg>
      </div>
    );
  }

  if (id === 'hnr') {
    // Left: periodic clean wave (high HNR) vs Right: clipped noisy wave (low HNR strain)
    return (
      <div className="mt-3 rounded-md border border-[#23272E] bg-[#101214] px-3 py-2" aria-hidden="true">
        <svg viewBox="0 0 280 64" className="w-full h-14 block" fill="none">
          <line x1="140" y1="8" x2="140" y2="56" stroke="#272B31" strokeDasharray="3 3" />
          {/* Clean periodic wave */}
          <path
            d="M 12 32 Q 23 12, 34 32 T 56 32 T 78 32 T 100 32 T 122 32"
            stroke="#42A871"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <text x="14" y="56" fill="#42A871" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
            HNR 24 dB
          </text>
          {/* Strained / clipped noisy wave */}
          <path
            d="M 154 32 L 160 13 L 166 13 L 171 49 L 176 14 L 182 50 L 188 50 L 194 18 L 199 44 L 205 13 L 212 13 L 218 49 L 224 22 L 231 47 L 238 14 L 245 48 L 254 29 L 264 34"
            stroke="#DC5454"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <text x="154" y="56" fill="#DC5454" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
            HNR 7 dB · CLIP
          </text>
        </svg>
      </div>
    );
  }

  // fft: Discrete harmonic peaks + spectral centroid fulcrum + >2.2 kHz band
  return (
    <div className="mt-3 rounded-md border border-[#23272E] bg-[#101214] px-3 py-2" aria-hidden="true">
      <svg viewBox="0 0 280 64" className="w-full h-14 block" fill="none">
        {/* >2.2 kHz upper harshness region */}
        <rect x="182" y="10" width="86" height="38" fill="#DC5454" fillOpacity="0.08" />
        <line x1="182" y1="10" x2="182" y2="48" stroke="#DC5454" strokeOpacity="0.4" strokeDasharray="2 2" />
        <line x1="14" y1="48" x2="268" y2="48" stroke="#272B31" />
        {/* Harmonic bars */}
        <rect x="28" y="14" width="7" height="34" rx="1" fill="#42A871" />
        <rect x="52" y="19" width="7" height="29" rx="1" fill="#42A871" fillOpacity="0.85" />
        <rect x="76" y="25" width="7" height="23" rx="1" fill="#D4943A" />
        <rect x="100" y="30" width="7" height="18" rx="1" fill="#D4943A" fillOpacity="0.8" />
        <rect x="124" y="35" width="7" height="13" rx="1" fill="#D4943A" fillOpacity="0.65" />
        <rect x="148" y="39" width="7" height="9" rx="1" fill="#8E8B83" />
        <rect x="196" y="41" width="6" height="7" rx="1" fill="#DC5454" fillOpacity="0.7" />
        <rect x="220" y="43" width="6" height="5" rx="1" fill="#DC5454" fillOpacity="0.55" />
        {/* Spectral Centroid marker C */}
        <polygon points="92,55 87,49 97,49" fill="#D4943A" />
        <text x="101" y="59" fill="#D4943A" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
          C (Hz)
        </text>
        <text x="266" y="20" textAnchor="end" fill="#DC5454" fontFamily="IBM Plex Mono, monospace" fontSize="8">
          &gt;2.2 kHz
        </text>
      </svg>
    </div>
  );
}
