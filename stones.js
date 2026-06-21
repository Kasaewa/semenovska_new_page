/* ═══════════════════════════════════════════════════════════
   stones.js — KAMIENIE (leksykon + kamienie dostępne)
   ───────────────────────────────────────────────────────────
   Dwie tablice:
   • STONES           — leksykon: opisy właściwości kamieni
   • AVAILABLE_STONES — surowiec, z którego możesz zrobić cudeńko

   FILTRY:
   • color: "fioletowy" | "niebieski" | "rozowy" | "zielony"
            | "czarny" | "zlocisty" | "przezroczysty"
   • group (właściwości): "ochrona" | "milosc" | "spokoj"
            | "moc" | "prawda"   (można podać kilka)
   ═══════════════════════════════════════════════════════════ */

/* ── LEKSYKON — wyświetlany alfabetycznie ── */
const STONES = [
  {
    name: "Akwamaryn", latin: "Aquamarina", emoji: "🩵",
    tags: ["Spokój", "Odwaga", "Komunikacja"], group: ["spokoj", "prawda"], color: "niebieski",
    desc: "Błękitna woda, spokojne morze. Akwamaryn koi nerwy i łagodzi stres. Kamień odwagi emocjonalnej — pomaga mówić o uczuciach.",
    chakra: "Gardło, Serce",
  },
  {
    name: "Ametyst", latin: "Amethystus", emoji: "💜",
    tags: ["Spokój", "Intuicja", "Ochrona"], group: ["ochrona", "spokoj"], color: "fioletowy",
    desc: "Kamień spokoju i duchowości. Głęboki fiolet wycisza myśli, wspiera sen i intuicję. Od wieków noszony jako ochrona przed niepokojem i negatywną energią.",
    chakra: "Trzecie oko, Korona",
  },
  {
    name: "Hematyt", latin: "Haematites", emoji: "⚫",
    tags: ["Uziemienie", "Skupienie", "Stabilność"], group: ["moc", "spokoj"], color: "czarny",
    desc: "Metalicznie szary, ciężki, ziemski. Hematyt uziemia i stabilizuje. Pomaga skupić się, wrócić do ciała i codzienności.",
    chakra: "Podstawa",
  },
  {
    name: "Kryształ Górski", latin: "Quartz cristallus", emoji: "🔮",
    tags: ["Czystość", "Amplifikacja", "Klarowność"], group: ["spokoj"], color: "przezroczysty",
    desc: "Czysty jak woda, przejrzysty jak intencja. Amplifikuje energię wszystkiego w swoim otoczeniu i oczyszcza przestrzeń. Wzmacnia działanie innych kamieni.",
    chakra: "Wszystkie",
  },
  {
    name: "Labradoryt", latin: "Labradorite", emoji: "🔵",
    tags: ["Transformacja", "Ochrona", "Magia"], group: ["ochrona"], color: "niebieski",
    desc: "Kamień transformacji i magii. Jego charakterystyczna labradorescencja — gra barw ukryta wewnątrz — ujawnia się w ruchu. Chroni aurę, wzmacnia intuicję.",
    chakra: "Gardło, Trzecie oko",
  },
  {
    name: "Lapis Lazuli", latin: "Lapis lazuli", emoji: "🔷",
    tags: ["Mądrość", "Prawda", "Komunikacja"], group: ["prawda"], color: "niebieski",
    desc: "Granatowy kamień mądrości z iskrami złotego pirytu jak gwiazdy. Wzmacnia autentyczną komunikację, pomaga wyrażać siebie i mówić prawdę.",
    chakra: "Gardło, Trzecie oko",
  },
  {
    name: "Malachit", latin: "Malachitum", emoji: "💚",
    tags: ["Zmiana", "Ochrona", "Serce"], group: ["ochrona", "milosc"], color: "zielony",
    desc: "Intensywna zieleń z koncentrycznymi wzorami — jak przekrój przez drzewo. Kamień głębokiej zmiany i ochrony, pomaga otwierać serce na nowe rozdziały.",
    chakra: "Serce",
  },
  {
    name: "Obsydian", latin: "Obsidianus", emoji: "🖤",
    tags: ["Ochrona", "Prawda", "Oczyszczenie"], group: ["ochrona", "prawda"], color: "czarny",
    desc: "Czarne wulkaniczne szkło. Silny kamień ochronny, który odbija negatywną energię i odsłania prawdę — także o sobie samym. Pomaga puścić to, co już nie służy.",
    chakra: "Podstawa",
  },
  {
    name: "Różowy Kwarc", latin: "Quartz roseus", emoji: "🌸",
    tags: ["Miłość", "Łagodność", "Serce"], group: ["milosc", "spokoj"], color: "rozowy",
    desc: "Kamień bezwarunkowej miłości — do innych i do siebie. Delikatna różowa barwa koi serce, pomaga w wybaczaniu i otwieraniu się na nowe relacje.",
    chakra: "Serce",
  },
  {
    name: "Tygrysie Oko", latin: "Oculus tigridis", emoji: "🟡",
    tags: ["Pewność siebie", "Decyzje", "Siła"], group: ["moc"], color: "zlocisty",
    desc: "Złociste pasy w kamieniu hipnotyzują jak spojrzenie tygrysa. Kamień pewności siebie, odwagi i realizmu, pomaga podejmować decyzje.",
    chakra: "Splot słoneczny",
  },
];

/* ── KAMIENIE DOSTĘPNE — surowiec do zamówienia ──
   • available: false → "Niedostępny" + brak przycisku  */
const AVAILABLE_STONES = [
  {
    name: "Ametyst surowy", emoji: "💜", image: null,
    desc: "Nieoszlifowany kawałek ametystu — naturalna, surowa forma kamienia spokoju i intuicji.",
    group: ["ochrona", "spokoj"], color: "fioletowy", available: true,
  },
  {
    name: "Labradoryt — większy kawałek", emoji: "🔵", image: null,
    desc: "Duży kawałek labradorytu z piękną labradorescencją — widoczna gra kolorów w świetle.",
    group: ["ochrona"], color: "niebieski", available: true,
  },
  {
    name: "Różowy kwarc", emoji: "🌸", image: null,
    desc: "Delikatny, jasny różowy kwarc — kamień miłości własnej i łagodności serca.",
    group: ["milosc", "spokoj"], color: "rozowy", available: true,
  },
  {
    name: "Lapis lazuli", emoji: "🔷", image: null,
    desc: "Głęboki granat z widocznymi iskrami pirytu. Mam ostatni kawałek tej wielkości.",
    group: ["prawda"], color: "niebieski", available: false,
  },
  {
    name: "Kryształ górski", emoji: "🔮", image: null,
    desc: "Przejrzysty, czysty kryształ — uniwersalny amplifikator energii.",
    group: ["spokoj"], color: "przezroczysty", available: true,
  },
  {
    name: "Malachit", emoji: "💚", image: null,
    desc: "Intensywnie zielony kamień z charakterystycznym wzorem. Mam kilka mniejszych kawałków.",
    group: ["ochrona", "milosc"], color: "zielony", available: true,
  },
];
