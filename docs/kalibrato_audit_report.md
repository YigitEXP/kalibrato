# Kalibrato — Uygulama, Test ve Öncesi/Sonrası Raporu

Bu rapor, depo içi göreli yollarla paylaşılabilir hale getirilmiş güncel inceleme ve doğrulama belgesidir.

## Bölüm A — Kritik Düzeltmeler

### 1. Vercel Deployment Protection ve Gizli Sekme Doğrulaması
- **Tespit:** Vercel proje ayarlarında `ssoProtection` değeri `all_except_custom_domains` olarak açıktı ve `kalibrato.vercel.app` yalnızca deployment alias olarak tanımlıydı.
- **Uygulanan Çözüm:** `kalibrato.vercel.app` resmi üretim alan adına eklendi ve `ssoProtection` kapatıldı (`deploymentProtection: []`).
- **Kanıt:** Oturumsuz (`--incognito`) Chrome ile `https://kalibrato.vercel.app` doğrudan `HTTP 200`, `hasSso: false` ve `<title>Kalibrato — Şan ve Diksiyon Ölçümü</title>` ile açıldı.

![Gizli sekmede oturumsuz açılan canlı https://kalibrato.vercel.app](assets/after_desktop_hero_svg.png)

### 2. Uppercase CSS Birim Sembolü Düzeltmesi
- **Tespit:** Üst başlıklardaki `uppercase` sınıfı akustik birimlerin harf biçimini bozuyordu (`-60c` → `-60C`, `±80c` → `±80C`, `(0 - 4.8 kHz)` → `(0 - 4.8 KHZ)`, `220.0 Hz` → `220.0 HZ`).
- **Uygulanan Çözüm:** [CentMeter.tsx](../src/components/CentMeter.tsx), [TelemetryCharts.tsx](../src/components/TelemetryCharts.tsx) ve [AcousticVisuals.tsx](../src/components/AcousticVisuals.tsx) içinde başlık metinleri büyük harf kalırken birim sembolleri (`kHz`, `Hz`, `dBFS`, `dB`, `cent`, `ms`, `c`) `normal-case` ile korundu.
- **Doğrulama:** `375×667` ve `390×844` DOM taramasında `uppercaseUnitLeaks: []`.

| Öncesi | Sonrası |
| :--- | :--- |
| ![ÖNCESİ — KHZ ve C büyütülmüş](assets/step_6_shot_3.png) | ![SONRASI — kHz ve c korunmuş](assets/after_desktop_studio_units.png) |

---

## Bölüm B — Mobil, Erişilebilirlik ve Ses Hattı Dayanıklılığı

### 3. Mobil Görünüm (`390×844` ve `375×667`)
- **Uygulanan Düzeltmeler:**
  - [App.tsx](../src/App.tsx): `44×44px` erişilebilir mobil hamburger menü ve çekmece içinde `44px` bağlantılar ile `Giriş Yap / Kayıt Ol` butonları eklendi.
  - [StudioStation.tsx](../src/components/StudioStation.tsx) ve [DictionStation.tsx](../src/components/DictionStation.tsx): Tüm birincil aksiyonlar, mod sekmeleri ve mobildeki yarım ses `+/-` kontrolleri `min-h-[44px]` (`44×44px`) yapıldı.
- **Regresyon Kontrolü (`dist/`):**
  - `375×667`: `scrollWidth: 375 === innerWidth: 375` (`overflow: false`)
  - `390×844`: `scrollWidth: 390 === innerWidth: 390` (`overflow: false`)
  - Yalnızca üst çubuktaki marka bağlantısı (`Kalibrato`) `96×32px` yüksekliğindedir; diğer tüm işlevsel buton/kontroller `>= 44px` kuralına uygundur.

| Öncesi (`390×844`) | Sonrası (`390×844`) | Açık Hamburger Menü |
| :--- | :--- | :--- |
| ![Öncesi 390 Hero](assets/before_mobile_390_header_hero.png) | ![Sonrası 390 Hero](assets/after_mobile_390_header_hero.png) | ![Hamburger Açık](assets/after_mobile_390_hamburger_open.png) |

| Stüdyo Metrikleri (`390×844`) | Grafikler (`390×844`) | Diksiyon (`390×844`) |
| :--- | :--- | :--- |
| ![Stüdyo Metrikleri](assets/after_mobile_390_studio_metrics.png) | ![Stüdyo Grafikler](assets/after_mobile_390_studio_charts.png) | ![Diksiyon](assets/after_mobile_390_diction.png) |

### 4. Gerçek Mikrofon Akışı ve Ses Hattı Dayanıklılığı
- **Uygulanan Sertleştirmeler ([microphoneStream.ts](../src/audio/microphoneStream.ts), [StudioStation.tsx](../src/components/StudioStation.tsx), [DictionStation.tsx](../src/components/DictionStation.tsx)):**
  - `stop()` çağrısında `statechange`, `devicechange` ve `ended` listener’ları eksiksiz kaldırılır; `stopped` ve `resuming` bayraklarıyla çift çağrı ve bellek sızıntısı önlenir.
  - Bluetooth/kulaklık değişiminde `sampleRate` farklılaşırsa geçmiş sıfırlanır, rozet güncellenir ve kullanıcıya açık durum mesajı (`role="status"`) gösterilir.
  - Canlı mikrofonda ~4 saniye boyunca `< -70 dBFS` kesintisiz sessizlik algılanırsa mikrofon düğmesi / giriş seçimi uyarısı gösterilir.
  - Sekme arka plana alındığında (`document.visibilitychange`) 2048 FFT + YIN döngüsü duraklatılır; geri dönüldüğünde geçmiş sıfırlanıp ölçüm temiz şekilde devam eder.
  - `StudioStation.tsx` içindeki stale `userId` closure hatası giderilerek oturum kaydının daima güncel kullanıcı kimliğine yazılması sağlandı.
- **Doğrulama:** Chrome WebRTC `48 kHz` `220.0 Hz (A3)` canlı akışında `Sapma: +0.0 c`, `HNR: 30.0 dB`, `YIN Güveni: 100%` ve izin reddi + HTTPS dışı uyarı senaryoları doğrulandı.

| Canlı WebRTC Mikrofon (`220.0 Hz A3`) | İzin Reddi Yönlendirmesi |
| :--- | :--- |
| ![Canlı Mikrofon](assets/after_mic_live_active.png) | ![İzin Reddi](assets/after_mic_permission_denied.png) |

---

## Bölüm C — SVG Erişilebilirlik ve Okunabilirlik

- [AcousticVisuals.tsx](../src/components/AcousticVisuals.tsx) ve [InfoSections.tsx](../src/components/InfoSections.tsx) içindeki 5 inline teknik SVG şemaya `role="img"`, yerel (`TR`/`EN`) `aria-label` ve `<title>` eklendi; eski `aria-hidden="true"` kaldırıldı.
- Etiket kontrastları `#A6A39B` / `#ECEAE4` seviyesine yükseltildi, minimum SVG yazı boyutu `9.5–10` olarak dengelendi ve `HeroAcousticGraphic` içindeki `220.0 Hz` birim hatası (`HZ` → `Hz`) düzeltildi.
- `375×667` ve `390×844` DOM `getBBox()` kontrolü: `svgsWithA11y: 5/5`, `clippedSvgLabels: []`.

| Matematik Öncesi | Matematik Sonrası |
| :--- | :--- |
| ![Matematik Öncesi](assets/step_22_shot_2.png) | ![Matematik Sonrası](assets/after_desktop_math_svg.png) |

---

## Kalan Riskler ve Manuel Cihaz Testi Gerektiren Maddeler

1. **Fiziksel iOS Safari (iPhone/iPad):** `webkitAudioContext` ve `suspended/interrupted` kurtarma akışı kod seviyesinde uygulandı; ancak gerçek iPhone üzerinde telefon araması / kulaklık tak-çıkar / sekme geçişi sonrası canlı mikrofon testi henüz yapılmadı.
2. **Masaüstü Firefox:** Windows geliştirme ortamında Firefox ikilisi kurulu olmadığı için `getUserMedia` ham ses kısıtları (`echoCancellation: false` vb.) ve `AudioContext` davranışı manuel test edilmeli.
3. **Bluetooth / Kulaklık Değişimi:** `devicechange` ve `sampleRate` değişimi kurtarma akışı eklendi; ancak gerçek Bluetooth kulaklık (ör. HFP/A2DP profil geçişi) ile canlı ses kopması ve geri gelme senaryosu fiziksel cihazda doğrulanmalı.
4. **Performans ve Pil Ölçümü:** `visibilitychange` duraklatması eklendi; ancak düşük donanımlı Android telefonlarda sürekli 2048 FFT + YIN CPU kullanımı ve kare hızı profili (DevTools Performance / real-device thermal test) henüz ölçülmedi.

---

## Bölüm D — İngilizce Telaffuz, Akıcılık ve Bağlaç Stüdyosu (`EnglishStation`)

- **Eklenen Dosyalar:**
  - `src/data/englishPrompts.ts`: `en-US` ve `en-GB` hedef aksan profilleri (ayırt edici kelimeler ve IPA ipuçları), 10 bağlaç kartı (`however`, `whereas`, `albeit`, `although`, `though`, `even though`, `despite`, `in spite of the fact that`, `furthermore`, `in conclusion`), 3 okuma metni ve 3 soruluk bağlam/yapı kontrolü.
  - `src/audio/englishFluencyEngine.ts`: Yerel DSP/VAD (`< -42 dBFS` konuşma duraklaması, `< -70 dBFS` dijital sessizlik), tekrar/yeniden başlama tahmini, yaklaşık kelime/dk (`hece vuruşu / 1.55`), perde aralığı ve zaman damgalı olay günlüğü.
  - `src/components/EnglishStation.tsx`: Aksan seçici, özel metin giriş alanı, bağlaç rehberi, yazılı kontrol ve `microphoneStream.ts` yaşam döngüsü (`stop()`, `resuming` kilidi, `visibilitychange`, `role="status"` uyarıları).
- **Şeffaf Ölçüm Sınırı:** Duraksama, sessizlik, RMS/dBFS ve perde konturu yerel DSP/VAD hattından gelir. Kelime/dk sayısı yaklaşık tahmindir. Fonem bazlı aksan benzerliği ve tam kelime dökümü (ASR) bu yerel sürümde yer almaz; isteğe bağlı harici analiz adımıdır.
- **Manuel Cihaz Test Listesi (İngilizce Stüdyosu Dahil):**
  - Fiziksel iOS Safari üzerinde `EnglishStation` canlı mikrofon izni, kesinti ve sekme dönüşü testi.
  - Masaüstü Firefox üzerinde ham `getUserMedia` kısıtları ve `AudioContext` davranışı testi.
  - Gerçek Bluetooth kulaklık profil geçişi (`sampleRate` farkı ve `devicechange` uyarısı) testi.
  - Gerçek insan konuşmasıyla `restart` (tekrar/yeniden başlama) ve `< -42 dBFS` duraklama eşiklerinin gürültülü ortamlarda ince kalibrasyonu.
