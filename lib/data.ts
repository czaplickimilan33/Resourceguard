import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Brain,
  Building2,
  ClipboardCheck,
  Compass,
  Footprints,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Home,
  ListChecks,
  PhoneCall,
  School,
  Search,
  ShieldAlert,
  ShieldCheck,
  Siren,
  WifiOff,
  Wind,
} from "lucide-react";

/* ---------------------------------- Nawigacja --------------------------------- */

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Start", href: "#start" },
  { label: "Tryb kryzysowy", href: "#crisis-mode" },
  { label: "Oddech", href: "#breathing" },
  { label: "Telefony", href: "#help" },
  { label: "Funkcje", href: "#features" },
  { label: "Misja", href: "#mission" },
  { label: "Kontakt", href: "#contact" },
];

/* ------------------------------ Szybkie wartości ------------------------------ */

export interface TrustIndicator {
  icon: LucideIcon;
  label: string;
}

export const trustIndicators: TrustIndicator[] = [
  { icon: ListChecks, label: "Proste kroki zamiast chaosu" },
  { icon: WifiOff, label: "Tryb offline" },
  { icon: HeartHandshake, label: "Wsparcie psychiczne" },
  { icon: HeartPulse, label: "Instrukcje pierwszej pomocy" },
];

/* ---------------------------------- Problemy ---------------------------------- */

export interface ProblemCard {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const problems: ProblemCard[] = [
  {
    icon: Brain,
    title: "Stres blokuje decyzje",
    text: "W silnym stresie trudniej myśleć logicznie i planować. Nawet proste decyzje stają się obciążeniem, a długie poradniki przestają być czytelne.",
  },
  {
    icon: Search,
    title: "Informacje są rozproszone",
    text: "Instrukcje pierwszej pomocy, numery alarmowe i procedury bezpieczeństwa są rozrzucone po dziesiątkach stron. W kryzysie nie ma czasu ich szukać.",
  },
  {
    icon: WifiOff,
    title: "Internet nie zawsze działa",
    text: "Brak zasięgu, przeciążona sieć, rozładowany router. Najważniejsze informacje powinny być dostępne także wtedy, gdy połączenie zawodzi.",
  },
  {
    icon: Footprints,
    title: "Brakuje pierwszego kroku",
    text: "Większość materiałów mówi wszystko naraz. Człowiek w stresie potrzebuje jednego jasnego działania, od którego można zacząć.",
  },
];

/* ----------------------------------- Filary ----------------------------------- */

export interface Pillar {
  icon: LucideIcon;
  step: string;
  title: string;
  text: string;
}

export const pillars: Pillar[] = [
  {
    icon: Compass,
    step: "01",
    title: "Zrozum sytuację",
    text: "Krótkie wskazówki pomagają nazwać to, co się dzieje — bez diagnoz, bez oceniania i bez ściany tekstu.",
  },
  {
    icon: ListChecks,
    step: "02",
    title: "Wykonaj pierwszy krok",
    text: "Zamiast długiego artykułu dostajesz prostą checklistę: jedno działanie na raz, w logicznej kolejności.",
  },
  {
    icon: ShieldCheck,
    step: "03",
    title: "Miej to pod ręką",
    text: "Dodaj stronę do ekranu głównego, a kroki i numery zostaną na telefonie — również wtedy, gdy zabraknie zasięgu.",
  },
];

/* ----------------------------------- Funkcje ---------------------------------- */

export interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const features: Feature[] = [
  {
    icon: Siren,
    title: "Tryb kryzysowy",
    text: "Pięć sytuacji, w każdej trzy krótkie kroki. Zaznaczasz to, co już za Tobą.",
  },
  {
    icon: Wind,
    title: "Ćwiczenie oddechowe",
    text: "Prowadzony oddech 4–6 z widocznym licznikiem. Nie musisz nic liczyć w głowie.",
  },
  {
    icon: PhoneCall,
    title: "Telefony zaufania",
    text: "Całodobowe, bezpłatne linie wsparcia. Jedno kliknięcie i telefon dzwoni.",
  },
  {
    icon: WifiOff,
    title: "Działa offline",
    text: "Po pierwszym otwarciu kroki i numery zostają na telefonie — także bez zasięgu.",
  },
  {
    icon: ShieldCheck,
    title: "Bez kont i śledzenia",
    text: "Nie zakładasz konta i nie podajesz maila. Nie zbieramy o Tobie danych.",
  },
  {
    icon: BookOpen,
    title: "Prosty język",
    text: "Krótkie zdania zamiast poradników — tak, żeby dało się to czytać w stresie.",
  },
];

/* ----------------------------- Scenariusze kryzysowe --------------------------- */

export interface CrisisScenario {
  id: string;
  icon: LucideIcon;
  label: string;
  badge: string;
  headline: string;
  message: string;
  steps: string[];
  reminder: string;
}

export const crisisScenarios: CrisisScenario[] = [
  {
    id: "panika",
    icon: Wind,
    label: "Jestem w panice",
    badge: "Wsparcie psychiczne",
    headline: "Najpierw wróć do oddechu.",
    message:
      "To, co czujesz, jest reakcją ciała na stres. Można ją spokojnie wyciszyć — krok po kroku.",
    steps: [
      "Oprzyj stopy o podłoże i nazwij 5 rzeczy, które widzisz.",
      "Oddychaj wolniej: wdech 4 sekundy, wydech 6 sekund.",
      "Napisz lub zadzwoń do osoby z listy kontaktów.",
    ],
    reminder:
      "Jeśli grozi Ci bezpośrednie niebezpieczeństwo, skontaktuj się z numerem alarmowym.",
  },
  {
    id: "pierwsza-pomoc",
    icon: HeartPulse,
    label: "Potrzebuję pierwszej pomocy",
    badge: "Pierwsza pomoc",
    headline: "Sprawdź bezpieczeństwo, oddech i reakcję.",
    message:
      "Działaj spokojnie i po kolei. Nie musisz wiedzieć wszystkiego — wystarczy kolejny krok.",
    steps: [
      "Upewnij się, że miejsce jest bezpieczne.",
      "Sprawdź, czy osoba reaguje i oddycha.",
      "Wezwij pomoc, jeśli sytuacja jest poważna.",
    ],
    reminder:
      "ResourceGuard nie zastępuje kursu pierwszej pomocy ani służb ratunkowych.",
  },
  {
    id: "offline",
    icon: WifiOff,
    label: "Nie mam internetu",
    badge: "Tryb offline",
    headline: "Najważniejsze materiały masz przy sobie.",
    message:
      "Pobrane wcześniej poradniki i kontakty działają bez sieci. Nie potrzebujesz połączenia, żeby zrobić pierwszy krok.",
    steps: [
      "Ta strona działa dalej — kroki i numery masz pod ręką bez połączenia.",
      "Połączenia telefoniczne działają niezależnie od internetu. Możesz dzwonić.",
      "Jeśli rozmowa się nie łączy, spróbuj SMS — często dochodzi przy słabym zasięgu.",
    ],
    reminder:
      "Połączenie z numerem alarmowym często działa nawet przy bardzo słabym zasięgu.",
  },
  {
    id: "zagrozenie",
    icon: ShieldAlert,
    label: "Czuję zagrożenie",
    badge: "Bezpieczeństwo",
    headline: "Twoje bezpieczeństwo jest teraz najważniejsze.",
    message:
      "Zaufaj swojej ocenie sytuacji. Lepiej zareagować za wcześnie niż za późno.",
    steps: [
      "Jeśli możesz, oddal się od źródła zagrożenia w bezpieczniejsze miejsce.",
      "Powiadom zaufaną osobę, gdzie jesteś i co się dzieje.",
      "Miej telefon pod ręką — naładowany, z numerem alarmowym na wierzchu.",
    ],
    reminder:
      "Jeśli zagrożenie jest bezpośrednie, zadzwoń pod lokalny numer alarmowy.",
  },
  {
    id: "przygotowanie",
    icon: ClipboardCheck,
    label: "Chcę się przygotować",
    badge: "Przygotowanie",
    headline: "Spokój buduje się przed kryzysem.",
    message:
      "Kilka minut przygotowania dziś to mniej chaosu w trudnym momencie.",
    steps: [
      "Zapisz w telefonie dwa numery: do bliskiej osoby i do linii wsparcia.",
      "Dodaj tę stronę do ekranu głównego — zadziała też bez internetu.",
      "Przećwicz oddech 4–6 raz teraz, na spokojnie. Łatwiej go wtedy powtórzyć.",
    ],
    reminder:
      "Przygotowanie to proces. Wystarczy jedna rzecz dziś — reszta może poczekać.",
  },
];

/* ----------------------------------- Proces ----------------------------------- */

export interface ProcessStep {
  step: string;
  title: string;
  text: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "1",
    title: "Wybierasz sytuację",
    text: "Panika, pierwsza pomoc, brak internetu, zagrożenie albo przygotowanie.",
  },
  {
    step: "2",
    title: "Dostajesz krótkie kroki",
    text: "Bez ściany tekstu. Najpierw najważniejsze działanie.",
  },
  {
    step: "3",
    title: "Uspokajasz oddech",
    text: "Prowadzone ćwiczenie 4–6, jeśli tego teraz potrzebujesz.",
  },
  {
    step: "4",
    title: "Dzwonisz, jeśli chcesz",
    text: "Numery całodobowych linii wsparcia masz na tej samej stronie.",
  },
];

/* --------------------------------- Zastosowania -------------------------------- */

export interface UseCase {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const useCases: UseCase[] = [
  {
    icon: GraduationCap,
    title: "Dla młodych osób",
    text: "Prosty język, ćwiczenia uspokajające i szybki kontakt do zaufanych osób.",
  },
  {
    icon: Home,
    title: "Dla rodziców",
    text: "Checklisty domowe, kontakty, procedury i spokojne instrukcje dla całej rodziny.",
  },
  {
    icon: School,
    title: "Dla szkół",
    text: "Materiały edukacyjne, scenariusze kryzysowe i wsparcie profilaktyczne.",
  },
  {
    icon: Building2,
    title: "Dla organizacji",
    text: "Narzędzie wspierające komunikację i przygotowanie zespołów w trudnych sytuacjach.",
  },
];

/* ---------------------------------- Wartości ---------------------------------- */

export interface Value {
  title: string;
  text: string;
}

export const values: Value[] = [
  { title: "Prostota", text: "Krótkie instrukcje zamiast ściany tekstu." },
  { title: "Dostępność", text: "Czytelnie, offline i bez barier." },
  { title: "Odpowiedzialność", text: "Jasne granice tego, czym aplikacja nie jest." },
  { title: "Spokój", text: "Interfejs, który wycisza zamiast straszyć." },
  { title: "Prywatność", text: "Twoje dane i kontakty należą do Ciebie." },
  { title: "Użyteczność", text: "Wszystko ma działać wtedy, gdy głowa nie działa idealnie." },
];

/* ----------------------------------- Kontakt ---------------------------------- */

export const contactTypes = [
  "Uwaga do treści",
  "Współpraca",
  "Szkoła / organizacja",
  "Zgłoszenie błędu",
  "Inne",
];

export interface ContactCard {
  title: string;
  text: string;
}

export const contactCards: ContactCard[] = [
  {
    title: "Dla szkół i organizacji",
    text: "Strona jest darmowa i można ją swobodnie podawać dalej — na lekcji, w świetlicy, na tablicy ogłoszeń.",
  },
  {
    title: "Zauważyłeś błąd?",
    text: "Nieaktualny numer albo zdanie, które brzmi źle w trudnym momencie — napisz. Poprawiam takie rzeczy od ręki.",
  },
  {
    title: "Dla specjalistów",
    text: "Psycholodzy, pedagodzy i osoby z fundacji — jeśli coś tu wymaga korekty merytorycznej, chętnie posłucham.",
  },
];

/* ------------------------------ Telefony pomocowe ------------------------------ */

export interface Helpline {
  number: string;
  tel: string;
  name: string;
  desc: string;
  info: string;
}

export const helplines: Helpline[] = [
  {
    number: "116 111",
    tel: "116111",
    name: "Telefon Zaufania dla Dzieci i Młodzieży",
    desc: "Dla dzieci i nastolatków — także przy obniżonym nastroju, depresji, lęku czy problemach w domu i szkole. Prowadzi Fundacja Dajemy Dzieciom Siłę. Dostępny też czat na 116111.pl.",
    info: "24/7 · bezpłatny · anonimowy",
  },
  {
    number: "800 12 12 12",
    tel: "800121212",
    name: "Dziecięcy Telefon Zaufania Rzecznika Praw Dziecka",
    desc: "Wsparcie psychologiczne dla dzieci i młodzieży oraz dorosłych dzwoniących w sprawie dziecka. Dostępny również czat.",
    info: "24/7 · bezpłatny",
  },
  {
    number: "116 123",
    tel: "116123",
    name: "Telefon zaufania dla dorosłych w kryzysie emocjonalnym",
    desc: "Dla dorosłych przeżywających trudne emocje, samotność, kryzys psychiczny lub myśli rezygnacyjne.",
    info: "24/7 · bezpłatny",
  },
  {
    number: "800 70 2222",
    tel: "800702222",
    name: "Centrum Wsparcia dla Osób Dorosłych w Kryzysie Psychicznym",
    desc: "Całodobowe wsparcie psychologiczne dla dorosłych — przy depresji, zaburzeniach psychicznych i kryzysie. Dyżury także mailowo i na czacie.",
    info: "24/7 · bezpłatny",
  },
  {
    number: "800 120 002",
    tel: "800120002",
    name: "Niebieska Linia — przemoc w rodzinie",
    desc: "Ogólnopolski telefon dla osób doświadczających przemocy domowej oraz świadków przemocy.",
    info: "24/7 · bezpłatny",
  },
];

/* --------------------------------- Disclaimer --------------------------------- */

export const disclaimer =
  "ResourceGuard nie zastępuje pomocy medycznej, psychologicznej, prawnej ani służb ratunkowych. W sytuacji bezpośredniego zagrożenia należy skontaktować się z lokalnym numerem alarmowym.";

export const emergencyNote =
  "W sytuacji zagrożenia życia lub zdrowia skontaktuj się z lokalnym numerem alarmowym.";
