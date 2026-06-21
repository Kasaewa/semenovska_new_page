/* ═══════════════════════════════════════════════════════════
   products.js — TWOJE PRODUKTY (to tutaj zarządzasz galerią)
   ───────────────────────────────────────────────────────────
   JAK DODAĆ PRODUKT:
   1. Skopiuj jeden obiekt { ... } razem z przecinkiem
   2. Wklej go i zmień pola:
      • id          — unikalny, np. "w6"
      • cat         — "wisiorki-naszyjniki" | "kolczyki" | "bransoletki"
                       | "pierscionki" | "broszki"
                       (kategorie ustawiasz w pliku config.js → CATS)
      • name        — nazwa pracy
      • stone       — z jakiego kamienia (tekst)
      • desc        — opis (pokazuje się po kliknięciu "Opis")
      • images      — TABLICA zdjęć, od 1 do 5, np.:
                       ["foto/w1-a.jpg", "foto/w1-b.jpg", "foto/w1-c.jpg"]
                       Zostaw [] (pustą tablicę) jeśli nie masz jeszcze zdjęć
                       — pokaże się emoji jako placeholder.
                       • 1 zdjęcie  → normalna karta, klik = powiększenie
                       • 2-5 zdjęć → przy najechaniu zdjęcia same się
                         przełączają, widać liczbę zdjęć w rogu, a klik
                         otwiera duży podgląd z przełączaniem strzałkami
      • emoji       — ikonka gdy brak zdjęć, np. "💜"
      • isNew       — true pokazuje plakietkę "Nowe"
      • available   — false pokazuje "Sprzedany" i ukrywa przyciski
      • rudaKlara   — link do tej pracy na Rudej Klarze  LUB  ""  (brak przycisku)
   ═══════════════════════════════════════════════════════════ */

const PRODUCTS = [

  /* ── WISIORKI ── */
  {
    id: "w1", cat: "wisiorki-naszyjniki",
    name: "Ametyst otulony", stone: "Ametyst naturalny",
    desc: "Głęboki fiolet ametystu. Kamień spokoju i intuicji — od wieków noszony jako ochrona przed niepokojem i lękiem. Opleciony delikatnymi koralikami.",
    images: ["foto/img_main/w1-1.jpg", "foto/img_main/w1-2.jpg", "foto/img_main/w1-3.jpg"], emoji: "💜", isNew: true, available: true, rudaKlara: "",
  },
  {
    id: "w2", cat: "wisiorki-naszyjniki",
    name: "Labradoryt tańczący", stone: "Labradoryt",
    desc: "Każdy ruch odsłania nowe światło — niebieskie, zielone, złote. Kamień transformacji i ochrony aury. Technika szydełkowania z koralików.",
    images: ["foto/img_main/w2-1.jpg", "foto/img_main/w2-2.jpg", "foto/img_main/w2-3.jpg","foto/img_main/w2-4.jpg"], emoji: "🔵", isNew: false, available: true, rudaKlara: "",
  },
  {
    id: "w3", cat: "wisiorki-naszyjniki",
    name: "Kryształ górski", stone: "Kryształ górski",
    desc: "Czysta przejrzystość, nieograniczona głębia. Amplifikuje intencje i oczyszcza przestrzeń. Opleciony srebrnymi koralikami.",
    images: ["foto/img_main/w3-1.jpg", "foto/img_main/w3-2.jpg"], emoji: "🔮", isNew: true, available: true, rudaKlara: "",
  },
  {
    id: "w4", cat: "wisiorki-naszyjniki",
    name: "Różowy kwarc", stone: "Różowy kwarc",
    desc: "Kamień miłości własnej i łagodności serca. Delikatna różowa barwa koi emocje. Haft koralikowy w odcieniach różu.",
    images: ["foto/img_main/w4-1.jpg", "foto/img_main/w4-2.jpg", "foto/img_main/w4-3.jpg"], emoji: "🌸", isNew: false, available: true, rudaKlara: "",
  },
  {
    id: "w5", cat: "wisiorki-naszyjniki",
    name: "Lapis lazuli", stone: "Lapis lazuli",
    desc: "Granatowy kamień z iskrami złotego pirytu. Wzmacnia komunikację i pomaga wyrażać siebie autentycznie. Szydełkowanie z koralików.",
    images: [], emoji: "🔷", isNew: false, available: false, rudaKlara: "",
  },
  {
    id: "n1", cat: "wisiorki-naszyjniki",
    name: "Naszyjnik Akwamaryn", stone: "Akwamaryn · koraliki szklane",
    desc: "Delikatny naszyjnik z akwamarynem na nieregularnym sznurze z koralików. Odcienie morskiej wody — spokój na co dzień.",
    images: [], emoji: "🧿", isNew: true, available: true, rudaKlara: "",
  },

  /* ── BRANSOLETKI ── */
  {
    id: "b1", cat: "bransoletki",
    name: "Bransoletka Ziemia", stone: "Hematyt · Tygrysie oko",
    desc: "Uziemiający hematyt zestawiony z ciepłym tygrysim okiem. Koraliki mosiężne dodają złotego akcentu. Regulowana długość.",
    images: [], emoji: "🟤", isNew: false, available: true, rudaKlara: "",
  },
  {
    id: "b2", cat: "bransoletki",
    name: "Bransoletka Morze", stone: "Akwamaryn · Labradoryt",
    desc: "Odcienie oceanu na nadgarstku. Akwamaryn koi, labradoryt chroni. Koraliki szklane w odcieniach morskiej piany.",
    images: [], emoji: "🩵", isNew: true, available: true, rudaKlara: "",
  },
  {
    id: "b3", cat: "bransoletki",
    name: "Bransoletka Ametyst", stone: "Ametyst · Kryształ górski",
    desc: "Spokój w każdym ruchu nadgarstka. Ametyst i kryształ górski przeplatane srebrnymi koralikami seed.",
    images: [], emoji: "💜", isNew: false, available: true, rudaKlara: "",
  },

  /* ── KOLCZYKI ── */
  {
    id: "e1", cat: "kolczyki",
    name: "Kolczyki Lapis", stone: "Lapis lazuli",
    desc: "Granatowe niebo z gwiazdami pirytu — każda para trochę inna, bo każdy kamień inny. Zakończenia chirurgiczne 316L.",
    images: [], emoji: "✦", isNew: false, available: true, rudaKlara: "",
  },
  {
    id: "e2", cat: "kolczyki",
    name: "Kolczyki Malachit", stone: "Malachit",
    desc: "Intensywna zieleń z charakterystycznymi wzorami koncentrycznymi. Kamień ochrony i głębokiej zmiany. Zakończenia chirurgiczne.",
    images: [], emoji: "💚", isNew: true, available: true, rudaKlara: "",
  },

  /* ── PIERŚCIONKI ── */
  {
    id: "p1", cat: "pierscionki",
    name: "Pierścionek Ametyst", stone: "Ametyst naturalny",
    desc: "Surowy ametyst oprawiony w oplot z koralików i drutu. Rozmiar regulowany. Baza ze stali chirurgicznej 316L.",
    images: [], emoji: "💍", isNew: true, available: true, rudaKlara: "",
  },
  {
    id: "p2", cat: "pierscionki",
    name: "Pierścionek Kwarc", stone: "Kwarc różowy",
    desc: "Delikatny różowy kwarc w srebrnym oplocie koralikowym. Subtelny, codzienny, łatwy do zestawiania.",
    images: [], emoji: "🌷", isNew: false, available: true, rudaKlara: "",
  },

  /* ── BROSZKI ── */
  {
    id: "br1", cat: "broszki",
    name: "Broszka Malachit", stone: "Malachit",
    desc: "Zielona broszka z malachitem oprawionym w oplot z koralików. Ozdobi płaszcz, marynarkę albo kapelusz.",
    images: [], emoji: "🍃", isNew: true, available: true, rudaKlara: "",
  },
];
