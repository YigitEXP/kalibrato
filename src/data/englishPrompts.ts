export type AccentTargetId = 'en-US' | 'en-GB';

export interface AccentWordContrast {
  word: string;
  ipa: string;
  focusTr: string;
  focusEn: string;
}

export interface AccentProfile {
  id: AccentTargetId;
  shortLabel: string;
  labelTr: string;
  labelEn: string;
  summaryTr: string;
  summaryEn: string;
  keyTraitsTr: string[];
  keyTraitsEn: string[];
  words: AccentWordContrast[];
}

export const ACCENT_PROFILES: Record<AccentTargetId, AccentProfile> = {
  'en-US': {
    id: 'en-US',
    shortLabel: 'US (en-US)',
    labelTr: 'Amerikan İngilizcesi',
    labelEn: 'General American',
    summaryTr:
      'Amaç “doğru/yanlış” ayırmak değil; sesini seçtiğin hedef profile göre tutarlı tutup tutmadığını görmek. Rhotic /r/ ve flap /ɾ/ öne çıkar.',
    summaryEn:
      'The goal is consistency rather than a rigid right/wrong verdict. Focus on rhotic /r/ articulation and intervocalic flap /ɾ/.',
    keyTraitsTr: [
      'Rhotic /r/: Hece sonundaki “r” sesi duyulur (car, hard, better).',
      'Flap T (/ɾ/): İki ünlü arasındaki “t” yumuşar (water, better, city).',
      'Geniş /æ/ ünlüsü: can’t, ask, path kelimelerinde ön-açık tını.',
    ],
    keyTraitsEn: [
      'Rhotic /r/: Post-vocalic “r” stays audible (car, hard, better).',
      'Flap T (/ɾ/): Intervocalic “t” taps lightly (water, better, city).',
      'Front /æ/ vowel: Open front quality in can’t, ask, path.',
    ],
    words: [
      { word: 'water', ipa: '/ˈwɔː.ɾɚ/', focusTr: 't yumuşak dokunuşlu, sonda /r/ belirgin', focusEn: 'Flapped /t/, audible final rhotic /r/' },
      { word: 'better', ipa: '/ˈbɛ.ɾɚ/', focusTr: 'kısa e, orta flap, yuvarlanmamış /r/', focusEn: 'Short /ɛ/, tapped middle /t/, rhotic ending' },
      { word: 'schedule', ipa: '/ˈskɛ.dʒuːl/', focusTr: 'başta /sk/ kümesi', focusEn: 'Initial /sk/ cluster' },
      { word: 'can’t', ipa: '/kænt/', focusTr: 'ön /æ/ ünlüsü, kısa tutulur', focusEn: 'Front /æ/ vowel' },
      { word: 'laboratory', ipa: '/ˈlæb.rə.tɔːr.i/', focusTr: 'vurgu ilk hecede', focusEn: 'Primary stress on first syllable' },
      { word: 'process', ipa: '/ˈprɑː.sɛs/', focusTr: 'ilk hece açık /ɑː/', focusEn: 'Open back /ɑː/ in first syllable' },
    ],
  },
  'en-GB': {
    id: 'en-GB',
    shortLabel: 'UK (en-GB)',
    labelTr: 'İngiliz İngilizcesi (RP)',
    labelEn: 'British English (SSB)',
    summaryTr:
      'Amaç aksan taklidi değil; tek bir okuma içinde ünlü ve /t/-/r/ dağılımını tutarlı tutmak. Non-rhotic /r/ ve belirgin /t/ öne çıkar.',
    summaryEn:
      'The focus is internal consistency across a passage rather than imitation. Non-rhotic /r/ and crisp released /t/ stand out.',
    keyTraitsTr: [
      'Non-rhotic /r/: Ünsüzden önce ve sonda “r” düşer, ünlü uzar (car, hard).',
      'Belirgin /t/: water, better gibi kelimelerde /t/ net patlatılır.',
      'Uzun /ɑː/ ünlüsü: can’t, ask, path kelimelerinde geri-uzun tını.',
    ],
    keyTraitsEn: [
      'Non-rhotic /r/: Post-vocalic “r” drops before consonants or pause (car, hard).',
      'Released /t/: Crisp alveolar /t/ in water and better.',
      'Back /ɑː/ vowel: Lengthened back quality in can’t, ask, path.',
    ],
    words: [
      { word: 'water', ipa: '/ˈwɔː.tə/', focusTr: 'net /t/, sonda şva /ə/ (r yok)', focusEn: 'Clear /t/, schwa ending without /r/' },
      { word: 'better', ipa: '/ˈbɛ.tə/', focusTr: 'net /t/, kısa ve rahat son hece', focusEn: 'Crisp /t/, relaxed schwa ending' },
      { word: 'schedule', ipa: '/ˈʃɛd.juːl/', focusTr: 'başta /ʃ/ sesi', focusEn: 'Initial /ʃ/ sound' },
      { word: 'can’t', ipa: '/kɑːnt/', focusTr: 'arka ve uzun /ɑː/', focusEn: 'Long back /ɑː/ vowel' },
      { word: 'laboratory', ipa: '/ləˈbɒr.ə.tər.i/', focusTr: 'vurgu ikinci hecede', focusEn: 'Primary stress on second syllable' },
      { word: 'process', ipa: '/ˈprəʊ.sɛs/', focusTr: 'ilk hece diftong /əʊ/', focusEn: 'Diphthong /əʊ/ in first syllable' },
    ],
  },
};

export interface ConnectorCard {
  id: string;
  term: string;
  categoryTr: string;
  categoryEn: string;
  structureTr: string;
  structureEn: string;
  pauseHintTr: string;
  pauseHintEn: string;
  example: string;
  mistakeExample: string;
  mistakeNoteTr: string;
  mistakeNoteEn: string;
  highlight?: boolean;
}

export const CONNECTOR_CARDS: ConnectorCard[] = [
  {
    id: 'however',
    term: 'however',
    categoryTr: 'Geçiş · Zıtlık',
    categoryEn: 'Transition · Contrast',
    structureTr: 'Tam cümle; however, tam cümle. (Nokta/noktalı virgül sonrası + virgül)',
    structureEn: 'Clause. However, clause. (Or semicolon before + comma after)',
    pauseHintTr: 'Öncesinde kısa nefes, sonrasında 200-350 ms virgül duraklaması ver.',
    pauseHintEn: 'Take a brief breath before and hold a 200-350 ms comma pause after.',
    example: 'The first draft sounded flat. However, once she slowed down, every contrast landed cleanly.',
    mistakeExample: 'The first draft sounded flat, however she fixed it quickly.',
    mistakeNoteTr: 'Tek virgülle iki bağımsız cümleyi bağlama (comma splice). Nokta veya noktalı virgül kullan.',
    mistakeNoteEn: 'Avoid joining two full clauses with a single comma. Use a period or semicolon before however.',
    highlight: true,
  },
  {
    id: 'whereas',
    term: 'whereas',
    categoryTr: 'Doğrudan Karşıtlık',
    categoryEn: 'Direct Contrast',
    structureTr: 'Tam cümle, whereas + tam cümle. (İki özneyi veya sonucu yan yana koyar)',
    structureEn: 'Clause, whereas + clause. (Balances two opposing subjects or outcomes)',
    pauseHintTr: '“whereas” öncesinde hafif dur; ardından gelen karşıt özneyi perde olarak biraz yukarı al.',
    pauseHintEn: 'Pause lightly before “whereas” and lift pitch slightly on the contrasting subject.',
    example: 'American English keeps the final /r/ audible, whereas British English usually drops it before a pause.',
    mistakeExample: 'Whereas the plan is useful. We need more time.',
    mistakeNoteTr: '“whereas” tek başına yeni bir cümle başlatmak için kullanılmaz; ana cümleye bağla.',
    mistakeNoteEn: 'Do not leave “whereas” in a standalone fragment; attach it to the main clause.',
    highlight: true,
  },
  {
    id: 'albeit',
    term: 'albeit',
    categoryTr: 'Kısa Kısıtlama · Öbek Önü',
    categoryEn: 'Concessive · Phrase Only',
    structureTr: 'Ana cümle, albeit + sıfat / zarf / isim öbeği. (Tam cümle kurmaz!)',
    structureEn: 'Main clause, albeit + adjective / adverb / phrase. (No finite verb clause!)',
    pauseHintTr: 'Öncesinde kısa virgül nefesi; öbeği düşürmeden tek akışta bitir.',
    pauseHintEn: 'Use a brief comma pause before it, then carry the phrase cleanly without dropping.',
    example: 'The room had noticeable echo, albeit manageable with a closer microphone.',
    mistakeExample: 'The room worked well, albeit the echo was loud.',
    mistakeNoteTr: 'Kritik kural: “albeit” arkasına özne + çekimli fiil (tam cümle) almaz. Tam cümle için “although” kullan.',
    mistakeNoteEn: 'Key rule: “albeit” cannot introduce a full subject + finite verb clause. Use “although” instead.',
    highlight: true,
  },
  {
    id: 'although',
    term: 'although',
    categoryTr: 'Ödün · Yan Cümle',
    categoryEn: 'Concession · Subordinate Clause',
    structureTr: 'Although + tam cümle, ana cümle.',
    structureEn: 'Although + clause, main clause.',
    pauseHintTr: 'Yan cümlenin bittiği virgülde nefes boşluğu bırak.',
    pauseHintEn: 'Pause at the comma where the subordinate clause ends.',
    example: 'Although the passage looked short, reading it calmly took careful breath control.',
    mistakeExample: 'Although it was difficult, but we finished the drill.',
    mistakeNoteTr: '“Although” ile aynı cümlede “but” kullanma; iki zıtlık bağlacı çakışır.',
    mistakeNoteEn: 'Never pair “although” and “but” in the same sentence.',
  },
  {
    id: 'though',
    term: 'though',
    categoryTr: 'Ödün · Esnek Konum',
    categoryEn: 'Concession · Flexible',
    structureTr: 'Though + tam cümle, ana cümle. / ... (konuşmada cümle sonunda).',
    structureEn: 'Though + clause, main clause. / End position in speech.',
    pauseHintTr: 'Cümle sonundaki “though” öncesinde mikro duraklama doğal akışı güçlendirir.',
    pauseHintEn: 'In end position, a brief beat before “though” keeps speech natural.',
    example: 'He rushed the opening line; he recovered nicely on the second half, though.',
    mistakeExample: 'Though of the noise, he kept reading.',
    mistakeNoteTr: 'İsim öbeği önünde “though” yerine “despite” gerekir.',
    mistakeNoteEn: 'Use “despite”, not “though”, before a noun phrase.',
  },
  {
    id: 'even though',
    term: 'even though',
    categoryTr: 'Güçlü Ödün',
    categoryEn: 'Strong Concession',
    structureTr: 'Even though + tam cümle, ana cümle. (“although”tan daha keskin vurgu)',
    structureEn: 'Even though + clause, main clause. (Stronger contrast than “although”)',
    pauseHintTr: '“even” üzerinde küçük vurgu ver; “though” ile tek ritim gibi bağla.',
    pauseHintEn: 'Place slight stress on “even” and link smoothly into “though”.',
    example: 'Even though she practiced for ten minutes, the pitch drift dropped noticeably.',
    mistakeExample: 'Even though her tiredness, she kept going.',
    mistakeNoteTr: 'İsim öbeği önünde değil, özne + fiil içeren tam cümle önünde kullanılır.',
    mistakeNoteEn: 'Requires a full clause (subject + verb), not a standalone noun phrase.',
  },
  {
    id: 'despite',
    term: 'despite',
    categoryTr: 'Edat · İsim/Gerund Önü',
    categoryEn: 'Preposition · Noun/-ing',
    structureTr: 'Despite + isim öbeği / -ing fiili, ana cümle. (“of” almaz!)',
    structureEn: 'Despite + noun phrase / -ing form, main clause. (Never “despite of”)',
    pauseHintTr: 'Öbeği tek blok oku, virgülde kısa dur.',
    pauseHintEn: 'Read the prepositional phrase as one unit and pause at the comma.',
    example: 'Despite the background fan noise, the fundamental pitch remained clear.',
    mistakeExample: 'Despite of the echo, the mic held up.',
    mistakeNoteTr: '“despite of” yanlıştır. Ya “despite” ya da “in spite of” kullan.',
    mistakeNoteEn: '“despite of” is incorrect. Use either “despite” or “in spite of”.',
  },
  {
    id: 'in spite of the fact that',
    term: 'in spite of the fact that',
    categoryTr: 'Resmî Ödün · Tam Cümle',
    categoryEn: 'Formal Concession · Clause',
    structureTr: 'In spite of the fact that + tam cümle, ana cümle.',
    structureEn: 'In spite of the fact that + clause, main clause.',
    pauseHintTr: 'Uzun öbeği “in spite of / the fact that” diye iki nefes parçasına bölme; tek blokta taşı.',
    pauseHintEn: 'Keep the connector phrase smooth rather than chopping every word.',
    example: 'In spite of the fact that the room was small, the tone stayed clean.',
    mistakeExample: 'In spite of the fact that the noise, we recorded anyway.',
    mistakeNoteTr: '“the fact that” sonrasında tam cümle zorunludur; kısa isim varsa doğrudan “despite” daha nettir.',
    mistakeNoteEn: '“the fact that” requires a full clause; if only a noun follows, prefer “despite”.',
  },
  {
    id: 'furthermore',
    term: 'furthermore',
    categoryTr: 'Ekleme · Geliştirme',
    categoryEn: 'Addition',
    structureTr: 'Tam cümle. Furthermore, tam cümle.',
    structureEn: 'Clause. Furthermore, clause.',
    pauseHintTr: 'Öncesinde tam duraklama, sonrasında kısa virgül nefesi al.',
    pauseHintEn: 'Full stop pause before, brief comma pause after.',
    example: 'The exercise checks pitch drift. Furthermore, it flags shouting before it strains your throat.',
    mistakeExample: 'I practiced scales, furthermore I tried diction.',
    mistakeNoteTr: 'İki ayrı cümleyi tek virgülle bağlamak yerine nokta veya noktalı virgül koy.',
    mistakeNoteEn: 'Separate independent clauses with a period or semicolon before “furthermore”.',
  },
  {
    id: 'in conclusion',
    term: 'in conclusion',
    categoryTr: 'Kapanış · Özet',
    categoryEn: 'Closing · Summary',
    structureTr: 'In conclusion, ana yargıyı özetleyen kısa cümle.',
    structureEn: 'In conclusion, concise closing clause.',
    pauseHintTr: '“conclusion” sonrası bir an dur; kapanış cümlesini daha ağır ve alçak tonda bitir.',
    pauseHintEn: 'Pause briefly after “conclusion” and lower pitch cleanly on the closing phrase.',
    example: 'In conclusion, slowing down by ten percent improves both clarity and breath control.',
    mistakeExample: 'In conclusion I think maybe we can talk more later.',
    mistakeNoteTr: 'Kapanıştan sonra yeni ve alakasız bir konu açma; mevcut fikri tek cümlede topla.',
    mistakeNoteEn: 'Keep it focused on summarizing the point rather than opening a brand-new topic.',
  },
];

export interface EnglishReadingPassage {
  id: string;
  titleTr: string;
  titleEn: string;
  focusConnectors: string[];
  targetWpmMin: number;
  targetWpmMax: number;
  text: string;
}

export const ENGLISH_PASSAGES: EnglishReadingPassage[] = [
  {
    id: 'contrast_brief',
    titleTr: 'Kısa Karşıtlık ve Nefes',
    titleEn: 'Contrast & Pacing Brief',
    focusConnectors: ['however', 'whereas', 'albeit'],
    targetWpmMin: 120,
    targetWpmMax: 155,
    text: 'Many learners rush through long English sentences because they fear losing the audience. However, pausing briefly at commas makes every clause easier to follow. Short drills help build control, whereas memorizing rules without speaking aloud leaves hesitation behind. The method is simple, albeit demanding during the first week.',
  },
  {
    id: 'concession_flow',
    titleTr: 'Ödün Bağlaçlarıyla Akıcılık',
    titleEn: 'Concession & Clause Flow',
    focusConnectors: ['although', 'even though', 'despite', 'in conclusion'],
    targetWpmMin: 115,
    targetWpmMax: 150,
    text: 'Although speaking slowly can feel awkward at first, listeners register clarity far more quickly than speed. Even though background noise interferes with quiet vowels, a steady voice cuts through cleanly. Despite the initial hesitation, most speakers settle into a natural rhythm after a few careful passes. In conclusion, consistent pacing beats rushed fluency.',
  },
  {
    id: 'formal_summary',
    titleTr: 'Sunum ve Kapanış Akışı',
    titleEn: 'Presentation & Closing Flow',
    focusConnectors: ['furthermore', 'in spite of the fact that', 'though'],
    targetWpmMin: 120,
    targetWpmMax: 160,
    text: 'In spite of the fact that accent goals vary across speakers, intelligibility depends first on steady timing. Furthermore, clean word endings prevent phrases from blurring together at the end of a breath. You do not need to force a foreign identity; keeping one consistent vowel target helps, though.',
  },
];

export interface ContextCheckQuestion {
  id: string;
  promptTr: string;
  promptEn: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanationTr: string;
  explanationEn: string;
}

export const CONTEXT_CHECK_QUESTIONS: ContextCheckQuestion[] = [
  {
    id: 'q-albeit',
    promptTr: 'Hangi cümlede “albeit” doğru konumlandırılmıştır?',
    promptEn: 'Which sentence uses “albeit” correctly?',
    options: [
      { id: 'a', text: 'The recording sounded clear, albeit the room was noisy.' },
      { id: 'b', text: 'The recording sounded clear, albeit with slight room echo.' },
      { id: 'c', text: 'Albeit he practiced slowly, he still rushed the ending.' },
    ],
    correctOptionId: 'b',
    explanationTr:
      '“albeit” özne + çekimli fiil (tam cümle) almaz; sıfat, zarf veya kısa öbek önünde durur (“albeit with slight room echo”). Tam cümle için “although” kullanılır.',
    explanationEn:
      '“albeit” does not introduce a full subject + finite verb clause; it modifies a phrase (“albeit with slight room echo”). Use “although” for a full clause.',
  },
  {
    id: 'q-however',
    promptTr: '“however” kullanıldığında noktalama ve duraklama açısından hangisi doğrudur?',
    promptEn: 'Which option handles “however” punctuation and clause joining accurately?',
    options: [
      { id: 'a', text: 'The pace was steady, however the ending drifted flat.' },
      { id: 'b', text: 'The pace was steady; however, the ending drifted flat.' },
      { id: 'c', text: 'However the pace was steady, the ending drifted flat.' },
    ],
    correctOptionId: 'b',
    explanationTr:
      'İki tam cümleyi ayırırken “however” öncesinde nokta veya noktalı virgül, sonrasında ise virgül ve kısa bir nefes duraklaması kullanılır.',
    explanationEn:
      'Use a period or semicolon before “however” and a comma (with a brief pause) after it when transitioning between independent clauses.',
  },
  {
    id: 'q-despite',
    promptTr: 'Boşluğa hangi yapı uygundur: “___ the microphone sat far away, the fundamental pitch stayed readable.”',
    promptEn: 'Which connector fits: “___ the microphone sat far away, the fundamental pitch stayed readable.”',
    options: [
      { id: 'a', text: 'Despite' },
      { id: 'b', text: 'Despite of' },
      { id: 'c', text: 'Even though' },
    ],
    correctOptionId: 'c',
    explanationTr:
      'Arkasında özne ve fiil (“the microphone sat...”) içeren tam cümle olduğu için “Even though” gerekir. “Despite” yalnızca isim/öbek alır ve “of” almaz.',
    explanationEn:
      'Because a full clause follows (“the microphone sat...”), “Even though” is required. “Despite” takes a noun phrase and never pairs with “of”.',
  },
];
