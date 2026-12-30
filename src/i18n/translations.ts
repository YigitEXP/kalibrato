export type Locale = 'tr' | 'en';

export interface TranslationDict {
  nav: {
    studio: string;
    overview: string;
    method: string;
    cases: string;
    roadmap: string;
    openStudio: string;
    menuOpen: string;
    menuClose: string;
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
    moduleEnglish: string;
    sectionTitle: string;
    sectionSub: string;
    modeLive: string;
    modeDemo: string;
    modeRange: string;
    modeExercise: string;
    startMic: string;
    stopMic: string;
    micHint: string;
    micLiveBadge: string;
    micErrorDenied: string;
    micErrorDeniedHelp: string;
    micErrorInsecure: string;
    micErrorNoDevice: string;
    micErrorBusy: string;
    micDisconnected: string;
    micSampleRateChanged: string;
    micSilentWarning: string;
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
  auth: {
    loginBtn: string;
    registerBtn: string;
    logoutBtn: string;
    loginTitle: string;
    registerTitle: string;
    loginSubtitle: string;
    registerSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    loginSubmit: string;
    registerSubmit: string;
    noAccount: string;
    haveAccount: string;
    switchToRegister: string;
    switchToLogin: string;
    close: string;
    localNote: string;
    errors: {
      invalidInput: string;
      emailExists: string;
      invalidCredentials: string;
      cryptoUnavailable: string;
    };
  };
  english: {
    title: string;
    subtitle: string;
    scopeLocalBadge: string;
    scopeApproxBadge: string;
    scopeDisclosure: string;
    accentTitle: string;
    accentGoalNote: string;
    demoMode: string;
    liveMode: string;
    resetBtn: string;
    presets: {
      steady: string;
      hesitant: string;
      rushed_flat: string;
    };
    presetDescs: {
      steady: string;
      hesitant: string;
      rushed_flat: string;
    };
    readingTitle: string;
    customTextLabel: string;
    customTextPlaceholder: string;
    useCustomBtn: string;
    targetPaceLabel: string;
    metrics: {
      wpm: string;
      wpmHint: string;
      level: string;
      pauses: string;
      restarts: string;
      pitchRange: string;
      pauseShare: string;
    };
    verdicts: {
      IDLE: { label: string; detail: string };
      STEADY: { label: string; detail: string };
      HESITANT: { label: string; detail: string };
      RUSHED: { label: string; detail: string };
      MONOTONE: { label: string; detail: string };
    };
    logTitle: string;
    logEmpty: string;
    logTypes: {
      pause: string;
      stall: string;
      restart: string;
    };
    connectorsTitle: string;
    connectorsSub: string;
    connectorLabels: {
      structure: string;
      pauseHint: string;
      example: string;
      avoid: string;
    };
    quizTitle: string;
    quizSub: string;
    quizCorrect: string;
    quizWrong: string;
  };
  psychology: {
    title: string;
    body: string;
    cards: {
      title: string;
      text: string;
    }[];
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  tr: {
    nav: {
      studio: 'Stüdyo',
      overview: 'Genel',
      method: 'Nasıl Çalışıyor',
      cases: 'Örnekler',
      roadmap: 'Planım',
      openStudio: 'Stüdyoyu Aç',
      menuOpen: 'Menüyü aç',
      menuClose: 'Menüyü kapat',
    },
    hero: {
      eyebrow: 'Tarayıcıda şan ve diksiyon çalışması',
      title: 'Sesin ne kadar sapıyorsa, ekranda da tam olarak onu görürsün.',
      subtitle:
        'Şarkı söylerken ya da yüksek sesle okurken insan kendi kulağına kolayca aldanıyor. Kalibrato mikrofonundan gelen sesi doğrudan tarayıcında analiz edip notayı, sapmayı ve boğazındaki zorlamayı net sayılarla önüne koyar.',
      ctaPrimary: 'Mikrofonu Aç ve Dene',
      ctaSecondary: 'Sık Yapılan Hataları Gör',
      specLatency: 'Çalışma şekli',
      specPrivacy: 'Kayıt gizliliği',
      specCost: 'Başlangıç',
      specFormula: 'Kullanılan yöntem',
    },
    studio: {
      moduleSinging: 'Şan Dersi',
      moduleDiction: 'Diksiyon Eğitimi',
      moduleEnglish: 'İngilizce',
      sectionTitle: 'Ölçüm Ekranı',
      sectionSub:
        'Mikrofonunu açıp hemen sesini deneyebilirsin. İstersen hazır test sinyallerine tıklayıp temiz, pesleşmiş veya bağırmalı bir seste ekranın nasıl tepki verdiğini gör.',
      modeLive: 'Serbest Ölçüm',
      modeDemo: 'Hazır Test Sesleri',
      modeRange: 'Ses Aralığı',
      modeExercise: 'Egzersiz',
      startMic: 'Mikrofonu Aç',
      stopMic: 'Durdur',
      micHint: 'Sesin bilgisayarından ya da telefonundan çıkmaz; analiz tarayıcının içinde yapılır.',
      micLiveBadge: 'Canlı Mikrofon',
      micErrorDenied: 'Mikrofon izni kapalı görünüyor.',
      micErrorDeniedHelp:
        'İzin vermek için: Masaüstü tarayıcılarda adres çubuğunun solundaki ayar/kilit simgesinden Mikrofon iznini “İzin Ver” yap. iPhone/iPad Safari’de adres çubuğundaki “aA” veya sayfa ayarları simgesinden Web Sitesi Ayarları → Mikrofon → İzin Ver seçeneğini açıp tekrar dene.',
      micErrorInsecure:
        'Güvenli bağlantı (HTTPS) olmadan tarayıcılar mikrofon erişimini kapatır. Siteyi https://kalibrato.vercel.app veya localhost üzerinden aç.',
      micErrorNoDevice:
        'Takılı bir mikrofon bulunamadı. Kulaklık ya da mikrofon bağlantısını kontrol edip tekrar dene.',
      micErrorBusy:
        'Mikrofon şu an başka bir uygulama tarafından kullanılıyor olabilir. Diğer uygulamayı kapatıp tekrar dene.',
      micDisconnected:
        'Mikrofon bağlantısı kesildi. Cihazı kontrol edip yeniden başlatabilirsin.',
      micSampleRateChanged:
        'Ses girişinin örnekleme hızı değişti (ör. Bluetooth veya kulaklık geçişi). Önceki geçmiş sıfırlandı; analiz yeni hızda sürüyor.',
      micSilentWarning:
        'Yaklaşık 4 saniyedir mikrofon tamamen sessiz görünüyor. Kulaklık düğmesini, sistem ses girişini veya yanlış Bluetooth mikrofon seçimini kontrol et.',
      micErrorUnsupported: 'Bu tarayıcı mikrofon erişimini desteklemiyor. Hazır test seslerinden motoru deneyebilirsin.',
      demoNote:
        'Bu örnekler canlı mikrofonla aynı analizden geçer; ekranın neyi nasıl yakaladığını görmen için burada duruyor.',
      demoPresets: {
        clean: 'Temiz Nota',
        flat: 'Pes Kayma (-38c)',
        off_pitch: 'Ton Dışı (+128c)',
        vibrato: 'Doğal Vibrato',
        strain: 'Bağırma / Zorlama',
      },
      demoPresetDescs: {
        clean: 'Hedef notaya oturmuş, sabit ve temiz bir ton.',
        flat: 'Kulağa biraz alçak gelen, hafif pes kaymış bir ses.',
        off_pitch: 'Hedef notadan bir yarım sesten fazla tizde kalmış.',
        vibrato: 'Saniyede yaklaşık 5.6 kez salınan dengeli vibrato.',
        strain: 'Yüksek volümlü, kırpılmış ve boğazdan itilmiş ses.',
      },
      targetNote: 'Hedef Nota',
      detectedNote: 'Söylediğin Nota',
      referencePitch: 'Referans A4',
      playRefTone: 'Referans Sesi Dinle',
      semitoneDown: 'Yarım ses pesleştir',
      semitoneUp: 'Yarım ses tizleştir',
      noSignal: 'Ses bekleniyor',
      meterFlat: 'PES',
      meterSharp: 'TİZ',
      meterInTune: 'TONDA',
      metrics: {
        freq: 'Frekans',
        cents: 'Sapma',
        hnr: 'Ses Temizliği (HNR)',
        level: 'Seviye',
        centroid: 'Parlaklık (Merkez)',
        stability: 'Oynama Payı',
        vibrato: 'Vibrato Hızı',
        confidence: 'YIN Güveni',
        clipping: 'Kırpılma',
      },
      verdicts: {
        SILENCE: {
          label: 'Sessizlik',
          detail: 'Henüz -46 dBFS üstünde bir ses gelmiyor.',
        },
        UNVOICED_NOISE: {
          label: 'Belirsiz Ses / Nefes',
          detail: 'Net bir nota yakalanamadı. Mikrofona biraz daha yakın konuşup sesli harfi uzatmayı dene.',
        },
        SHOUTING_STRAIN: {
          label: 'Zorlama Var',
          detail:
            'Ses aşırı yüksek, kırpılıyor ya da boğazdan itildiği için sertleşiyor. Bu kareyi puana katmadım; önce biraz kısık ve rahat dene.',
        },
        OFF_PITCH: {
          label: 'Başka Bir Nota',
          detail: 'Hedef notadan en az yarım ses (50 cent) uzaktasın. Önce piyano sesini bir kez dinleyip üstüne oturmaya çalış.',
        },
        MINOR_DRIFT: {
          label: 'Biraz Kaymış',
          detail: 'Doğru notanın civarındasın ama tam ortasında değil. Nefesi sabit tutup sesi yavaşça merkeze çek.',
        },
        UNSTABLE: {
          label: 'Ses Dalgalanıyor',
          detail: 'Ton hedef etrafında biraz fazla geziyor. Çeneyi gevşetip nefesi daha düz ver.',
        },
        IN_TUNE: {
          label: 'Yerinde',
          detail: 'Hem frekans hem de ses temizliği rahat bir aralıkta duruyor.',
        },
      },
      spectrumTitle: 'Ses Spektrumu (0 - 4.8 kHz)',
      traceTitle: 'Anlık Sapma Çizgisi',
      range: {
        title: 'Rahat Ses Aralığın',
        desc: 'Kendini zorlamadan çıkabildiğin en pes ve en tiz notayı sırayla tut. Bağırma ya da kırpılma yakalanan kareler dışarıda bırakılır.',
        startScan: 'Ölçüme Başla',
        stopAndSave: 'Bitir ve Kaydet',
        lowest: 'En Pes Rahat Nota',
        highest: 'En Tiz Rahat Nota',
        spanSemitones: 'Rahat Genişlik',
        classification: 'Tahmini Aralık',
        strainRejectedNote: 'Zorlama diye atılan kare',
        needMoreSamples: 'Kaydetmek için temiz söylenmiş en az 8 yarım seslik aralık gerekiyor.',
        savedBanner: 'Aralık bilgin tarayıcına kaydedildi.',
        classes: {
          bass: 'Bas (Ön Tahmin)',
          baritone: 'Bariton (Ön Tahmin)',
          tenor: 'Tenor (Ön Tahmin)',
          alto: 'Alto (Ön Tahmin)',
          mezzo: 'Mezzo-Soprano (Ön Tahmin)',
          soprano: 'Soprano (Ön Tahmin)',
          unclassified: 'Veri Yetersiz',
        },
      },
      exercise: {
        title: 'Piyano Eşliğinde Egzersiz',
        selectLabel: 'Egzersiz',
        startBtn: 'Egzersizi Başlat',
        stopBtn: 'Durdur',
        keyShift: 'Ton Kaydırma',
        tolerance: 'Tolerans',
        stepLabel: 'Adım',
        progressLabel: 'İlerleme',
        summaryTitle: 'Oturum Sonucu',
        avgError: 'Ort. Sapma',
        inTunePct: 'Tonda Kalma',
        strainCount: 'Zorlama Uyarısı',
        scoredFrames: 'Ölçülen Kare',
        demoWarning: 'Bu bir test sinyali kaydı; canlı mikrofon sonuçlarından ayrı tutulur.',
        names: {
          sustain: 'Tek Nota Tutma',
          major_third: 'Üçlü ve Beşli Arpej',
          five_tone: 'Beş Sesli Gam (1-5-1)',
          octave_glide: 'Beşli ve Oktav Geçişi',
        },
        descs: {
          sustain: 'Tek bir notayı 3.5 saniye boyunca aşağı ya da yukarı kaçırmadan tut.',
          major_third: 'Bir notadan diğerine geçerken kulağının ne kadar çabuk oturduğunu gör.',
          five_tone: 'Adım adım inip çıkarken hangi noktada pesleştiğini yakala.',
          octave_glide: 'Tize zıplarken boğaza yüklenip yüklenmediğini kontrol et.',
        },
      },
    },
    progress: {
      title: 'Kayıtların',
      subtitle:
        'Buradaki sayılar yalnızca senin bitirdiğin ölçümlerden gelir. Henüz çalışma yoksa ekranı boş yere doldurmadım.',
      clearBtn: 'Kayıtları Sil',
      confirmClear: 'Evet, hepsini sil',
      cancel: 'Vazgeç',
      noSessions: 'Henüz kayıtlı bir egzersiz yok. Yukarıdan bir tanesini bitirince sonuçlar buraya düşer.',
      tableDate: 'Tarih',
      tableExercise: 'Egzersiz',
      tableAvgCents: 'Ort. Sapma',
      tableAccuracy: 'Tonda Kalma',
      tableStrain: 'Zorlama',
      tableSource: 'Kaynak',
      sourceLive: 'Mikrofon',
      sourceDemo: 'Test Sinyali',
      profileTitle: 'Kayıtlı Ses Aralığın',
      profileEmpty: 'Henüz aralık ölçümü yapmadın. Ses Aralığı sekmesinden iki dakikada çıkarabilirsin.',
      milestonesTitle: 'Kilometre Taşları',
      milestones: {
        rangeMeasured: {
          title: 'İlk Aralık Ölçümü',
          desc: 'Zorlama filtresinden geçen en az 8 yarım seslik bir canlı aralık kaydı.',
        },
        firstCleanHold: {
          title: 'Temiz Bir Egzersiz',
          desc: 'Canlı mikrofonda ortalama sapması 28 cent altında bir egzersiz bitir.',
        },
        zeroStrainSession: {
          title: 'Zorlamasız Tur',
          desc: 'En az 20 ölçüm karesini hiç bağırma uyarısı almadan tamamla.',
        },
        threeLiveSessions: {
          title: 'Üç Canlı Kayıt',
          desc: 'Mikrofonla üç ayrı egzersiz oturumu bitir.',
        },
      },
      locked: 'Açılmadı',
      unlocked: 'Tamam',
    },
    cases: {
      title: 'Sık Yapılan Hatalar',
      subtitle:
        'Tek başına çalışırken insanların fark etmeden düştüğü dört durum ve burada ekranda ne gördüğün.',
      problemLabel: 'Ne oluyor?',
      typicalAppLabel: 'Genelde neyle karşılaşıyorsun?',
      ourMeasurementLabel: 'Burada ne görüyorsun?',
      outcomeLabel: 'Ne yapmalı?',
      items: [
        {
          id: 'belting-shout',
          title: 'Tiz nakaratta bağırdığını fark etmemek',
          context: 'Evde kulaklıksız sevdiği şarkının nakaratına giren biri.',
          problem:
            'Nefesi alttan desteklemek yerine boğazı sıkıyor. Ses kısılıyor ama odaya yüksek çıktığı için kulağına güçlü geliyor.',
          typicalApp: 'Yüksek volümü başarı sayıp “Harika performans, %94!” yazıp geçiyor.',
          ourMeasurement:
            'Seviye -11.5 dBFS üstüne çıktığında, kırpılma ve düşük HNR aynı anda görünüyorsa o kareyi “Zorlama” diye işaretleyip puan dışı bırakıyor.',
          outcome: 'Tonu iki yarım ses aşağı alıp önce aynı yeri rahat ve temiz çıkarmayı dene.',
          metrics: 'RMS: -8.4 dBFS | HNR: 7.2 dB | Klip: %3.1',
        },
        {
          id: 'flat-sustain',
          title: 'Uzun notanın sonunda hafifçe düşmek',
          context: 'Dinleyicinin “bir yer biraz batıyor ama neresi?” dediği o klasik an.',
          problem:
            'Nefes azaldıkça ses 35-45 cent aşağı kayıyor. Kendi sesini içeriden duyduğun için bunu çoğu zaman yakalayamıyorsun.',
          typicalApp: 'Hâlâ aynı nota kutusuna yakın olduğu için yeşil yanmaya devam ediyor.',
          ourMeasurement:
            '1200 · log₂(f / f₀) hesabıyla o -38 cent düşüşü çizgi üzerinde açıkça gösteriyor.',
          outcome: 'Tek Nota Tutma egzersizinde son saniyeye kadar çizgiyi düz tutmaya odaklan.',
          metrics: 'Sapma: -38.4 cent | Oynama: 19.2 c',
        },
        {
          id: 'wrong-key',
          title: 'Kendi aralığına uymayan tonda ısrar etmek',
          context: 'Bariton sesli birinin tenor şarkısını orijinal tonunda söylemeye çalışması.',
          problem:
            'Çoğu zaman mesele “sesinin kötü olması” değil, şarkının senin rahat bölgenin 3-4 yarım ses yukarısında durmasıdır.',
          typicalApp: 'Hazır MP3 altyapıyı çaldığı için tonu değiştiremiyor; seni hep aynı zor yerde bırakıyor.',
          ourMeasurement:
            'Aralık ölçümünden sonra piyano eşliğini tek tıkla kendi tonuna kaydırabiliyorsun.',
          outcome: 'Egzersizleri boğazını zorlamadan kendi rahat merkezinde çalış.',
          metrics: 'Aralık: A2-F4 | Önerilen Kaydırma: -3 st',
        },
        {
          id: 'uncontrolled-wobble',
          title: 'Titreyen sesi vibrato sanmak',
          context: 'Çene ya da boğaz kasıldığında sesin notanın etrafında geniş geniş sallanması.',
          problem:
            'Dengeli vibrato genelde saniyede 4.5-7 kez salınır. Daha yavaş ve düzensiz dalgalanma kulağı çabuk yorar.',
          typicalApp: 'Dalgalanmayı yumuşatıp ortalamasını düz bir çizgi gibi gösteriyor.',
          ourMeasurement:
            'Son 1.1 saniyedeki oynamayı ve salınım hızını ayrı ayrı ölçüp ikisini birbirinden ayırıyor.',
          outcome: 'Önce vibratosuz düz bir nota tutmayı oturt, ardından salınıma geç.',
          metrics: 'Hız: 2.9 Hz | Oynama: 41.5 c',
        },
      ],
    },
    method: {
      title: 'Arka Planda Neler Hesaplanıyor?',
      subtitle: 'Merak ediyorsan ekranın karar verirken kullandığı dört temel hesap aşağıda.',
      cards: [
        {
          id: 'yin',
          title: 'YIN Temel Frekans Hesabı',
          formula: "d'(τ) = d(τ) / [(1/τ) Σ d(j)]",
          explanation:
            'Sesi yarım oktav ya da bir oktav yanlış yakalama ihtimalini düşürmek için kümülatif normalize fark (CMNDF) kullanıyorum. Parabolik düzeltme ile örnekler arasındaki gerçek frekansı daha ince okuyor.',
          threshold: "Eşik: d'(τ) < 0.14 (ana), < 0.36 (gürültülü ortam)",
        },
        {
          id: 'cents',
          title: 'Cent Sapması',
          formula: 'Δc = 1200 · log₂(f_ölçülen / f_hedef)',
          explanation:
            'Kulağımız frekans farkını doğrusal değil logaritmik duyar. Bir yarım ses 100 cent eder; 50 cent geçtiğinde artık başka bir notanın bölgesine girmiş sayılırsın.',
          threshold: '≤ ±22–30c Tonda | 30–49c Sapma | ≥ 50c Ton Dışı',
        },
        {
          id: 'hnr',
          title: 'Harmonik-Gürültü Oranı (HNR)',
          formula: 'HNR = 10 · log₁₀(r_max / (1 − r_max)) dB',
          explanation:
            'Rahat çıkan bir ses düzenli dalga üretir ve HNR değeri yükselir. Hırıltı, nefes kaçağı ya da bağırma bu düzeni bozduğu için HNR hemen düşer.',
          threshold: 'RMS > -11.5 dBFS ve HNR < 12 dB → Zorlama Uyarısı',
        },
        {
          id: 'fft',
          title: 'FFT ve Spektral Merkez',
          formula: 'C = Σ(f_k · |X_k|) / Σ|X_k|',
          explanation:
            '2048 noktalı FFT ile sesin enerjisinin hangi frekansta toplandığına bakıyorum. 2.2 kHz üstü aşırı sivrilirse gergin ya da sert bir çıkış olduğunu anlayabiliyoruz.',
          threshold: '2.2 kHz üstü > %28 + düşük HNR → Sert Ton',
        },
      ],
      honestyNoteTitle: 'Bu sürümün sınırı',
      honestyNoteBody:
        'Şu an her şey tarayıcıda çalışan hafif bir DSP motoruyla dönüyor; telefon ve bilgisayarda bekleme yapmadan açılmasının sebebi bu. Çok yankılı odalarda cümle sonu analizini daha da keskinleştirmek için ileride tarayıcıda çalışan küçük bir derin öğrenme modeli eklemeyi düşünüyorum.',
    },
    roadmap: {
      title: 'Sırada Ne Var?',
      subtitle: 'Kalibrato şu an çalışan bir ilk sürüm. Önümüzdeki dönemde eklemeyi planladığım şeyler kısaca şöyle.',
      phases: [
        {
          phase: 'Şu an',
          title: 'Canlı Web Sürümü',
          cost: 'Kullanıma açık',
          items: [
            'Şan ve diksiyon için ayrı iki ölçüm ekranı',
            'Mikrofon izni vermeden denenebilen hazır test sinyalleri',
            'Ton kaydırmalı piyano eşliği ve dört temel egzersiz',
            'Ses kaydını dışarı göndermeden yerel analiz',
          ],
        },
        {
          phase: 'Yakında',
          title: 'Daha İnce Analiz',
          cost: 'Geliştirme aşamasında',
          items: [
            'Yankılı odalar için cümle sonu detaylı perde analizi',
            'Diksiyon tarafında kelime bazlı vurgu ve telaffuz kontrolü',
            'Anonim türkü ve klasik melodilerden oluşan ek egzersiz setleri',
            'Gerçek kullanıcı geri bildirimlerine göre eşik ayarlamaları',
          ],
        },
        {
          phase: 'Sonrası',
          title: 'Kişisel Çalışma Programı',
          cost: 'Planlanan özellikler',
          items: [
            'Haftalık ilerleme grafikleri ve kıyaslamalar',
            'Ses aralığına göre önerilen günlük 10 dakikalık rutinler',
            'Kendi bilgisayarındaki ses dosyasını yüklemeden yerel çalıştırma',
            'İleri analiz modülleri için üyelik seçenekleri',
          ],
        },
      ],
    },
    footer: {
      tagline: 'Sesini olduğu gibi ölçen şan ve diksiyon aracı.',
      privacy: 'Mikrofon verin yalnızca tarayıcında işlenir; hiçbir kayıt saklanmaz ya da gönderilmez.',
      workingNameNote: 'Kalibrato',
    },
    diction: {
      title: 'Diksiyon ve Konuşma Ölçümü',
      subtitle:
        'Aşağıdaki metni yüksek sesle oku. Hece hızını, nefes aralarını, ünsüz netliğini ve tonlama aralığını canlı olarak takip edebilirsin.',
      liveMode: 'Canlı Okuma',
      resetBtn: 'Sıfırla',
      targetRate: 'İdeal Tempo',
      spmUnit: 'hece/dk',
      honestScopeNote:
        'Bu modül konuşmanın hızını, duraklamalarını, ünsüz enerjisini ve tonlama aralığını ölçer; harf harf telaffuz tanıma sonraki aşamalarda eklenecek.',
      presets: {
        balanced: 'Dengeli Konuşma',
        rushed: 'Aceleci / Nefessiz',
        monotone: 'Düz / Monoton',
        muffled: 'Boğuk / Yuvarlanan',
      },
      presetDescs: {
        balanced: 'Rahat hız, yerinde nefes boşlukları ve doğal tonlama.',
        rushed: 'Dakikada 330+ hece, neredeyse hiç durmadan okuma.',
        monotone: '2 yarım sesin altında kalan düz bir ses çizgisi.',
        muffled: 'Yüksek frekansların zayıf kaldığı, yutulmuş ünsüzler.',
      },
      metrics: {
        rate: 'Konuşma Hızı',
        prosody: 'Tonlama Aralığı',
        clarity: 'Ünsüz Netliği',
        pause: 'Duraklama Payı',
        run: 'En Uzun Blok',
      },
      verdicts: {
        SILENCE: {
          label: 'Okuma Bekleniyor',
          detail: 'Mikrofonu açıp seçili metni normal konuşma sesinle oku.',
        },
        RUSHED: {
          label: 'Biraz Hızlı Gidiyorsun',
          detail: 'Heceler sıkışmaya ve virgüller atlanmaya başlamış. Cümle aralarında küçük bir nefes payı bırak.',
        },
        MONOTONE: {
          label: 'Tonlama Düz Kalmış',
          detail: 'Ses çok dar bir aralıkta ilerliyor. Önemli gördüğün kelimelerde hafifçe yükselip inmeyi dene.',
        },
        MUFFLED: {
          label: 'Ünsüzler Belirsiz',
          detail: 'Kelime sonları birbirine karışıyor gibi. Dudak ve dil vuruşlarını biraz daha belirgin yap.',
        },
        CHOPPY: {
          label: 'Aralar Fazla Uzun',
          detail: 'Duraklamalar uzayınca akış kopuyor. Cümleyi tek nefeste daha rahat bağlamaya çalış.',
        },
        BALANCED: {
          label: 'Gayet Dengeli',
          detail: 'Tempo, nefes araları, netlik ve tonlama yerinde görünüyor.',
        },
      },
    },
    devNote: {
      eyebrow: 'Kısa Bir Not',
      title: 'Şu an ücretsiz, ileride bazı bölümler ücretli olacak',
      body: 'Bu arada şunu da açıkça söyleyeyim: Egzersizin tam ortasında ekranı kapatan ödeme pencerelerinden ben de nefret ediyorum, o yüzden burada öyle bir şey yok. Kalibrato şu an tamamen ücretsiz açık. İleride geliştirmeyi sürdürebilmek için bazı ileri analiz özelliklerini ücretli sunmayı planlıyorum; temel ölçüm araçları ise erişilebilir kalmaya devam edecek.',
      compactLabel: 'Kısa not',
      bodyShort:
        'Testin ortasında seni bölmek istemedim. Kalibrato şu an ücretsiz; ileride yalnızca bazı ileri özellikler ücretli olacak.',
      signature: '— Kalibrato',
    },
    auth: {
      loginBtn: 'Giriş Yap',
      registerBtn: 'Kayıt Ol',
      logoutBtn: 'Çıkış',
      loginTitle: 'Hesabına giriş yap',
      registerTitle: 'Yerel hesap oluştur',
      loginSubtitle: 'Kayıtların ve ses aralığı bilgin kendi profilinde tutulur.',
      registerSubtitle: 'Kısa bir hesap aç; şan kayıtların misafir oturumundan ayrı saklansın.',
      nameLabel: 'Adın',
      namePlaceholder: 'Örn. Deniz',
      emailLabel: 'E-posta',
      emailPlaceholder: 'ornek@mail.com',
      passwordLabel: 'Şifre',
      passwordPlaceholder: 'En az 6 karakter',
      loginSubmit: 'Giriş Yap',
      registerSubmit: 'Hesabı Oluştur',
      noAccount: 'Hesabın yok mu?',
      haveAccount: 'Zaten hesabın var mı?',
      switchToRegister: 'Kayıt ol',
      switchToLogin: 'Giriş yap',
      close: 'Kapat',
      localNote:
        'Bu sürümde hesaplar yalnızca bu tarayıcıda (PBKDF2-SHA256 ile özetlenerek) tutulur; şifren düz metin olarak saklanmaz ve sunucuya gönderilmez. Bulut eşitleme sonraki sürümde eklenecek.',
      errors: {
        invalidInput: 'Ad en az 2 karakter, geçerli bir e-posta ve en az 6 karakterli şifre gerekiyor.',
        emailExists: 'Bu e-posta ile zaten bir yerel hesap açılmış.',
        invalidCredentials: 'E-posta ya da şifre uyuşmuyor.',
        cryptoUnavailable: 'Bu tarayıcı Web Crypto şifreleme desteğini sunmuyor.',
      },
    },
    english: {
      title: 'İngilizce Telaffuz, Akıcılık ve Bağlaç Stüdyosu',
      subtitle:
        'Hedef aksan profili (US / UK), duraksama ve tekrar izleme, bağlaç yerleşimi ve kısa yazılı kontrol.',
      scopeLocalBadge: 'Yerel DSP / VAD',
      scopeApproxBadge: 'Yaklaşık / Harici ASR Yok',
      scopeDisclosure:
        'Duraksama, sessizlik (< -42 dBFS / < -70 dBFS), RMS/dBFS seviyesi, perde aralığı ve kısa tekrar/başlatma tahmini doğrudan cihazdaki DSP/VAD hattından gelir. Kelime/dk sayısı hece vuruşu tahminidir. Fonem bazlı aksan benzerliği ve tam kelime dökümü (ASR) bu yerel sürümde yer almaz; isteğe bağlı harici analiz adımıdır.',
      accentTitle: 'Hedef Aksan Profili',
      accentGoalNote: 'Ayırt edici kelimeler (tek bir okuma içinde tutarlılık için):',
      demoMode: 'Hazır Test Sesleri',
      liveMode: 'Canlı Okuma',
      resetBtn: 'Sıfırla',
      presets: {
        steady: 'Dengeli Akış',
        hesitant: 'Takılmalı / Duraksamalı',
        rushed_flat: 'Aceleci / Düz',
      },
      presetDescs: {
        steady: '134 kelime/dk civarı, yerinde duraklamalar ve canlı tonlama.',
        hesitant: 'Uzun takılmalar ve tekrar/yeniden başlama belirtileri.',
        rushed_flat: '188+ kelime/dk hız, düşük duraklama ve dar perde aralığı.',
      },
      readingTitle: 'Okuma Metni',
      customTextLabel: 'Kendi metnin',
      customTextPlaceholder: 'Örn. However, the schedule shifted; we finished the drill, albeit slowly.',
      useCustomBtn: 'Kendi Metnimi Kullan',
      targetPaceLabel: 'Rahat Tempo',
      metrics: {
        wpm: 'Kelime Hızı (Tahmin)',
        wpmHint: 'Hece vuruşundan yaklaşık hesap',
        level: 'Seviye',
        pauses: 'Duraksama / Takılma',
        restarts: 'Tekrar Belirtisi',
        pitchRange: 'Perde Aralığı',
        pauseShare: 'Sessizlik Payı',
      },
      verdicts: {
        IDLE: {
          label: 'Ses Bekleniyor',
          detail: 'Mikrofonu açıp metni normal sesinle oku veya test sinyallerini incele.',
        },
        STEADY: {
          label: 'Dengeli Akış',
          detail: 'Tempo, nefes araları ve perde hareketi kararlı görünüyor.',
        },
        HESITANT: {
          label: 'Sık Duraksama / Takılma',
          detail: 'Uzun boşluklar veya kısa yeniden başlamalar yakalandı. Cümleyi daha kısa parçalara bölüp tekrar oku.',
        },
        RUSHED: {
          label: 'Hızlı ve Sıkışık',
          detail: 'Tahmini kelime hızı yüksek ve virgül duraklamaları atlanıyor. Bağlaç öncesinde kısa nefes bırak.',
        },
        MONOTONE: {
          label: 'Dar Tonlama Aralığı',
          detail: 'Perde değişimi dar kalıyor. Karşıtlık bağlaçlarından sonraki anahtar kelimeyi hafifçe yükselt.',
        },
      },
      logTitle: 'Zaman Damgalı Duraksama ve Takılma Kaydı',
      logEmpty: 'Henüz kaydedilen bir duraksama veya takılma yok.',
      logTypes: {
        pause: 'Duraksama',
        stall: 'Uzun Takılma',
        restart: 'Tekrar / Yeniden Başlama',
      },
      connectorsTitle: 'Bağlaç Yerleşim ve Nefes Rehberi',
      connectorsSub:
        'Özellikle “however”, “whereas” ve “albeit” bağlaçlarının noktalama, cümle yapısı ve duraklama farkları.',
      connectorLabels: {
        structure: 'Yapı',
        pauseHint: 'Nefes / Vurgu',
        example: 'Örnek',
        avoid: 'Kaçınılan Hata',
      },
      quizTitle: 'Kısa Bağlam ve Yapı Kontrolü',
      quizSub: 'Üç hızlı soruyla bağlaçların cümle içi sınırlarını kontrol et.',
      quizCorrect: 'Doğru seçim.',
      quizWrong: 'Uymuyor.',
    },
    psychology: {
      title: 'Kendi sesimizi neden olduğundan farklı duyarız?',
      body: 'Ses kaydını ilk kez dinlediğinde “bu gerçekten benim sesim mi?” demen çok normal. Konuşurken ya da şarkı söylerken sesi yalnızca havadan değil, kafatası kemikleri üzerinden de duyarsın.',
      cards: [
        {
          title: 'İçeriden daha tok ve doğru gelir',
          text: 'Kemik iletimi alçak frekansları büyüttüğü için 30-40 cent pesleşmeyi ya da hafif boğukluğu kendi kulağın çoğu zaman saklar.',
        },
        {
          title: 'Hızlı okumak sakin görünmeyi zorlaştırır',
          text: 'Heyecanlanınca nefes aralığı daralır ve konuşma hızı bir anda dakikada 320 heceyi geçer. Küçük bir duraklama cümleye ağırlık katar.',
        },
        {
          title: 'Fark etmek düzeltmenin yarısı',
          text: 'Egzersizi ilk günde kusursuz yapmak gerekmiyor. Çizginin nerede düştüğünü görmek kulağı zamanla kendiliğinden eğitir.',
        },
      ],
    },
  },

  en: {
    nav: {
      studio: 'Studio',
      overview: 'Overview',
      method: 'How It Works',
      cases: 'Examples',
      roadmap: 'What’s Next',
      openStudio: 'Open Studio',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      eyebrow: 'Browser-based singing and diction practice',
      title: 'If your voice drifts off the note, the screen shows it plainly.',
      subtitle:
        'It is surprisingly hard to trust your own ear while singing or reading aloud. Kalibrato listens through your microphone inside the browser and lays out your pitch, drift, and vocal strain in plain numbers.',
      ctaPrimary: 'Open Mic and Try It',
      ctaSecondary: 'See Common Mistakes',
      specLatency: 'Where it runs',
      specPrivacy: 'Audio privacy',
      specCost: 'Access',
      specFormula: 'Under the hood',
    },
    studio: {
      moduleSinging: 'Singing',
      moduleDiction: 'Diction',
      moduleEnglish: 'English',
      sectionTitle: 'Measurement Console',
      sectionSub:
        'Turn on your microphone to test your own voice, or click one of the sample signals to see how clean, flat, off-pitch, and strained sounds show up.',
      modeLive: 'Free Measure',
      modeDemo: 'Sample Signals',
      modeRange: 'Vocal Range',
      modeExercise: 'Exercises',
      startMic: 'Start Mic',
      stopMic: 'Stop',
      micHint: 'Your audio stays on your device; everything runs locally inside the browser.',
      micLiveBadge: 'Live Mic',
      micErrorDenied: 'Microphone access is blocked.',
      micErrorDeniedHelp:
        'How to allow it: On Chrome, Firefox, or Edge, click the tune/lock icon next to the address bar and set Microphone to Allow. On iPhone/iPad Safari, tap “aA” or the page settings icon → Website Settings → Microphone → Allow, then try again.',
      micErrorInsecure:
        'Browsers block microphone capture over non-HTTPS connections. Open https://kalibrato.vercel.app or localhost instead.',
      micErrorNoDevice:
        'No microphone was detected. Check your headset or input device and try again.',
      micErrorBusy:
        'Your microphone appears busy in another app. Close the other app and try again.',
      micDisconnected:
        'Microphone disconnected. Reconnect your input device and start again.',
      micSampleRateChanged:
        'Input sample rate changed (for example, after switching headphones or Bluetooth). History was reset and analysis continues at the new rate.',
      micSilentWarning:
        'The microphone has returned complete silence for ~4 seconds. Check your mute switch, system input device, or Bluetooth headset selection.',
      micErrorUnsupported: 'This browser does not support microphone capture. You can still test the sample signals.',
      demoNote:
        'These samples run through the exact same analyzer as a live mic so you can see what each metric picks up.',
      demoPresets: {
        clean: 'Clean Tone',
        flat: 'Slightly Flat (-38c)',
        off_pitch: 'Off Pitch (+128c)',
        vibrato: 'Natural Vibrato',
        strain: 'Shout / Strain',
      },
      demoPresetDescs: {
        clean: 'Steady and centered right on the target note.',
        flat: 'Just under a semitone low — subtle, yet clearly audible.',
        off_pitch: 'More than a semitone sharp; missing the target note.',
        vibrato: 'Balanced oscillation around 5.6 Hz.',
        strain: 'Overdriven volume, clipping, and pushed throat harmonics.',
      },
      targetNote: 'Target Note',
      detectedNote: 'You Sang',
      referencePitch: 'Reference A4',
      playRefTone: 'Play Reference Tone',
      semitoneDown: 'Lower by a semitone',
      semitoneUp: 'Raise by a semitone',
      noSignal: 'Waiting for sound',
      meterFlat: 'FLAT',
      meterSharp: 'SHARP',
      meterInTune: 'ON PITCH',
      metrics: {
        freq: 'Frequency',
        cents: 'Drift',
        hnr: 'Clarity (HNR)',
        level: 'Level',
        centroid: 'Brightness',
        stability: 'Wobble',
        vibrato: 'Vibrato Rate',
        confidence: 'YIN Conf.',
        clipping: 'Clipping',
      },
      verdicts: {
        SILENCE: {
          label: 'Quiet',
          detail: 'Nothing above the -46 dBFS threshold yet.',
        },
        UNVOICED_NOISE: {
          label: 'Breath / Noise',
          detail: 'No clear pitch caught. Move slightly closer to the mic and hold a steady vowel.',
        },
        SHOUTING_STRAIN: {
          label: 'Vocal Strain',
          detail:
            'Volume is peaking, clipping, or sounding pushed from the throat. This frame is excluded from scoring — back off the volume and try again comfortably.',
        },
        OFF_PITCH: {
          label: 'Wrong Note',
          detail: 'You are at least half a semitone (50 cents) off. Play the reference tone once and match it slowly.',
        },
        MINOR_DRIFT: {
          label: 'Slightly Off',
          detail: 'Close to the right note, just sitting a bit outside the center. Steady your breath and ease it in.',
        },
        UNSTABLE: {
          label: 'Shaky Pitch',
          detail: 'The pitch is wandering more than usual. Relax your jaw and keep the airflow even.',
        },
        IN_TUNE: {
          label: 'Right On',
          detail: 'Pitch and clarity are both sitting comfortably inside the target range.',
        },
      },
      spectrumTitle: 'Audio Spectrum (0 - 4.8 kHz)',
      traceTitle: 'Pitch Drift Over Time',
      range: {
        title: 'Comfortable Vocal Range',
        desc: 'Hold your lowest and highest comfortable notes without forcing them. Any frame flagged for shouting or clipping is skipped automatically.',
        startScan: 'Start Scan',
        stopAndSave: 'Finish and Save',
        lowest: 'Lowest Comfortable',
        highest: 'Highest Comfortable',
        spanSemitones: 'Span',
        classification: 'Rough Estimate',
        strainRejectedNote: 'Frames skipped (strain)',
        needMoreSamples: 'We need at least 8 semitones of clean, unstrained notes to save a profile.',
        savedBanner: 'Saved locally in your browser.',
        classes: {
          bass: 'Bass (Estimate)',
          baritone: 'Baritone (Estimate)',
          tenor: 'Tenor (Estimate)',
          alto: 'Alto (Estimate)',
          mezzo: 'Mezzo-Soprano (Estimate)',
          soprano: 'Soprano (Estimate)',
          unclassified: 'Not enough data',
        },
      },
      exercise: {
        title: 'Piano-Guided Exercises',
        selectLabel: 'Exercise',
        startBtn: 'Start Exercise',
        stopBtn: 'Stop',
        keyShift: 'Transpose',
        tolerance: 'Tolerance',
        stepLabel: 'Step',
        progressLabel: 'Progress',
        summaryTitle: 'Run Summary',
        avgError: 'Avg. Drift',
        inTunePct: 'On Pitch',
        strainCount: 'Strain Alerts',
        scoredFrames: 'Frames Read',
        demoWarning: 'Sample signal run — kept separate from your live microphone history.',
        names: {
          sustain: 'Single-Note Hold',
          major_third: 'Triad Arpeggio',
          five_tone: 'Five-Tone Scale (1-5-1)',
          octave_glide: 'Fifth and Octave Jump',
        },
        descs: {
          sustain: 'Hold one note for 3.5 seconds without letting it sag or drift.',
          major_third: 'See how quickly your ear lands when stepping across intervals.',
          five_tone: 'Spot where you tend to drop flat going up and back down.',
          octave_glide: 'Check whether jumping high makes you push from your throat.',
        },
      },
    },
    progress: {
      title: 'Your Log',
      subtitle:
        'Everything here comes strictly from sessions you finished. If you have not run one yet, the log stays quiet.',
      clearBtn: 'Clear Log',
      confirmClear: 'Yes, delete all',
      cancel: 'Cancel',
      noSessions: 'No completed exercises yet. Finish one above and your numbers will appear here.',
      tableDate: 'Date',
      tableExercise: 'Exercise',
      tableAvgCents: 'Avg. Drift',
      tableAccuracy: 'On Pitch',
      tableStrain: 'Strain',
      tableSource: 'Source',
      sourceLive: 'Mic',
      sourceDemo: 'Sample',
      profileTitle: 'Saved Range',
      profileEmpty: 'No range saved yet. You can measure it in about two minutes under Vocal Range.',
      milestonesTitle: 'Checkpoints',
      milestones: {
        rangeMeasured: {
          title: 'First Range Check',
          desc: 'Save a live range scan of at least 8 clean semitones.',
        },
        firstCleanHold: {
          title: 'Steady Run',
          desc: 'Finish a live mic exercise with average drift under 28 cents.',
        },
        zeroStrainSession: {
          title: 'Easy Volume',
          desc: 'Complete at least 20 frames with zero strain alerts.',
        },
        threeLiveSessions: {
          title: 'Three Live Runs',
          desc: 'Finish three separate microphone exercises.',
        },
      },
      locked: 'Open',
      unlocked: 'Done',
    },
    cases: {
      title: 'Common Mistakes',
      subtitle:
        'Four things that happen all the time when practicing alone, and what actually shows up on screen here.',
      problemLabel: 'What happens',
      typicalAppLabel: 'What usually happens in apps',
      ourMeasurementLabel: 'What you see here',
      outcomeLabel: 'What helps',
      items: [
        {
          id: 'belting-shout',
          title: 'Pushing volume on a high chorus and calling it power',
          context: 'Singing along to a favorite song at home without headphones.',
          problem:
            'Instead of supporting breath from underneath, the throat tightens up. It sounds loud in the room, so it feels strong — even while getting hoarse.',
          typicalApp: 'Rewards loudness with a big cheering message like “Awesome energy, 94%!”',
          ourMeasurement:
            'If level climbs past -11.5 dBFS while clipping rises and HNR drops, that frame gets flagged as strain and thrown out of the score.',
          outcome: 'Drop the key two semitones and get the phrase cleanly before going higher.',
          metrics: 'RMS: -8.4 dBFS | HNR: 7.2 dB | Clip: 3.1%',
        },
        {
          id: 'flat-sustain',
          title: 'Dropping slightly flat at the end of long notes',
          context: 'That moment where a held note feels a tiny bit off to listeners.',
          problem:
            'As air runs low, the pitch slips down 35-45 cents. Hearing yourself through bone conduction hides it surprisingly well.',
          typicalApp: 'Still close enough to the same note name, so the bar stays green.',
          ourMeasurement:
            'The 1200 · log₂(f / f₀) readout plots that -38 cent drop right as the tail fades.',
          outcome: 'Practice Single-Note Hold and aim to keep the line level through the last second.',
          metrics: 'Drift: -38.4 cents | Wobble: 19.2 c',
        },
        {
          id: 'wrong-key',
          title: 'Fighting a key that does not fit your voice',
          context: 'A baritone voice forcing a tenor song at the original pitch.',
          problem:
            'Most of the time you do not have a “bad voice” — the song just sits 3 or 4 semitones above where your voice is comfortable.',
          typicalApp: 'Locked to static MP3 tracks that cannot shift key, leaving you stuck straining.',
          ourMeasurement:
            'Once you scan your range, shift the piano guide up or down in one click.',
          outcome: 'Drill melodies inside your comfortable center first.',
          metrics: 'Range: A2-F4 | Suggested Shift: -3 st',
        },
        {
          id: 'uncontrolled-wobble',
          title: 'Mistaking vocal wobble for vibrato',
          context: 'Jaw or throat tension making the pitch swing wide around the note.',
          problem:
            'Healthy vibrato tends to sit around 4.5-7 cycles per second. Slower, uneven swings tire the ear quickly.',
          typicalApp: 'Averages the wave out and draws a straight line.',
          ourMeasurement:
            'Tracks rolling wobble and oscillation rate separately over the last 1.1 seconds.',
          outcome: 'Build a steady straight tone first, then let natural vibrato come in.',
          metrics: 'Rate: 2.9 Hz | Wobble: 41.5 c',
        },
      ],
    },
    method: {
      title: 'What Is Running Under the Hood',
      subtitle: 'If you are curious how the screen makes its calls, these are the four calculations behind it.',
      cards: [
        {
          id: 'yin',
          title: 'YIN Pitch Tracking',
          formula: "d'(τ) = d(τ) / [(1/τ) Σ d(j)]",
          explanation:
            'I use cumulative mean normalized difference (CMNDF) to cut down on octave jumps, paired with parabolic interpolation to catch sub-sample frequency changes.',
          threshold: "Gate: d'(τ) < 0.14 (primary), < 0.36 (noisy room)",
        },
        {
          id: 'cents',
          title: 'Cent Deviation',
          formula: 'Δc = 1200 · log₂(f_measured / f_target)',
          explanation:
            'Our ears hear pitch logarithmically rather than linearly. One semitone equals 100 cents, so drifting 50 cents puts you into the next note.',
          threshold: '≤ ±22–30c On Pitch | 30–49c Drift | ≥ 50c Off',
        },
        {
          id: 'hnr',
          title: 'Harmonics-to-Noise Ratio (HNR)',
          formula: 'HNR = 10 · log₁₀(r_max / (1 − r_max)) dB',
          explanation:
            'Easy, relaxed singing produces clean periodic waves and higher HNR. Rasp, breath leakage, or shouting breaks that pattern and drags HNR down.',
          threshold: 'RMS > -11.5 dBFS & HNR < 12 dB → Strain Alert',
        },
        {
          id: 'fft',
          title: 'FFT and Spectral Centroid',
          formula: 'C = Σ(f_k · |X_k|) / Σ|X_k|',
          explanation:
            'A 2048-point FFT watches where your energy sits in frequency. When too much spikes above 2.2 kHz alongside low HNR, it usually means a tense, harsh push.',
          threshold: '>28% above 2.2 kHz + low HNR → Harsh Tone',
        },
      ],
      honestyNoteTitle: 'Where this version stops',
      honestyNoteBody:
        'Right now everything runs on a lightweight browser DSP engine so it responds immediately on both phones and laptops. For heavily echoed rooms, I plan to add an optional lightweight neural model for end-of-phrase review later on.',
    },
    roadmap: {
      title: 'What’s Next',
      subtitle: 'Kalibrato is an active first release. Here is what I am planning to build next.',
      phases: [
        {
          phase: 'Now',
          title: 'Web Release',
          cost: 'Open to use',
          items: [
            'Dedicated tabs for singing calibration and diction',
            'Built-in sample signals to test without mic permissions',
            'Transposable piano accompaniment and four core drills',
            'Local-only processing inside your browser',
          ],
        },
        {
          phase: 'Next',
          title: 'Deeper Analysis',
          cost: 'In progress',
          items: [
            'More accurate post-phrase review in echoey rooms',
            'Word-level stress and pronunciation feedback for diction',
            'Extra practice sets built from folk and classical melodies',
            'Threshold tuning from real singer feedback',
          ],
        },
        {
          phase: 'Later',
          title: 'Personal Practice',
          cost: 'Planned',
          items: [
            'Weekly progress trends and comparisons',
            'Short 10-minute daily routines matched to your range',
            'Local backing-track practice without uploading files',
            'Membership options for advanced analysis tools',
          ],
        },
      ],
    },
    footer: {
      tagline: 'Honest singing and diction measurement in the browser.',
      privacy: 'Microphone audio stays inside your browser; no recordings are stored or uploaded.',
      workingNameNote: 'Kalibrato',
    },
    diction: {
      title: 'Diction and Speech Measurement',
      subtitle:
        'Read the passage aloud to watch your syllable pace, pauses, consonant clarity, and pitch movement in real time.',
      liveMode: 'Live Reading',
      resetBtn: 'Reset',
      targetRate: 'Comfortable Pace',
      spmUnit: 'syl/min',
      honestScopeNote:
        'This tab tracks pace, pauses, consonant energy, and pitch range; full phoneme-level speech recognition is planned for a later update.',
      presets: {
        balanced: 'Balanced Pace',
        rushed: 'Rushed / Breathless',
        monotone: 'Flat / Monotone',
        muffled: 'Muffled / Slurred',
      },
      presetDescs: {
        balanced: 'Steady pace, breathing room, and natural inflection.',
        rushed: '330+ syllables/min with almost no pause.',
        monotone: 'Narrow pitch range sitting under 2 semitones.',
        muffled: 'Weak upper frequencies indicating blended consonants.',
      },
      metrics: {
        rate: 'Speaking Rate',
        prosody: 'Pitch Range',
        clarity: 'Consonant Clarity',
        pause: 'Pause Share',
        run: 'Longest Stretch',
      },
      verdicts: {
        SILENCE: {
          label: 'Waiting for Speech',
          detail: 'Start the microphone and read the passage in your normal voice.',
        },
        RUSHED: {
          label: 'Moving Too Fast',
          detail: 'Syllables are crowding together and punctuation pauses are getting skipped. Take a quick breath at clause breaks.',
        },
        MONOTONE: {
          label: 'Delivery Sounds Flat',
          detail: 'Your voice is staying inside a very tight pitch band. Let key words rise and fall a bit more.',
        },
        MUFFLED: {
          label: 'Soft / Blended Consonants',
          detail: 'Word endings are losing definition. Give your lips and tongue cleaner stops.',
        },
        CHOPPY: {
          label: 'Long Gaps',
          detail: 'Pauses are stretching out the flow. Try linking the sentence more smoothly.',
        },
        BALANCED: {
          label: 'Sounds Balanced',
          detail: 'Pace, pauses, clarity, and pitch movement look comfortable.',
        },
      },
    },
    devNote: {
      eyebrow: 'Quick Note',
      title: 'Free right now, with some paid tools later',
      body: 'I dislike apps that slap a paywall across the screen right in the middle of a practice session, so you will not run into that here. Kalibrato is open for free right now. Down the road, I plan to put some advanced analysis features behind a paid tier to keep building it, while core measurement stays easy to access.',
      compactLabel: 'Quick note',
      bodyShort:
        'Nothing will interrupt your practice mid-session. Kalibrato is free right now, with optional paid tools planned later.',
      signature: '— Kalibrato',
    },
    auth: {
      loginBtn: 'Sign In',
      registerBtn: 'Sign Up',
      logoutBtn: 'Sign Out',
      loginTitle: 'Sign in to your account',
      registerTitle: 'Create a local account',
      loginSubtitle: 'Your practice runs and range stay tied to your profile.',
      registerSubtitle: 'Create a quick profile to keep your singing log separate from guest sessions.',
      nameLabel: 'Name',
      namePlaceholder: 'e.g. Alex',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'At least 6 characters',
      loginSubmit: 'Sign In',
      registerSubmit: 'Create Account',
      noAccount: 'No account yet?',
      haveAccount: 'Already have an account?',
      switchToRegister: 'Sign up',
      switchToLogin: 'Sign in',
      close: 'Close',
      localNote:
        'In this version, accounts stay strictly inside your browser (hashed with PBKDF2-SHA256). Passwords are never stored in plain text or sent to a server. Cloud sync comes in a later release.',
      errors: {
        invalidInput: 'Enter a name (min 2 chars), a valid email, and a password of at least 6 characters.',
        emailExists: 'An account with this email already exists on this browser.',
        invalidCredentials: 'Email or password does not match.',
        cryptoUnavailable: 'This browser does not support Web Crypto hashing.',
      },
    },
    english: {
      title: 'English Pronunciation, Fluency & Connector Studio',
      subtitle:
        'Target accent profiles (US / UK), local pause and hesitation tracking, connector placement, and a short usage check.',
      scopeLocalBadge: 'Local DSP / VAD',
      scopeApproxBadge: 'Approximate / No Cloud ASR',
      scopeDisclosure:
        'Pauses, silence (< -42 dBFS / < -70 dBFS), RMS/dBFS level, pitch range, and short-burst restart counts come directly from the local DSP/VAD pipeline. Words-per-minute is an estimate from syllable onsets. Phoneme-level accent matching and exact word transcripts require optional external ASR and are not claimed by this local build.',
      accentTitle: 'Target Accent Profile',
      accentGoalNote: 'Distinguishing words (aim for consistency across a passage):',
      demoMode: 'Sample Signals',
      liveMode: 'Live Reading',
      resetBtn: 'Reset',
      presets: {
        steady: 'Steady Flow',
        hesitant: 'Hesitant / Stalling',
        rushed_flat: 'Rushed / Flat',
      },
      presetDescs: {
        steady: 'Around 134 wpm with clean pauses and natural pitch range.',
        hesitant: 'Long silence stalls and short restart bursts.',
        rushed_flat: '188+ wpm pace, minimal pauses, narrow pitch contour.',
      },
      readingTitle: 'Reading Passage',
      customTextLabel: 'Your own text',
      customTextPlaceholder: 'e.g. However, the schedule shifted; we finished the drill, albeit slowly.',
      useCustomBtn: 'Use Custom Text',
      targetPaceLabel: 'Comfortable Pace',
      metrics: {
        wpm: 'Word Rate (Est.)',
        wpmHint: 'Approximated from syllable onsets',
        level: 'Level',
        pauses: 'Pauses / Stalls',
        restarts: 'Restart Bursts',
        pitchRange: 'Pitch Range',
        pauseShare: 'Pause Share',
      },
      verdicts: {
        IDLE: {
          label: 'Waiting for Speech',
          detail: 'Start the mic and read the passage normally, or inspect the sample signals.',
        },
        STEADY: {
          label: 'Steady Flow',
          detail: 'Pace, breathing pauses, and pitch movement look balanced.',
        },
        HESITANT: {
          label: 'Frequent Pauses / Stalls',
          detail: 'Long gaps or short restart bursts showed up. Chunk the sentence shorter and read again.',
        },
        RUSHED: {
          label: 'Fast and Compressed',
          detail: 'Estimated rate is high and comma pauses are shrinking. Leave a brief beat before connectors.',
        },
        MONOTONE: {
          label: 'Narrow Pitch Contour',
          detail: 'Pitch movement stays tight. Lift slightly on the contrasting phrase after connectors.',
        },
      },
      logTitle: 'Timestamped Pause & Hesitation Log',
      logEmpty: 'No pauses or hesitation events recorded yet.',
      logTypes: {
        pause: 'Pause',
        stall: 'Long Stall',
        restart: 'Restart / Repeat',
      },
      connectorsTitle: 'Connector Placement & Breath Guide',
      connectorsSub:
        'Structure, comma pauses, and stress notes — paying special attention to “however”, “whereas”, and “albeit”.',
      connectorLabels: {
        structure: 'Structure',
        pauseHint: 'Breath / Stress',
        example: 'Example',
        avoid: 'Common Error',
      },
      quizTitle: 'Quick Context & Structure Check',
      quizSub: 'Three concise questions to verify connector boundaries.',
      quizCorrect: 'Accurate choice.',
      quizWrong: 'Not a fit.',
    },
    psychology: {
      title: 'Why your own voice sounds different in recordings',
      body: 'Almost everyone flinches the first time they hear a recording of themselves. While speaking or singing, you hear your voice through the air and through bone conduction inside your skull.',
      cards: [
        {
          title: 'Inside your head it sounds warmer',
          text: 'Bone conduction boosts low frequencies, which quietly hides a 30-40 cent flat drift or slightly muffled consonants.',
        },
        {
          title: 'Rushing weakens clear points',
          text: 'When you feel rushed, pauses vanish and speaking speed climbs past 320 syllables/min. A brief breath gives sentences room to land.',
        },
        {
          title: 'Noticing is half the fix',
          text: 'You do not need a spotless run on day one. Seeing where a note dips trains your ear over time on its own.',
        },
      ],
    },
  },
};
