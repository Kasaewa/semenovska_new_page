SEMENOVSKA — strona biżuterii (statyczny HTML)
═══════════════════════════════════════════════

To zwykła strona w HTML/CSS/JS — NIE wymaga żadnej instalacji
ani "budowania". Żeby zobaczyć efekt, kliknij dwukrotnie plik
index.html — otworzy się w przeglądarce.

───────────────────────────────────────────────
PLIKI
───────────────────────────────────────────────
  index.html         — Galeria prac (strona główna, filtr: rodzaj biżuterii)
  kamienie.html      — Kamienie: opisy + kamienie dostępne (z filtrami)
  zainspiruj-sie.html — Prace sprzedane (filtry: rodzaj + czy mogę wykonać ponownie)
  about.html         — O mnie
  jak-zamowic.html, wysylka.html, faq.html,
  regulamin.html, polityka.html   — strony informacyjne (stopka)

  config.js       — ► USTAWIENIA: Instagram, e-mail, Ruda Klara, KATEGORIE
  products.js     — ► TWOJE PRODUKTY (galeria główna)
  inspirations.js — ► PRACE SPRZEDANE (strona "Zainspiruj się")
  stones.js       — ► KAMIENIE (leksykon + dostępne)
  style.css       — wspólny wygląd (nie musisz ruszać)
  nav.js          — menu + stopka (nie musisz ruszać)
  foto/           — tutaj wrzucasz zdjęcia

───────────────────────────────────────────────
1) NAJPIERW USTAW SWOJE DANE  →  config.js
───────────────────────────────────────────────
Otwórz config.js i zmień:
  • instagramHandle  — Twoja nazwa na Instagramie (BEZ @)
  • email            — Twój prawdziwy e-mail
  • rudaKlaraShop    — link do Twojego sklepu na Rudej Klarze
                       (zostaw "" jeśli jeszcze nie masz)

───────────────────────────────────────────────
2) JAK DODAĆ PRODUKT  →  products.js
───────────────────────────────────────────────
  1. Skopiuj jeden blok { ... } razem z przecinkiem na końcu
  2. Wklej i zmień pola (instrukcja jest na górze pliku):
     id, cat, name, stone, desc, image, emoji, isNew,
     available, rudaKlara
  3. cat (kategoria) — jedna z kluczy w config.js → CATS:
     "wisiorki-naszyjniki" | "kolczyki" | "bransoletki"
     | "pierscionki" | "broszki"
     (chcesz zmienić nazwy/kolejność kategorii? edytuj CATS w config.js)
  4. available: false  → pokaże "Sprzedany"
  5. rudaKlara: "https://..."  → pojawi się przycisk "Ruda Klara"

───────────────────────────────────────────────
3) JAK DODAĆ ZDJĘCIA
───────────────────────────────────────────────
  • Wrzuć zdjęcia do folderu foto/  (np. foto/w6-1.jpg, foto/w6-2.jpg)
  • W products.js (lub inspirations.js) ustaw:
        images: ["foto/w6-1.jpg", "foto/w6-2.jpg", "foto/w6-3.jpg"]
  • Możesz podać od 1 do 5 zdjęć w tablicy
  • Zostaw images: []  → pokaże się emoji jako placeholder
  • Najlepiej kwadrat, min. 600×600 px

  CO DAJE WIĘCEJ NIŻ 1 ZDJĘCIE:
  • Przy najechaniu myszką na kartę w galerii zdjęcia same się
    przełączają (jedno na sekundę) — widać kółka na dole i licznik
    zdjęć w prawym dolnym rogu karty
  • Kliknięcie na zdjęcie otwiera duży podgląd (lightbox) z możliwością
    przełączania strzałkami ‹ › lub klawiszami ←/→, zamknięcie: Esc
    albo kliknięcie poza zdjęciem

───────────────────────────────────────────────
4) JAK DODAĆ KAMIEŃ  →  stones.js
───────────────────────────────────────────────
  Dwie listy:
   • STONES            — opisy w leksykonie
   • AVAILABLE_STONES  — kamienie, które masz w pracowni
  Filtry:
   • color: "fioletowy" | "niebieski" | "rozowy" | "zielony"
            | "czarny" | "zlocisty" | "przezroczysty"
   • group: "ochrona" | "milosc" | "spokoj" | "moc" | "prawda"
            (można podać kilka, np. ["ochrona","spokoj"])

───────────────────────────────────────────────
5) JAK OPUBLIKOWAĆ STRONĘ W INTERNECIE
───────────────────────────────────────────────
  Opcja A — Netlify (najprościej, za darmo):
   • wejdź na netlify.com → Add new site → Deploy manually
   • przeciągnij CAŁY folder semenovska na stronę
   • gotowe — dostaniesz adres typu twoja-nazwa.netlify.app

  Opcja B — GitHub Pages:
   • wrzuć pliki do repozytorium na GitHub
   • Settings → Pages → Branch: main → /(root) → Save

───────────────────────────────────────────────
6) STRONA "ZAINSPIRUJ SIĘ"  →  inspirations.js
───────────────────────────────────────────────
  Te same pola co w products.js, plus:
   • canRemake: true   → przycisk "Chcę coś podobnego"
   • canRemake: false  → napis "Niepowtarzalny egzemplarz"
  Wszystkie prace tutaj mają automatycznie plakietkę "Sprzedane".

═══════════════════════════════════════════════
Powodzenia! W razie czego wszystko da się zmienić w
plikach config.js / products.js / stones.js.
