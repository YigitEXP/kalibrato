export type Locale = 'tr' | 'en';

export interface TranslationDict {
  nav: {
    studio: string;
    overview: string;
    method: string;
    cases: string;
    roadmap: string;
    openStudio: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    specLatency: string;
    specPrivacy: string;
    specCost: string;
    specFormula: string;
  };
  studio: {
    moduleSinging: string;
    moduleDiction: string;
    sectionTitle: string;
    sectionSub: string;
    modeLive: string;
    modeDemo: string;
    modeRange: string;
    modeExercise: string;
    startMic: string;
    stopMic: string;
    micHint: string;
    micErrorDenied: string;
    micErrorUnsupported: string;
    demoNote: string;
    demoPresets: {
      clean: string;
      flat: string;
      off_pitch: string;
      vibrato: string;
      strain: string;
    };
    demoPresetDescs: {
      clean: string;
      flat: string;
      off_pitch: string;
      vibrato: string;
      strain: string;
    };
    targetNote: string;
    detectedNote: string;
    referencePitch: string;
    playRefTone: string;
    semitoneDown: string;
    semitoneUp: string;
    noSignal: string;
    meterFlat: string;
    meterSharp: string;
    meterInTune: string;
    metrics: {
      freq: string;
      cents: string;
      hnr: string;
      level: string;
      centroid: string;
      stability: string;
      vibrato: string;
      confidence: string;
      clipping: string;
    };
    verdicts: {
      SILENCE: { label: string; detail: string };
      UNVOICED_NOISE: { label: string; detail: string };
      SHOUTING_STRAIN: { label: string; detail: string };
      OFF_PITCH: { label: string; detail: string };
      MINOR_DRIFT: { label: string; detail: string };
      UNSTABLE: { label: string; detail: string };
      IN_TUNE: { label: string; detail: string };
    };
    spectrumTitle: string;
    traceTitle: string;
    range: {
      title: string;
      desc: string;
      startScan: string;
      stopAndSave: string;
      lowest: string;
      highest: string;
      spanSemitones: string;
      classification: string;
      strainRejectedNote: string;
      needMoreSamples: string;
      savedBanner: string;
      classes: {
        bass: string;
        baritone: string;
        tenor: string;
        alto: string;
        mezzo: string;
        soprano: string;
        unclassified: string;
      };
    };
    exercise: {
      title: string;
      selectLabel: string;
      startBtn: string;
      stopBtn: string;
      keyShift: string;
      tolerance: string;
      stepLabel: string;
      progressLabel: string;
      summaryTitle: string;
      avgError: string;
      inTunePct: string;
      strainCount: string;
      scoredFrames: string;
      demoWarning: string;
      names: {
        sustain: string;
        major_third: string;
        five_tone: string;
        octave_glide: string;
      };
      descs: {
        sustain: string;
        major_third: string;
        five_tone: string;
        octave_glide: string;
      };
    };
  };
  progress: {
    title: string;
    subtitle: string;
    clearBtn: string;
    confirmClear: string;
    cancel: string;
    noSessions: string;
    tableDate: string;
    tableExercise: string;
    tableAvgCents: string;
    tableAccuracy: string;
    tableStrain: string;
    tableSource: string;
    sourceLive: string;
    sourceDemo: string;
    profileTitle: string;
    profileEmpty: string;
    milestonesTitle: string;
    milestones: {
      rangeMeasured: { title: string; desc: string };
      firstCleanHold: { title: string; desc: string };
      zeroStrainSession: { title: string; desc: string };
      threeLiveSessions: { title: string; desc: string };
    };
    locked: string;
    unlocked: string;
  };
  cases: {
    title: string;
    subtitle: string;
    problemLabel: string;
    typicalAppLabel: string;
    ourMeasurementLabel: string;
    outcomeLabel: string;
    items: {
      id: string;
      title: string;
      context: string;
      problem: string;
      typicalApp: string;
      ourMeasurement: string;
      outcome: string;
      metrics: string;
    }[];
  };
  method: {
    title: string;
    subtitle: string;
    cards: {
      id: string;
      title: string;
      formula: string;
      explanation: string;
      threshold: string;
    }[];
    honestyNoteTitle: string;
    honestyNoteBody: string;
  };
  roadmap: {
    title: string;
    subtitle: string;
    phases: {
      phase: string;
      title: string;
      cost: string;
      items: string[];
    }[];
  };
  footer: {
    tagline: string;
    privacy: string;
    workingNameNote: string;
  };
  diction: {
    title: string;
    subtitle: string;
    liveMode: string;
    resetBtn: string;
    targetRate: string;
    spmUnit: string;
    honestScopeNote: string;
    presets: {
      balanced: string;
      rushed: string;
      monotone: string;
      muffled: string;
    };
    presetDescs: {
      balanced: string;
      rushed: string;
      monotone: string;
      muffled: string;
    };
    metrics: {
      rate: string;
      prosody: string;
      clarity: string;
      pause: string;
      run: string;
    };
    verdicts: {
      SILENCE: { label: string; detail: string };
      RUSHED: { label: string; detail: string };
      MONOTONE: { label: string; detail: string };
      MUFFLED: { label: string; detail: string };
      BALANCED: { label: string; detail: string };
      CHOPPY: { label: string; detail: string };
    };
  };
  devNote: {
    eyebrow: string;
    title: string;
    body: string;
    compactLabel: string;
    bodyShort: string;
    signature: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  tr: {
    nav: {
      studio: 'Stüdyo',
      overview: 'Genel',
      method: 'Matematik',
      cases: 'Gerçek Örnekler',
      roadmap: 'Yol Haritası',
      openStudio: 'Analizi Başlat',
    },
    hero: {
      eyebrow: 'İstemci taraflı ses akustiği ve şan kalibrasyonu',
      title: 'Sahte övgü yok. Gerçek frekans, sapma ve zorlama ölçümü var.',
      subtitle:
        'Bir notayı tutturamadığında "Harika gidiyorsun" demez. Tarayıcıda doğrudan YIN temel frekans kestirimi, Radix-2 FFT spektral merkezi ve harmonik-gürültü oranı (HNR) hesaplayarak sesini olduğu gibi ölçer.',
      ctaPrimary: 'Canlı Analizi Aç',
      ctaSecondary: 'Gerçek Hayat Örnekleri',
      specLatency: 'İşleme yeri',
      specPrivacy: 'Ses gizliliği',
      specCost: 'Sunucu / API maliyeti',
      specFormula: 'Çekirdek yöntem',
    },
    studio: {
      moduleSinging: 'Şan Dersi',
      moduleDiction: 'Diksiyon Eğitimi',
      sectionTitle: 'Canlı Akustik Ölçüm İstasyonu',
      sectionSub:
        'Mikrofonunu bağlayabilir veya yerleşik sinyal simülatörüyle motorun detone, temiz ve bağırmalı sesleri nasıl ayırt ettiğini anında test edebilirsin.',
      modeLive: 'Serbest Ölçüm',
      modeDemo: 'Sinyal Testi',
      modeRange: 'Aralık Testi',
      modeExercise: 'Egzersiz',
      startMic: 'Mikrofonu Başlat',
      stopMic: 'Durdur',
      micHint: 'Ses verisi cihazından dışarı çıkmaz; analiz tamamen tarayıcı belleğinde çalışır.',
      micErrorDenied: 'Mikrofon izni reddedildi. Tarayıcı ayarlarından izin ver veya Sinyal Testi sekmesini kullan.',
      micErrorUnsupported: 'Bu tarayıcı mikrofon akışını desteklemiyor. Sinyal Testi sekmesinden motoru deneyebilirsin.',
      demoNote:
        'Aşağıdaki sinyaller sentezlenmiş ses dalgalarıdır; doğrudan canlı mikrofonun geçtiği aynı YIN + FFT + HNR hattından geçirilir.',
      demoPresets: {
        clean: 'Temiz Nota',
        flat: 'Pes Sapma (-38c)',
        off_pitch: 'Ton Dışı (+128c)',
        vibrato: 'Kontrollü Vibrato',
        strain: 'Bağırma / Zorlama',
      },
      demoPresetDescs: {
        clean: 'Hedef frekansa yakın, düşük gürültülü ve kararlı ton.',
        flat: 'Yarım sesten az ama kulakla net duyulan pes kayma.',
        off_pitch: 'Bir yarım sesten fazla tiz; hedef nota tutturulmamış.',
        vibrato: 'Saniyede ~5.6 salınımlı sağlıklı vibrato deseni.',
        strain: 'Yüksek RMS, kırpılma ve sert üst harmonikler (puanlanmaz).',
      },
      targetNote: 'Hedef Nota',
      detectedNote: 'Algılanan',
      referencePitch: 'Referans A4',
      playRefTone: 'Piyano Sesi Çal',
      semitoneDown: 'Yarım ses pesleştir',
      semitoneUp: 'Yarım ses tizleştir',
      noSignal: 'Sinyal bekleniyor',
      meterFlat: 'PES',
      meterSharp: 'TİZ',
      meterInTune: 'TONDA',
      metrics: {
        freq: 'Frekans',
        cents: 'Sapma',
        hnr: 'HNR (Temizlik)',
        level: 'Seviye',
        centroid: 'Spektral Merkez',
        stability: 'Std. Sapma',
        vibrato: 'Vibrato Hızı',
        confidence: 'YIN Güven',
        clipping: 'Kırpılma',
      },
      verdicts: {
        SILENCE: {
          label: 'Sessizlik',
          detail: 'Eşik değerinin (-46 dBFS) altında anlamlı bir ses sinyali algılanmadı.',
        },
        UNVOICED_NOISE: {
          label: 'Tonlanmamış Gürültü / Nefes',
          detail: 'Belirgin bir temel frekans yok. Mikrofon mesafesini ve sesin netliğini kontrol et.',
        },
        SHOUTING_STRAIN: {
          label: 'Zorlama / Bağırma Tespit Edildi',
          detail:
            'Aşırı ses basıncı, kırpılma veya sert üst harmonik yoğunluğu var. Bu doğru şarkı söyleyişi değildir; bu kare geçersiz sayıldı.',
        },
        OFF_PITCH: {
          label: 'Ton Dışı (Yanlış Nota)',
          detail: 'Hedef notadan en az yarım ses (50 cent) uzaktasın. Önce piyano referansını dinleyip sesi yavaşça eşleştir.',
        },
        MINOR_DRIFT: {
          label: 'Küçük Sapma',
          detail: 'Doğru notaya yakınsın fakat tolerans bandının dışındasın. Diyafram desteğini koruyarak merkeze çek.',
        },
        UNSTABLE: {
          label: 'Kararsız / Titreyen Ton',
          detail: 'Frekans kontrollü bir vibrato dışında fazla dalgalanıyor. Nefes çıkışını daha sabit tut.',
        },
        IN_TUNE: {
          label: 'Hedef Tonda',
          detail: 'Frekans sapması ve ses temizliği belirlenen tolerans aralığında.',
        },
      },
      spectrumTitle: 'FFT Harmonik Spektrum (0 - 4.8 kHz)',
      traceTitle: 'Zaman İçinde Cent Sapması',
      range: {
        title: 'Dürüst Ses Aralığı Taraması',
        desc: 'Zorlamadan, rahatça çıkarabildiğin en pes ve en tiz notayı sırayla tut. Bağırma ve kırpılma tespit edilen kareler ölçüme dahil edilmez.',
        startScan: 'Taramayı Başlat',
        stopAndSave: 'Bitir ve Kaydet',
        lowest: 'En Pes Rahat Nota',
        highest: 'En Tiz Rahat Nota',
        spanSemitones: 'Rahat Aralık',
        classification: 'Ön Ses Sınıfı',
        strainRejectedNote: 'Zorlama olarak reddedilen kare',
        needMoreSamples: 'Geçerli bir aralık için en az 8 yarım seslik temiz veri gerekiyor.',
        savedBanner: 'Ses profilin tarayıcı belleğine kaydedildi.',
        classes: {
          bass: 'Bas (Ön Tahmin)',
          baritone: 'Bariton (Ön Tahmin)',
          tenor: 'Tenor (Ön Tahmin)',
          alto: 'Alto (Ön Tahmin)',
          mezzo: 'Mezzo-Soprano (Ön Tahmin)',
          soprano: 'Soprano (Ön Tahmin)',
          unclassified: 'Yetersiz Veri',
        },
      },
      exercise: {
        title: 'Piyano Altyapılı Egzersiz',
        selectLabel: 'Egzersiz',
        startBtn: 'Egzersizi Başlat',
        stopBtn: 'Durdur',
        keyShift: 'Ton Kaydırma',
        tolerance: 'Tolerans',
        stepLabel: 'Adım',
        progressLabel: 'İlerleme',
        summaryTitle: 'Son Oturum Özeti (Ham Veri)',
        avgError: 'Ort. Mutlak Sapma',
        inTunePct: 'Tonda Kalma Oranı',
        strainCount: 'Zorlama Uyarısı',
        scoredFrames: 'Ölçülen Kare',
        demoWarning: 'Simülasyon kaydı — gerçek ses profiline dahil edilmeden ayrı etiketlenir.',
        names: {
          sustain: 'Tek Nota Sabitleme',
          major_third: 'Majör Üçlü & Beşli Arpej',
          five_tone: 'Beş Sesli Gam (1-5-1)',
          octave_glide: 'Beşli ve Oktav Geçişi',
        },
        descs: {
          sustain: 'Tek notayı 3.5 saniye boyunca sapmadan ve titretmeden sabit tut.',
          major_third: 'Aralık kulağını ve perde merkezleme hızını ölçer.',
          five_tone: 'Adım adım çıkarken ve inerken pesleşme eğilimini ortaya çıkarır.',
          octave_glide: 'Register geçişinde bağırmaya kaçıp kaçmadığını test eder.',
        },
      },
    },
    progress: {
      title: 'Gelişim Kaydı ve Doğrulanmış Eşikler',
      subtitle:
        'Buradaki her değer yalnızca gerçekten tamamlanan ölçümlerden üretilir. Veri yoksa sahte ilerleme veya yapay seri gösterilmez.',
      clearBtn: 'Kayıtları Temizle',
      confirmClear: 'Tüm yerel kayıtları sil',
      cancel: 'Vazgeç',
      noSessions: 'Henüz tamamlanmış egzersiz kaydı yok. Yukarıdan bir egzersiz çalıştırdığında ham sonuçlar burada listelenir.',
      tableDate: 'Tarih',
      tableExercise: 'Egzersiz',
      tableAvgCents: 'Ort. Sapma',
      tableAccuracy: 'Tonda Oran',
      tableStrain: 'Zorlama',
      tableSource: 'Kaynak',
      sourceLive: 'Canlı Mikrofon',
      sourceDemo: 'Simülasyon',
      profileTitle: 'Kayıtlı Ses Aralığı Profili',
      profileEmpty: 'Henüz ses aralığı taraması yapılmadı. Aralık Testi sekmesinden ölçebilirsin.',
      milestonesTitle: 'Ölçülebilir Eşikler',
      milestones: {
        rangeMeasured: {
          title: 'İlk Aralık Kalibrasyonu',
          desc: 'Zorlama filtresinden geçmiş en az 8 yarım seslik canlı aralık ölçümü.',
        },
        firstCleanHold: {
          title: 'Düşük Sapma Egzersizi',
          desc: 'Canlı mikrofonda ortalama mutlak sapması 28 cent altında bir egzersiz tamamla.',
        },
        zeroStrainSession: {
          title: 'Zorlamasız Kayıt',
          desc: 'En az 20 ölçüm karesinde sıfır bağırma/kırpılma uyarısı ile oturum bitir.',
        },
        threeLiveSessions: {
          title: 'Tutarlı Ölçüm Alışkanlığı',
          desc: '3 ayrı canlı mikrofon oturumu tamamla.',
        },
      },
      locked: 'Beklemede',
      unlocked: 'Doğrulandı',
    },
    cases: {
      title: 'Gerçek Hayattan Örnekler',
      subtitle:
        'İnsanların şarkı söylerken en sık düştüğü dört akustik hata ve geleneksel uygulamalarla bu ölçüm motoru arasındaki fark.',
      problemLabel: 'Durum',
      typicalAppLabel: 'Tipik Uygulama Tepkisi',
      ourMeasurementLabel: 'Gerçek Akustik Ölçüm',
      outcomeLabel: 'Doğru Müdahale',
      items: [
        {
          id: 'belting-shout',
          title: 'Tiz nakaratta "güçlü söylüyorum" sanıp bağırmak',
          context: 'Evde kulaklık olmadan sevdiği pop parçasının nakaratına çıkan bir öğrenci.',
          problem:
            'Kişi yüksek sese çıkarken diyafram yerine boğazını sıkıyor, sesi kısılıyor ama yüksek volüm verdiği için iyi söylediğini düşünüyor.',
          typicalApp: 'Yüksek volümü enerji olarak algılar ve "Mükemmel performans! %94" gibi sahte bir skor verir.',
          ourMeasurement:
            'RMS seviyesi -9 dBFS üstüne çıktığında, kırpılma oranı >%0.5 ve HNR < 12 dB olduğunda kareyi doğrudan "Zorlama / Bağırma" olarak reddeder.',
          outcome: 'Şarkı tonu 2 yarım ses aşağı kaydırılır; zorlama olmadan temiz tını üretmek hedeflenir.',
          metrics: 'RMS: -8.4 dBFS | HNR: 7.2 dB | Klip: %3.1',
        },
        {
          id: 'flat-sustain',
          title: 'Nota sonunda fark etmeden pesleşmek',
          context: 'Uzun tutulan cümle sonlarında dinleyicinin "bir şey batıyor ama ne?" dediği tipik durum.',
          problem:
            'Nefes azaldığında ses telindeki gerilim düşer ve nota 35-45 cent aşağı kayar. Söyleyen kişi kendi kulağına içeriden (kemik iletimi) duyduğu için bunu fark etmez.',
          typicalApp: 'Aynı yarım ses kutusuna yakın olduğu için yeşil yakmaya devam eder.',
          ourMeasurement:
            '1200 * log2(f / f0) formülüyle -38 cent sapmayı kırmızı/amber olarak çizer ve nefesin sonundaki düşüş eğrisini gösterir.',
          outcome: 'Tek Nota Sabitleme egzersizinde tolerans ±22 cent bandına çekilerek düz çizgi çalışılır.',
          metrics: 'Sapma: -38.4 cent | Std. Sapma: 19.2 c',
        },
        {
          id: 'wrong-key',
          title: 'Orijinal tonunda ısrar edip ses aralığını zorlamak',
          context: 'Bariton aralığındaki birinin Tenor aralığındaki bir eseri orijinal tonunda söylemesi.',
          problem:
            'Sorun kişinin "kötü sesli" olması değil, eserin kendi rahat ses merkezinin 3-4 yarım ses dışında olmasıdır.',
          typicalApp: 'Sabit MP3 altyapısı kullanır; tonu değiştiremez ve kişiyi sürekli başarısız veya zorlanmış bırakır.',
          ourMeasurement:
            'İlk aralık taramasında rahat orta noktayı ölçer ve Web Audio piyano altyapısını tek tuşla kullanıcının tonuna transpoze eder.',
          outcome: 'Egzersiz ve melodiler ses teline zarar vermeden gerçek aralıkta ilerler.',
          metrics: 'Aralık: A2-F4 | Önerilen Transpoze: -3 st',
        },
        {
          id: 'uncontrolled-wobble',
          title: 'Vibrato sanılan kontrolsüz ses titremesi',
          context: 'Boğaz gerginliği veya düzensiz nefes yüzünden sesin hedef nota etrafında geniş salınması.',
          problem:
            'Sağlıklı vibrato genellikle saniyede 4.5-7.0 Hz civarında ve dengeli genliktedir. Düzensiz salınım dinleyiciyi yorar.',
          typicalApp: 'Salınımı algılamaz veya ortalama frekansı alıp düz çizgi gibi kabul eder.',
          ourMeasurement:
            '1.1 saniyelik kayan pencerede standart sapmayı ve sıfır geçiş hızını ölçerek kontrollü vibrato ile titremeyi ayırır.',
          outcome: 'Önce vibratosuz düz ton (straight tone) kararlılığı kazandırılır, ardından kontrollü salınıma geçilir.',
          metrics: 'Salınım: 2.9 Hz | Std. Sapma: 41.5 c',
        },
      ],
    },
    method: {
      title: 'Kullanılan Matematik ve Sinyal İşleme',
      subtitle: 'Hiçbir kapalı kutu veya pazarlama iddiası yok. Her karar aşağıdaki deterministik hesaplamalara dayanır.',
      cards: [
        {
          id: 'yin',
          title: 'YIN Temel Frekans Kestirimi + Parabolik İnterpolasyon',
          formula: "d'(τ) = d(τ) / [(1/τ) Σ d(j)]",
          explanation:
            'Klasik otokorelasyonun oktav hatası üretme sorununu azaltan CMNDF normalizasyonu kullanır. Minimum çevresinde parabolik interpolasyon ile örnekler arası alt-frekans hassasiyeti sağlar.',
          threshold: 'Güven eşiği: d\'(τ) < 0.14 (ana), < 0.36 (gürültülü yedek)',
        },
        {
          id: 'cents',
          title: 'Logaritmik Cent Sapması (Eşit Tamperaman)',
          formula: 'Δc = 1200 · log₂(f_ölçülen / f_hedef)',
          explanation:
            'İnsan kulağı frekansı doğrusal değil logaritmik algılar. Bir yarım ses 100 centtir. 50 cent ve üzeri sapma başka bir notanın bölgesine girmektir.',
          threshold: '≤ ±22–30c Tonda | 30–49c Sapma | ≥ 50c Ton Dışı',
        },
        {
          id: 'hnr',
          title: 'Harmonik-Gürültü Oranı (HNR) ve Kırpılma',
          formula: 'HNR = 10 · log₁₀(r_max / (1 − r_max)) dB',
          explanation:
            'Temiz vokal periyodik dalga üretir ve yüksek HNR verir. Nefes kaçağı, hırıltı veya bağırma periyodikliği bozarak HNR değerini düşürür.',
          threshold: 'RMS > -11.5 dBFS ve HNR < 12 dB → Zorlama Uyarısı',
        },
        {
          id: 'fft',
          title: 'Hann Pencereli Radix-2 FFT ve Spektral Merkez',
          formula: 'C = Σ(f_k · |X_k|) / Σ|X_k|',
          explanation:
            'Gerçek zamanlı 2048 noktalı FFT ile enerjinin frekans bandındaki ağırlık merkezini ve 2.2 kHz üstü sert harmonik oranını hesaplar.',
          threshold: '2.2 kHz üstü oran > %28 + düşük HNR → Sert/Gergin Ton',
        },
      ],
      honestyNoteTitle: 'Mevcut Sınır ve Bir Sonraki Model Adımı',
      honestyNoteBody:
        'Bu sürüm tamamen sıfır boyutlu TypeScript DSP motoru (YIN + FFT + HNR) kullanır ve modern telefon/bilgisayarlarda anında çalışır. İkinci aşamada, yüksek oda yankısı olan ortamlarda daha hassas cümle sonu analizi için ONNX Runtime Web üzerinde çalışan hafif derin öğrenme modelleri (CREPE-tiny / SwiftF0) isteğe bağlı olarak eklenecektir.',
    },
    roadmap: {
      title: 'Öğrenci Bütçesiyle Ticari Yol Haritası',
      subtitle: 'Gereksiz mağaza ve sunucu masrafı olmadan, doğrulanan her aşamadan sonra bir sonrakine geçiş.',
      phases: [
        {
          phase: 'Faz 1 — Şimdi',
          title: 'Web / PWA (Bu Site)',
          cost: '$0 Mağaza / $0 Sunucu',
          items: [
            'iOS, Android ve masaüstünde tarayıcıdan anında erişim',
            'İstemci tarafında analiz (API maliyeti sıfır)',
            'Telifsiz Web Audio piyano ve egzersiz kütüphanesi',
            'Gerçek kullanıcılarla ölçüm eşiklerinin kalibrasyonu',
          ],
        },
        {
          phase: 'Faz 2 — Doğrulama Sonrası',
          title: 'Android / Google Play',
          cost: '$25 Tek Seferlik',
          items: [
            'Aynı kodun Capacitor ile Android paketine dönüştürülmesi',
            '12 test kullanıcısı ile 14 günlük zorunlu kapalı test',
            'ONNX Runtime Web ile isteğe bağlı cümle sonu hassas analiz',
            'Public Domain / anonim türkü MIDI altyapıları',
          ],
        },
        {
          phase: 'Faz 3 — Gelir Oluştuğunda',
          title: 'iOS / App Store & Kurumsallaşma',
          cost: '$99 / Yıl + Vergi Modeli',
          items: [
            'Gelir kanıtlandıktan sonra Apple Developer hesabı açılması',
            'Türkiye için GVK Mük. 20/B (mağaza) veya şahıs şirketi değerlendirmesi',
            'Kullanıcının kendi yerel ses dosyasıyla çalışma modu',
            'Kişiselleştirilmiş 30 günlük akustik gelişim planı',
          ],
        },
      ],
    },
    footer: {
      tagline: 'Ölçülebilir, telifsiz ve sahte övgüden arınmış akustik ses eğitimi.',
      privacy: 'Mikrofon verisi yalnızca tarayıcında işlenir; hiçbir ses kaydı sunucuya gönderilmez.',
      workingNameNote: 'Kalibrato — Bağımsız geliştirici projesi.',
    },
    diction: {
      title: 'Diksiyon ve Konuşma Akustiği',
      subtitle:
        'Metni yüksek sesle oku; hece hızını, nefes duraklamalarını, ünsüz netliğini (2.2 kHz+ enerji oranı) ve perde dinamik aralığını gerçek zamanlı ölç.',
      liveMode: 'Canlı Okuma',
      resetBtn: 'Sıfırla',
      targetRate: 'Hedef Tempo',
      spmUnit: 'hece/dk',
      honestScopeNote:
        'Bu sürüm konuşmanın akustik zarfını, hızını, netliğini ve tonlama aralığını ölçer; Türkçe/İngilizce harf bazlı konuşma tanıma (ASR) ve vurgu denetimi bir sonraki aşamada isteğe bağlı eklenecektir.',
      presets: {
        balanced: 'Dengeli Konuşma',
        rushed: 'Aceleci / Nefessiz',
        monotone: 'Monoton / Düz',
        muffled: 'Boğuk / Yuvarlanan',
      },
      presetDescs: {
        balanced: 'Sabit tempo, yeterli nefes boşluğu ve doğal perde hareketi.',
        rushed: '330+ hece/dk hız, neredeyse sıfır duraklama.',
        monotone: '2 yarım sesin altında dar ve tekdüze tonlama aralığı.',
        muffled: 'Düşük yüksek-frekans enerjisi; yutulan ünsüzler.',
      },
      metrics: {
        rate: 'Konuşma Hızı',
        prosody: 'Tonlama Aralığı',
        clarity: 'Ünsüz Netliği',
        pause: 'Duraklama Oranı',
        run: 'En Uzun Blok',
      },
      verdicts: {
        SILENCE: {
          label: 'Okuma Bekleniyor',
          detail: 'Mikrofonu başlatıp seçili metni doğal konuşma sesinle oku.',
        },
        RUSHED: {
          label: 'Fazla Hızlı / Nefessiz',
          detail: 'Heceler birbirine giriyor ve noktalama duraklamaları atlanıyor. Cümle sonlarında kısa nefes boşluğu bırak.',
        },
        MONOTONE: {
          label: 'Monoton Tonlama',
          detail: 'Ses çok dar bir perde aralığında düz ilerliyor. Anahtar kelimelerde vurgu ve iniş-çıkış ekle.',
        },
        MUFFLED: {
          label: 'Boğuk / Belirsiz Ünsüzler',
          detail: 'Yüksek frekanslı ünsüz enerjisi düşük; hece sonları yuvarlanıyor. Dudak ve dil hareketini belirginleştir.',
        },
        CHOPPY: {
          label: 'Kopuk / Ağır Akış',
          detail: 'Duraklamalar fazla uzun ve hız düşük. Cümle bütünlüğünü koruyarak daha akıcı oku.',
        },
        BALANCED: {
          label: 'Dengeli Okuma',
          detail: 'Tempo, nefes payı, ünsüz netliği ve perde değişimi sağlıklı aralıkta.',
        },
      },
    },
    devNote: {
      eyebrow: 'Geliştiriciden Not',
      title: 'Neden testin ortasında ödeme penceresi yok?',
      body: 'Merhaba, nasılsın? Biliyorum uygulamayı ücretsiz kullanmak hoşuna gidiyor; ben de seni egzersizin tam ortasında ekranı kapatan pencerelerle bölmek istemiyorum. Fakat ben de bağımsız bir geliştiriciyim ve hala öğrenciyim. Temel ölçümlerin yanında projeyi sürdürülebilir kılmak ve yaşam şartlarımı karşılamak için ileri özellikleri ticari hale getirmem gerekiyor. Anlayışın ve emeğe saygın için teşekkürler.',
      compactLabel: 'Geliştirici notu',
      bodyShort:
        'Ölçümün ortasında seni bölmek istemedim. Hala öğrenci ve bağımsız bir geliştiriciyim; projeyi ayakta tutmak ve yaşam şartlarımı karşılamak için ileri özellikleri ileride ücretli sunacağım.',
      signature: '— Kalibrato Geliştiricisi',
    },
  },

  en: {
    nav: {
      studio: 'Studio',
      overview: 'Overview',
      method: 'Math & DSP',
      cases: 'Real Cases',
      roadmap: 'Roadmap',
      openStudio: 'Start Analysis',
    },
    hero: {
      eyebrow: 'Client-side vocal acoustics and singing calibration',
      title: 'No fake praise. Real frequency, deviation, and strain measurement.',
      subtitle:
        'It will not tell you "Great job" when you miss the note. Directly in your browser, it computes YIN fundamental pitch estimation, Radix-2 FFT spectral centroid, and Harmonics-to-Noise Ratio (HNR) to measure your voice honestly.',
      ctaPrimary: 'Open Live Studio',
      ctaSecondary: 'Real-Life Examples',
      specLatency: 'Processing',
      specPrivacy: 'Audio privacy',
      specCost: 'Server / API cost',
      specFormula: 'Core method',
    },
    studio: {
      moduleSinging: 'Singing Studio',
      moduleDiction: 'Diction Training',
      sectionTitle: 'Live Acoustic Measurement Station',
      sectionSub:
        'Connect your microphone or run the built-in signal simulator to inspect how the engine separates clean, flat, off-pitch, and strained vocals.',
      modeLive: 'Free Measure',
      modeDemo: 'Signal Test',
      modeRange: 'Range Test',
      modeExercise: 'Exercise',
      startMic: 'Start Microphone',
      stopMic: 'Stop',
      micHint: 'Audio never leaves your device; all computation runs locally inside browser memory.',
      micErrorDenied: 'Microphone permission denied. Allow access in browser settings or use the Signal Test tab.',
      micErrorUnsupported: 'This browser does not support microphone capture. Try the Signal Test tab instead.',
      demoNote:
        'These test signals are synthesized waveforms passed directly through the exact same YIN + FFT + HNR pipeline used for live microphones.',
      demoPresets: {
        clean: 'Clean Tone',
        flat: 'Flat Drift (-38c)',
        off_pitch: 'Off Pitch (+128c)',
        vibrato: 'Healthy Vibrato',
        strain: 'Shout / Strain',
      },
      demoPresetDescs: {
        clean: 'Centered near the target frequency with low noise and steady pitch.',
        flat: 'Less than a semitone low, yet clearly audible flat drift.',
        off_pitch: 'Over one semitone sharp; target note is missed.',
        vibrato: 'Controlled oscillation around 5.6 Hz within healthy bounds.',
        strain: 'High RMS, clipping, and harsh upper harmonics (rejected).',
      },
      targetNote: 'Target Note',
      detectedNote: 'Detected',
      referencePitch: 'Reference A4',
      playRefTone: 'Play Piano Tone',
      semitoneDown: 'Shift down one semitone',
      semitoneUp: 'Shift up one semitone',
      noSignal: 'Waiting for signal',
      meterFlat: 'FLAT',
      meterSharp: 'SHARP',
      meterInTune: 'IN TUNE',
      metrics: {
        freq: 'Frequency',
        cents: 'Deviation',
        hnr: 'HNR (Clarity)',
        level: 'Level',
        centroid: 'Spectral Centroid',
        stability: 'Std. Dev.',
        vibrato: 'Vibrato Rate',
        confidence: 'YIN Conf.',
        clipping: 'Clipping',
      },
      verdicts: {
        SILENCE: {
          label: 'Silence',
          detail: 'No signal above the noise gate (-46 dBFS) was detected.',
        },
        UNVOICED_NOISE: {
          label: 'Unvoiced Noise / Breath',
          detail: 'No stable fundamental frequency detected. Check mic distance and vowel clarity.',
        },
        SHOUTING_STRAIN: {
          label: 'Strain / Shouting Detected',
          detail:
            'Excessive level, clipping, or harsh upper-harmonic energy detected. This is not healthy singing; this frame is rejected from scoring.',
        },
        OFF_PITCH: {
          label: 'Off Pitch (Wrong Note)',
          detail: 'At least half a semitone (50 cents) away from target. Listen to the piano reference and match slowly.',
        },
        MINOR_DRIFT: {
          label: 'Minor Pitch Drift',
          detail: 'Close to the right note, yet outside the tolerance band. Stabilize breath support and pull toward center.',
        },
        UNSTABLE: {
          label: 'Unstable / Wobbly Pitch',
          detail: 'Pitch oscillates outside a controlled vibrato pattern. Keep airflow steadier.',
        },
        IN_TUNE: {
          label: 'On Target',
          detail: 'Frequency deviation and vocal clarity are within the defined tolerance band.',
        },
      },
      spectrumTitle: 'FFT Harmonic Spectrum (0 - 4.8 kHz)',
      traceTitle: 'Cent Deviation Over Time',
      range: {
        title: 'Honest Vocal Range Scan',
        desc: 'Hold your lowest and highest comfortable notes without pushing. Frames flagged as shouting or clipping are automatically excluded.',
        startScan: 'Start Scan',
        stopAndSave: 'Finish & Save',
        lowest: 'Lowest Comfortable',
        highest: 'Highest Comfortable',
        spanSemitones: 'Comfortable Span',
        classification: 'Preliminary Class',
        strainRejectedNote: 'Frames rejected for strain',
        needMoreSamples: 'At least 8 semitones of clean, unstrained frames are required to save a valid profile.',
        savedBanner: 'Your vocal profile has been saved to local browser storage.',
        classes: {
          bass: 'Bass (Estimate)',
          baritone: 'Baritone (Estimate)',
          tenor: 'Tenor (Estimate)',
          alto: 'Alto (Estimate)',
          mezzo: 'Mezzo-Soprano (Estimate)',
          soprano: 'Soprano (Estimate)',
          unclassified: 'Insufficient Data',
        },
      },
      exercise: {
        title: 'Piano-Guided Exercise',
        selectLabel: 'Exercise',
        startBtn: 'Start Exercise',
        stopBtn: 'Stop',
        keyShift: 'Key Shift',
        tolerance: 'Tolerance',
        stepLabel: 'Step',
        progressLabel: 'Progress',
        summaryTitle: 'Last Session Summary (Raw Data)',
        avgError: 'Avg. Abs. Deviation',
        inTunePct: 'In-Tune Rate',
        strainCount: 'Strain Alerts',
        scoredFrames: 'Scored Frames',
        demoWarning: 'Simulation run — tagged separately from real microphone progress.',
        names: {
          sustain: 'Single-Note Hold',
          major_third: 'Major Triad Arpeggio',
          five_tone: 'Five-Tone Scale (1-5-1)',
          octave_glide: 'Fifth & Octave Transition',
        },
        descs: {
          sustain: 'Hold a single note steady for 3.5 seconds without drifting or wobbling.',
          major_third: 'Tests interval ear accuracy and pitch centering speed.',
          five_tone: 'Exposes flat tendencies while ascending and descending step by step.',
          octave_glide: 'Checks whether register transitions trigger throat pushing or shouting.',
        },
      },
    },
    progress: {
      title: 'Progress Log & Verified Milestones',
      subtitle:
        'Every metric here comes strictly from completed runs. When there is no data, no fake progress bars or streaks are fabricated.',
      clearBtn: 'Clear Records',
      confirmClear: 'Delete all local records',
      cancel: 'Cancel',
      noSessions: 'No completed exercises yet. Run an exercise above to record raw acoustic results.',
      tableDate: 'Date',
      tableExercise: 'Exercise',
      tableAvgCents: 'Avg. Error',
      tableAccuracy: 'In-Tune',
      tableStrain: 'Strain',
      tableSource: 'Source',
      sourceLive: 'Live Mic',
      sourceDemo: 'Simulation',
      profileTitle: 'Saved Vocal Range Profile',
      profileEmpty: 'No vocal range scan saved yet. Measure it inside the Range Test tab.',
      milestonesTitle: 'Measurable Milestones',
      milestones: {
        rangeMeasured: {
          title: 'First Range Calibration',
          desc: 'Complete a live range scan of at least 8 semitones passing the strain filter.',
        },
        firstCleanHold: {
          title: 'Low-Deviation Exercise',
          desc: 'Finish a live microphone exercise with average absolute error under 28 cents.',
        },
        zeroStrainSession: {
          title: 'Zero-Strain Run',
          desc: 'Complete at least 20 scored frames with zero shouting or clipping alerts.',
        },
        threeLiveSessions: {
          title: 'Consistent Tracking',
          desc: 'Complete 3 separate live microphone sessions.',
        },
      },
      locked: 'Pending',
      unlocked: 'Verified',
    },
    cases: {
      title: 'Real-Life Examples',
      subtitle:
        'Four common vocal mistakes people make while practicing alone, and how raw acoustic measurement differs from typical entertainment apps.',
      problemLabel: 'Situation',
      typicalAppLabel: 'Typical App Response',
      ourMeasurementLabel: 'Raw Acoustic Measurement',
      outcomeLabel: 'Correct Action',
      items: [
        {
          id: 'belting-shout',
          title: 'Mistaking shouting for strong singing on a high chorus',
          context: 'A student practicing a pop chorus at home without headphones.',
          problem:
            'They squeeze the throat instead of supporting breath. Their voice gets hoarse, yet high volume tricks them into thinking they sang it powerfully.',
          typicalApp: 'Treats high loudness as energy and prints fake praise like "Amazing performance! 94%".',
          ourMeasurement:
            'When RMS exceeds -11.5 dBFS alongside clipping >0.5% and HNR < 12 dB, the frame is rejected as "Strain / Shouting".',
          outcome: 'Transpose the song 2 semitones down and rebuild a clean, unstrained resonance first.',
          metrics: 'RMS: -8.4 dBFS | HNR: 7.2 dB | Clip: 3.1%',
        },
        {
          id: 'flat-sustain',
          title: 'Going flat at the end of sustained notes',
          context: 'A classic phrasing issue where listeners feel something sounds slightly off.',
          problem:
            'As air runs low, pitch drops 35-45 cents. Because singers hear themselves through bone conduction, they rarely notice.',
          typicalApp: 'Because the pitch is still near the same semitone bucket, the indicator stays green.',
          ourMeasurement:
            'Applies 1200 * log2(f / f0) to expose the -38 cent drop clearly and plots the downward tail over time.',
          outcome: 'Drill Single-Note Hold with a +/-22 cent tolerance band until the curve flattens.',
          metrics: 'Deviation: -38.4 cents | Std. Dev.: 19.2 c',
        },
        {
          id: 'wrong-key',
          title: 'Forcing an uncomfortable original key',
          context: 'A baritone voice forcing a tenor-range melody at the original pitch.',
          problem:
            'The problem is not a "bad voice" — the melody simply sits 3-4 semitones above the singer\'s comfortable range.',
          typicalApp: 'Locked to static MP3 backing tracks that cannot change key, leaving users frustrated.',
          ourMeasurement:
            'Measures the comfortable center during Range Test and shifts the Web Audio piano accompaniment instantly.',
          outcome: 'Train melodies and exercises safely inside the actual vocal range without strain.',
          metrics: 'Range: A2-F4 | Suggested Shift: -3 st',
        },
        {
          id: 'uncontrolled-wobble',
          title: 'Uncontrolled wobble mistaken for vibrato',
          context: 'Jaw or throat tension causing the voice to swing widely around the target note.',
          problem:
            'Healthy vibrato typically oscillates around 4.5-7.0 Hz with balanced depth. Irregular wobble fatigues the listener.',
          typicalApp: 'Smooths the signal over and displays an averaged straight line.',
          ourMeasurement:
            'Measures rolling standard deviation and zero-crossing rate over a 1.1s window to separate healthy vibrato from wobble.',
          outcome: 'Stabilize straight-tone airflow first before introducing controlled oscillation.',
          metrics: 'Rate: 2.9 Hz | Std. Dev.: 41.5 c',
        },
      ],
    },
    method: {
      title: 'Mathematics & Signal Processing',
      subtitle: 'No black-box claims or marketing fluff. Every verdict is derived from the deterministic equations below.',
      cards: [
        {
          id: 'yin',
          title: 'YIN Pitch Estimation + Parabolic Interpolation',
          formula: "d'(τ) = d(τ) / [(1/τ) Σ d(j)]",
          explanation:
            'Uses cumulative mean normalized difference (CMNDF) to reduce octave errors. Parabolic interpolation around the minimum delivers sub-sample frequency precision.',
          threshold: 'Gate: d\'(τ) < 0.14 (primary), < 0.36 (noisy fallback)',
        },
        {
          id: 'cents',
          title: 'Logarithmic Cent Deviation (Equal Temperament)',
          formula: 'Δc = 1200 · log₂(f_measured / f_target)',
          explanation:
            'Human pitch perception is logarithmic. One semitone equals 100 cents. Drifting 50 cents or more enters another note region.',
          threshold: '≤ ±22–30c In Tune | 30–49c Drift | ≥ 50c Off Pitch',
        },
        {
          id: 'hnr',
          title: 'Harmonics-to-Noise Ratio (HNR) & Clipping',
          formula: 'HNR = 10 · log₁₀(r_max / (1 − r_max)) dB',
          explanation:
            'Healthy phonation creates periodic waveforms with high HNR. Breath leakage, rasp, or shouting breaks periodicity and lowers HNR.',
          threshold: 'RMS > -11.5 dBFS & HNR < 12 dB → Strain Alert',
        },
        {
          id: 'fft',
          title: 'Hann-Windowed Radix-2 FFT & Spectral Centroid',
          formula: 'C = Σ(f_k · |X_k|) / Σ|X_k|',
          explanation:
            'Computes a real-time 2048-point FFT to track spectral brightness and upper-harmonic energy concentration above 2.2 kHz.',
          threshold: '>28% energy above 2.2 kHz + low HNR → Harsh Strain',
        },
      ],
      honestyNoteTitle: 'Current Scope & Next Model Upgrade',
      honestyNoteBody:
        'This release runs a zero-bloat TypeScript DSP engine (YIN + FFT + HNR) directly in the browser. In Phase 2, optional post-phrase scoring using lightweight neural pitch models (CREPE-tiny / SwiftF0) via ONNX Runtime Web will be added for reverberant rooms.',
    },
    roadmap: {
      title: 'Commercial Roadmap on a Student Budget',
      subtitle: 'Zero unnecessary store or server fees; move to the next phase only after the previous one is validated.',
      phases: [
        {
          phase: 'Phase 1 — Now',
          title: 'Web / PWA (This Site)',
          cost: '$0 Store / $0 Server',
          items: [
            'Instant browser access across iOS, Android, and desktop',
            'Client-side audio analysis (zero API cost per user)',
            'Royalty-free Web Audio piano and exercise engine',
            'Calibrate honesty thresholds with real test singers',
          ],
        },
        {
          phase: 'Phase 2 — Post-Validation',
          title: 'Android / Google Play',
          cost: '$25 One-Time',
          items: [
            'Wrap the web codebase with Capacitor for Play Store',
            'Complete mandatory 14-day closed test with 12 testers',
            'Add optional ONNX Runtime Web post-phrase neural scoring',
            'Public-domain & folk MIDI accompaniment catalog',
          ],
        },
        {
          phase: 'Phase 3 — Revenue Stage',
          title: 'iOS / App Store & Entity',
          cost: '$99 / Year + Tax Setup',
          items: [
            'Open Apple Developer account once revenue justifies it',
            'Evaluate local tax exemption (e.g. TR GVK 20/B) or sole proprietorship',
            'Local-only user backing-track import (no server upload)',
            'Structured 30-day acoustic calibration plan',
          ],
        },
      ],
    },
    footer: {
      tagline: 'Measurable, royalty-free vocal training without fake praise.',
      privacy: 'Microphone audio stays strictly inside your browser; nothing is uploaded to any server.',
      workingNameNote: 'Kalibrato — Independent developer project.',
    },
    diction: {
      title: 'Diction & Speech Acoustics',
      subtitle:
        'Read the passage aloud to track syllable rate, breathing pauses, consonant definition (2.2 kHz+ energy), and pitch dynamic range in real time.',
      liveMode: 'Live Reading',
      resetBtn: 'Reset',
      targetRate: 'Target Pace',
      spmUnit: 'syl/min',
      honestScopeNote:
        'This release measures acoustic pacing, pauses, consonant clarity, and pitch variation; phoneme-level speech recognition (ASR) is planned as an optional next stage.',
      presets: {
        balanced: 'Balanced Speech',
        rushed: 'Rushed / Breathless',
        monotone: 'Monotone / Flat',
        muffled: 'Muffled / Slurred',
      },
      presetDescs: {
        balanced: 'Steady pace, healthy breathing pauses, and natural pitch movement.',
        rushed: '330+ syllables/min with almost no pauses.',
        monotone: 'Narrow pitch range under 2 semitones; flat delivery.',
        muffled: 'Low upper-frequency energy indicating swallowed consonants.',
      },
      metrics: {
        rate: 'Speaking Rate',
        prosody: 'Pitch Range',
        clarity: 'Consonant Clarity',
        pause: 'Pause Ratio',
        run: 'Longest Run',
      },
      verdicts: {
        SILENCE: {
          label: 'Waiting for Speech',
          detail: 'Start the microphone and read the selected passage in your natural voice.',
        },
        RUSHED: {
          label: 'Too Fast / Breathless',
          detail: 'Syllables are compressing together and punctuation pauses are skipped. Pause briefly at clause breaks.',
        },
        MONOTONE: {
          label: 'Monotone Delivery',
          detail: 'Your voice stays inside a very narrow pitch range. Add gentle lift and landing on key words.',
        },
        MUFFLED: {
          label: 'Muffled Consonants',
          detail: 'High-frequency consonant energy is low; word endings are blending together. Articulate tongue and lip stops cleanly.',
        },
        CHOPPY: {
          label: 'Choppy / Hesitant',
          detail: 'Pauses are long relative to active speech. Connect phrases more fluidly.',
        },
        BALANCED: {
          label: 'Balanced Delivery',
          detail: 'Tempo, pause rhythm, consonant definition, and pitch variation are in a healthy range.',
        },
      },
    },
    devNote: {
      eyebrow: 'Note from the Developer',
      title: 'Why there are no mid-test paywall pop-ups',
      body: 'Hi, how are you? I know using the app for free feels great, and I do not want to interrupt your session with annoying pop-ups right in the middle of an exercise. At the same time, I am an independent developer and still a student. To keep this project alive and cover living costs, I need to make advanced features commercial. Thank you for your understanding.',
      compactLabel: 'Developer note',
      bodyShort:
        'I chose not to interrupt you mid-exercise. I am an independent student developer, and advanced features will be priced sustainably so I can keep building Kalibrato.',
      signature: '— Kalibrato Developer',
    },
  },
};
