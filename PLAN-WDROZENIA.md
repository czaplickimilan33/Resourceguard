# ResourceGuard — domena, publikacja, promocja

Stan na 30.07.2026. Budżet: ~5 zł na start, 0 zł na reklamę.

---

## 1. Domena — co ustaliłem

| Domena | Status | Koszt |
| --- | --- | --- |
| resourceguard.com | **zajęta**, wystawiona na Afternic | 4 888 USD (~19–20 tys. zł) |
| resourceguard.pl | **wolna** | od ~4 zł netto za 1. rok |
| resourceguard.app | **wolna** | wyższy cennik, brak przewagi |

`.com` odpada — to cena poza zasięgiem i nie zwróci się przy darmowym narzędziu.
Bierzemy **resourceguard.pl**. Odbiorca jest polski, treść jest polska,
a `.pl` w wynikach wyszukiwania w Polsce nie jest gorsze od `.com`.

### Pułapka przy zakupie

Pierwszy rok bywa za 0–5 zł, ale **odnowienie kosztuje od ok. 51 do 295 zł brutto**
zależnie od rejestratora. Patrz na cenę odnowienia, nie na promocję.
Przy `.pl` różnica między najtańszym a najdroższym to kilkaset złotych rocznie.

### Kroki

1. Kup `resourceguard.pl` u rejestratora z niskim odnowieniem. Sprawdź cennik odnowień przed zakupem.
2. Vercel → projekt `resourceguard` → Settings → Domains → dodaj `resourceguard.pl` i `www.resourceguard.pl`.
3. U rejestratora ustaw rekordy DNS, które pokaże Vercel (zwykle A na apex + CNAME na www).
4. Vercel → Settings → Environment Variables → `NEXT_PUBLIC_SITE_URL=https://resourceguard.pl`.
5. Redeploy. Sprawdź `resourceguard.pl/sitemap.xml` i `resourceguard.pl/robots.txt`.

---

## 2. Publikacja

```bash
npm run typecheck    # musi przejść bez błędów
npm run build        # musi przejść lokalnie przed pushem
git add -A
git commit -m "Realne narzędzie zamiast landingu: oddech, PWA offline, uczciwe treści"
git push
```

Po deployu **sprawdź na telefonie**, nie tylko na desktopie:

- Czy 112 i 116 111 są widoczne bez scrollowania?
- Czy kliknięcie w numer otwiera dzwonienie?
- Czy ćwiczenie oddechowe płynnie animuje i licznik się zgadza?
- Wyłącz internet, odśwież stronę — czy nadal się otwiera? (działa dopiero po 1. wizycie na buildzie produkcyjnym)
- Czy da się dodać stronę do ekranu głównego?

---

## 3. Promocja bez budżetu

Kolejność ma znaczenie. Punkt 1 daje najwięcej i jest darmowy.

### 3.1 SEO long-tail — najwyższy zwrot

Osoby w kryzysie nie szukają „aplikacja wsparcia kryzysowego". Wpisują w Google
konkretne zdania. Pod te frazy strona nie ma dziś żadnej treści:

- „atak paniki co robić"
- „jak się uspokoić gdy się trzęsę"
- „nie mogę przestać płakać"
- „numer telefonu zaufania dla młodzieży"
- „ćwiczenie oddechowe na stres"

**Ruch:** jedna krótka podstrona na jedną frazę. 400–600 słów, odpowiedź w pierwszym
akapicie, na końcu link do trybu kryzysowego i numery. Nie poradnik na 3000 słów.

To jedyny kanał, który działa w nocy, gdy ktoś faktycznie potrzebuje pomocy.
Konkurencja na te frazy to głównie portale zdrowotne z reklamami — krótka,
konkretna strona bez reklam ma tu realną szansę.

### 3.2 Pedagodzy szkolni i psycholodzy

Najkrótsza droga do młodzieży prowadzi przez dorosłego, któremu ufa.

- Napisz do pedagogów w swoim mieście. Jeden konkretny mail, nie masówka.
- Treść: kim jesteś, co strona robi, że jest darmowa i bez reklam, prośba o opinię merytoryczną.
- **Proś o feedback, nie o promocję.** Pedagog, który coś poprawi, sam poda dalej.
- Zaproponuj gotowy plakat A4 z QR do wywieszenia w szkole.

### 3.3 Fundacje i listy zasobów

Fundacje prowadzą listy miejsc pomocy. Wejście na taką listę daje ruch
i link, który podnosi pozycję w Google.

Napisz do organizacji zajmujących się wsparciem młodzieży z prośbą o sprawdzenie
treści i ewentualne dodanie do zestawienia. Odmowa nic nie kosztuje.

### 3.4 Krótkie wideo — ostrożnie

TikTok i Reels docierają do młodzieży, ale to najbardziej ryzykowny kanał.

**Rób:** pokaż samo ćwiczenie oddechowe, spokojnie, bez muzyki budującej napięcie.
Format „zrób to razem ze mną przez 60 sekund" działa i jest bezpieczny.

**Nie rób:** dramatycznych haczyków w stylu „jeśli to czujesz, to znaczy, że…",
odgrywania kryzysu, statystyk o samobójstwach jako hooka. To ściąga zasięgi
kosztem osób, które są w złym stanie, a konta na takich treściach dostają bany.

### 3.5 Czego nie robić

- Nie płać za reklamy. Google i Meta ograniczają treści o kryzysie psychicznym,
  a zgłoszenie odrzucone raz utrudnia kolejne.
- Nie dopisuj opinii użytkowników, dopóki ich realnie nie zbierzesz.
  Zmyślone opinie to nieuczciwa praktyka rynkowa, nie tylko wstyd.
- Nie obiecuj funkcji przed jej zakodowaniem. To był główny problem tej strony.

---

## 4. Granty — realny obraz

Sprawdziłem programy wsparcia zdrowia psychicznego dzieci i młodzieży
(Fundusze Europejskie 2021–2027, konkursy miejskie, bazy na ngo.pl).

**Wniosek: jako osoba prywatna bez organizacji nie złożysz wniosku w większości z nich.**
Nabory kierowane są do fundacji, stowarzyszeń, samorządów i placówek. Dotacje miejskie
na działania prozdrowotne bywają na poziomie 5–80 tys. zł, ale wnioskodawcą musi być NGO.

Realne drogi, w tej kolejności:

1. **Partnerstwo z istniejącą fundacją** — oni składają wniosek, ty wnosisz gotowe narzędzie.
   Najszybsza i jedyna, która nie wymaga zakładania organizacji.
2. **Konkursy dla młodych** — programy dla uczniów i studentów bywają otwarte dla osób fizycznych.
   Bazę naborów znajdziesz na fundusze.ngo.pl.
3. **Własne stowarzyszenie** — dopiero gdy projekt ma ruch i partnerów. Nie teraz.

Do rozmowy z fundacją potrzebujesz jednej strony: co narzędzie robi, ile osób z niego
korzysta, co chcesz dalej zbudować. Punkt 3.1 daje liczby do tej rozmowy.

---

## 5. Kolejność na najbliższe tygodnie

1. Kup domenę, podepnij, zdeployuj, przetestuj na telefonie.
2. Napisz 3 podstrony pod frazy z 3.1.
3. Wyślij 10 maili do pedagogów. Popraw to, co wytkną.
4. Dopiero mając ruch i feedback — rozmowy z fundacjami.

Sprzedaż projektu wraca na stół dopiero po punkcie 3. Bez ruchu i użytkowników
nie ma czego wyceniać.
