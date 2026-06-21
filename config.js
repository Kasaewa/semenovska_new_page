/* ════════════════════════════════════════════════
   config.js — USTAWIENIA STRONY (edytuj tutaj)
   ────────────────────────────────────────────────
   To jedyne miejsce z Twoimi linkami i kontaktem.
   Zmień wartości po prawej stronie znaku ":".
════════════════════════════════════════════════ */

const SITE = {
  // Nazwa marki (widoczna w nagłówku i stopce)
  brandName: "Julia Semenovska",
  brandSub: "Biżuteria",

  // Instagram — wpisz swoją nazwę użytkownika BEZ znaku @
  instagramHandle: "semenovska_pl",

  // E-mail kontaktowy (na razie placeholder — podmień na prawdziwy)
  email: "semenovska@example.com",

  // Link do Twojego sklepu na Rudej Klarze
  // (zostaw "" jeśli jeszcze nie masz — przycisk się nie pojawi)
  rudaKlaraShop: "",
};

/* ── KATEGORIE BIŻUTERII (filtry galerii) ──
   Używane na stronie głównej ORAZ na stronie "Zainspiruj się".
   • key   — wartość pola "cat" w products.js / inspirations.js
   • label — napis na przycisku filtra
   • one   — nazwa pojedyncza (pokazywana na karcie)            */
const CATS = [
  { key: "wisiorki-naszyjniki", label: "Wisiorki i naszyjniki", one: "Wisiorek / naszyjnik" },
  { key: "kolczyki",            label: "Kolczyki",              one: "Kolczyki" },
  { key: "bransoletki",         label: "Bransoletki",          one: "Bransoletka" },
  { key: "pierscionki",         label: "Pierścionki",          one: "Pierścionek" },
  { key: "broszki",             label: "Broszki",              one: "Broszka" },
];

/* ── nie edytuj poniżej ── */
SITE.instagramUrl = `https://www.instagram.com/${SITE.instagramHandle}/`;
SITE.instagramDM = `https://www.instagram.com/direct/new/?username=${SITE.instagramHandle}`;
