# ResourceGuard

Darmowe narzędzie wsparcia w trudnym momencie. Nie jest to landing page produktu,
który dopiero powstanie — wszystko, co strona obiecuje, działa od razu w przeglądarce.

## Co realnie robi

- **Tryb kryzysowy** — 5 sytuacji, w każdej 3 krótkie kroki do odhaczenia.
- **Ćwiczenie oddechowe 4–6** — prowadzony licznik z animacją, bez liczenia w głowie.
- **Telefony zaufania** — zweryfikowane, całodobowe, bezpłatne linie. Klik = połączenie.
- **Offline** — service worker cache'uje stronę po pierwszej wizycie.
- **Zero danych** — brak kont, brak zapisu odpowiedzi, brak śledzenia poza Vercel Analytics.

## Uruchomienie

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # kontrola typów
npm run build      # build produkcyjny
```

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · motion · lucide-react

## Struktura

```
app/            layout, page, globals.css, sitemap, robots, OG image, polityka prywatności
components/
  layout/       Navbar, Footer
  sections/     13 sekcji strony
  ui/           Button, Badge, SectionHeader, FeatureCard, Reveal, AnimatedBackground
lib/data.ts     cała treść strony (PL) — tu edytujesz teksty
lib/site.ts     bazowy URL
public/         manifest PWA, service worker, ikony
```

## Konfiguracja

Skopiuj `.env.example` do `.env.local`. Bez żadnej zmiennej strona działa —
formularz kontaktowy otwiera wtedy program pocztowy zamiast wysyłać w tle.

## Zasady przy edycji treści

Strona trafia do osób w kryzysie, w tym nastolatków. Przy każdej zmianie tekstu:

- nie obiecuj funkcji, której nie ma w kodzie,
- nie dodawaj opinii i liczb, których nie da się potwierdzić,
- zostaw zastrzeżenie, że strona nie zastępuje pomocy medycznej ani służb,
- przed publikacją sprawdź, czy numery telefonów są nadal aktualne.
