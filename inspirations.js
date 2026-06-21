/* ═══════════════════════════════════════════════════════════
   inspirations.js — "ZAINSPIRUJ SIĘ" (prace już sprzedane)
   ───────────────────────────────────────────────────────────
   Galeria Twoich wcześniejszych prac — dla inspiracji.
   To są egzemplarze SPRZEDANE. Pole "canRemake" mówi, czy
   możesz wykonać coś podobnego ponownie.

   JAK DODAĆ PRACĘ:
   • id        — unikalny, np. "i9"
   • cat       — "wisiorki-naszyjniki" | "kolczyki" | "bransoletki"
                 | "pierscionki" | "broszki"   (jak w config.js → CATS)
   • name      — nazwa pracy
   • stone     — z jakiego kamienia (tekst)
   • desc      — krótki opis
   • images    — TABLICA zdjęć, od 1 do 5, np. ["foto/i1-a.jpg", "foto/i1-b.jpg"]
                 Zostaw [] jeśli nie masz zdjęć — pokaże się emoji.
                 Więcej niż 1 zdjęcie → hover przełącza, klik = podgląd ze strzałkami
   • emoji     — ikonka gdy brak zdjęć
   • canRemake — true  → "Mogę wykonać podobne" (pojawia się przycisk)
                 false → "Niepowtarzalny egzemplarz"
   ═══════════════════════════════════════════════════════════ */

const INSPIRATIONS = [
  {
    id: "i1", cat: "wisiorki-naszyjniki",
    name: "Wisiorek Ametyst „Zorza\"", stone: "Ametyst · koraliki seed",
    desc: "Ametyst w gęstym oplocie fioletowo-srebrnych koralików. Jeden z moich ulubionych projektów.",
    images: [], emoji: "💜", canRemake: true,
  },
  {
    id: "i2", cat: "wisiorki-naszyjniki",
    name: "Naszyjnik Labradoryt „Noc\"", stone: "Labradoryt",
    desc: "Duży labradoryt na sznurze z granatowych koralików. Wykonany na zamówienie dla konkretnej osoby.",
    images: [], emoji: "🌙", canRemake: false,
  },
  {
    id: "i3", cat: "bransoletki",
    name: "Bransoletka „Las\"", stone: "Malachit · Awenturyn",
    desc: "Zielona bransoletka z malachitem i awenturynem. Spokój lasu na nadgarstku.",
    images: [], emoji: "🌿", canRemake: true,
  },
  {
    id: "i4", cat: "kolczyki",
    name: "Kolczyki „Krople\"", stone: "Kryształ górski",
    desc: "Drobne kolczyki z kryształem górskim — delikatne, na każdą okazję.",
    images: [], emoji: "💧", canRemake: true,
  },
  {
    id: "i5", cat: "pierscionki",
    name: "Pierścionek „Surowy\"", stone: "Cytryn surowy",
    desc: "Surowy cytryn w oplocie z drutu i koralików. Unikat z konkretnego kawałka kamienia.",
    images: [], emoji: "🟡", canRemake: false,
  },
  {
    id: "i6", cat: "broszki",
    name: "Broszka „Pióro\"", stone: "Lapis lazuli · koraliki",
    desc: "Broszka w kształcie pióra z lapisem lazuli. Pracochłonny, jednorazowy projekt.",
    images: [], emoji: "🪶", canRemake: false,
  },
  {
    id: "i7", cat: "wisiorki-naszyjniki",
    name: "Wisiorek „Serce z kwarcu\"", stone: "Różowy kwarc",
    desc: "Różowy kwarc w kształcie serca, otulony koralikami w odcieniach pudrowego różu.",
    images: [], emoji: "🌸", canRemake: true,
  },
  {
    id: "i8", cat: "kolczyki",
    name: "Kolczyki „Tygrys\"", stone: "Tygrysie oko",
    desc: "Ciepłe, złociste kolczyki z tygrysiego oka. Dodają pewności siebie.",
    images: [], emoji: "🟠", canRemake: true,
  },
];
