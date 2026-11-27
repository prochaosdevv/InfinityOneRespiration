import type { CapnoDataTranslation } from '@/lib/capno-data'

// Polish translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const pl: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Moduł Funkcji Zaawansowanych',
      tagline: 'Zawiera wiele przydatnych funkcji, w tym tethering z innymi użytkownikami.',
      paragraphs: [
        'Oprócz standardowych funkcji Modułu Basic, Moduł Funkcji Zaawansowanych oferuje liczne dodatkowe funkcje oprogramowania, w tym dodawanie towarzyszących wykresów historii do ekranów sygnału na żywo (np. oddechy na minutę i wskaźnik kapnii), nakładanie wielu sygnałów na tym samym wykresie (np. PCO₂ z HRV), biofeedback szacowanego tętniczego PetCO₂ (PaCO₂), alternatywne opcje biofeedbacku wizualnego (zmiany koloru sygnału i tła), tworzenie/zapisywanie zautomatyzowanych sekwencji zadań (np. linia bazowa, stresor, regeneracja), wiele cyfrowych wskaźników średnich lub median nad wykresami na żywo (Pasek Nazwy), cyfrową prezentację powiązanych wartości sygnału nad wykresami na żywo, np. oddechy na minutę (Pasek Korolarny), opcję „wyczyść ekran", alternatywne jednostki miary sygnału (mmHg, kPa, %), pozycjonowanie osi Y (po lewej lub prawej stronie wykresu), wyświetlanie linii siatki na wykresach (TAK/NIE), opcje wyświetlania sygnału (np. linie, słupki), przypisywanie koloru sygnału, kontrolę ukrywania sygnału (ON, OFF), opcje wyświetlania progów (np. kolory i tło), zapisywanie alternatywnych domyślnych opcji ekranu początkowego oraz tethering z innymi właścicielami CapnoGO™, czyli zapisywanie danych pochodzących z instrumentów klientów na kontach Cloud specjalisty.',
      ],
      requires: 'Tethering oznacza połączenie Twojego CapnoGO™ z CapnoGO™ innej osoby. Wymaga Modułu Clients.',
    },
    cellphone: {
      name: 'Moduł Komórkowy',
      tagline: 'Ćwicz CapnoLearning w terenie.',
      paragraphs: [
        'Wielu użytkowników woli pracować na tabletach i telefonach komórkowych niż na komputerach. Praca na komputerze może być również niewygodna, a nawet niemożliwa. Aplikacja mobilna działa zarówno z systemem Android, jak i iPhone i można ją pobrać ze sklepu Apple App Store lub Play Store. Dane są przechowywane w Module Reports lub Module Management.',
        'Monitorowanie w czasie rzeczywistym, biofeedback i rejestrowanie danych Modułu Komórkowego obejmują surowe PCO₂ (kapnogram), PetCO₂, wskaźnik kapnii, oddechy na minutę oraz fizjologię SpO₂ i HRV firm trzecich (§tylko z Modułem HRV§).',
        'Funkcje aplikacji obejmują trening z szablonami oddechowymi, protokoły testowe (np. częstość oddechów), opcje wyzwań zadaniowych, robienie notatek tekstowych i audio, przechwytywanie ekranu (zrzuty), kontrole sygnału i progów (np. funkcja zamrożenia), ustawienia informacji zwrotnej głosowej, cyfrowe odczyty (np. SpO₂), wybór Client i Trainer (tylko z Modułami Clients i Trainers) oraz funkcję przesyłania danych z CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Moduł Clients',
      tagline: 'Zbieraj dane klientów, notatki tekstowe, notatki audio i zrzuty ekranu. Twórz raporty.',
      paragraphs: [
        'Specjaliści oferujący usługi oceny i nauki oddychania będą chcieli zbierać dane sesji i generować raporty sesji dla konkretnych klientów, lub w przypadku innych użytkowników — rodziny, przyjaciół i współpracowników. Ten Moduł zapewnia tę możliwość. Bez niego można rejestrować dane i zapisywać informacje tylko pod jedną nazwą (Self). Możesz tworzyć i edytować Profile Client oraz zapisywać surowe dane, notatki sesji, zrzuty ekranu i notatki audio w Module Reports CapnoDatabase™. Możesz wybrać istniejącego Client lub utworzyć nowego przed lub po wejściu na ekrany na żywo. Możesz również udostępnić swojemu Client unikalne logowanie do bazy danych, aby mógł przeglądać własne dane i raporty.',
      ],
    },
    basic: {
      name: 'Moduł Komputerowy',
      tagline: 'Zawiera oprogramowanie na PC i Apple i jest dołączony do wszystkich CapnoSystem.',
      paragraphs: [
        'Moduł Basic obejmuje protokoły testów oddechowych, wyzwania zadaniowe, wyświetlanie sygnału i historii na żywo, narzędzia zarządzania wyświetlaniem, narzędzia zarządzania ekranem, narzędzia zarządzania sygnałem, trening z szablonami oddechowymi, ekrany treningu biofeedbacku, przechwytywanie obrazów ekranu i wykresów (zrzuty), robienie notatek tekstowych podczas sesji na żywo, robienie notatek audio podczas sesji na żywo, zapisywanie notatek i zrzutów w folderze na pulpicie (niezależnie od rejestrowania danych), informację zwrotną słuchową, informację zwrotną głosową, monitorowanie w tle (np. podczas pracy na komputerze), zarządzanie progami sygnału, adnotacje na wykresach na żywo, integrację z czujnikami SpO₂ Bluetooth firm trzecich, tworzenie wielu rekordów danych w ramach zarejestrowanych sesji oraz liczne funkcje ekranu i wyświetlania, takie jak zamrożenie sygnału, oś X w czasie bezwzględnym vs. czasie zegarowym, regulację rozmiaru czcionki oraz przełączanie PetCO₂ - szacowane PaCO₂.',
      ],
    },
    esports: {
      name: 'Moduł E-sport',
      tagline: 'Śledź oddychanie (CO₂) w momentach porażki i sukcesu podczas grania.\nRejestruj czas reakcji, czas uwagi i dokładność.',
      paragraphs: [
        'Moduł integruje CapnoLearning® z profesjonalnym graniem w e-sport, w tym League of Legends, Counter-Strike 2 i Dota 2. Moduł śledzi CO₂ w czasie rzeczywistym podczas grania i identyfikuje nawyki oddechowe wywoływane przez konkretne zdarzenia (np. utrata punktów), które poważnie zaburzają oddychanie — czyli hiperwentylację prowadzącą do hipokapnii.',
        'W szczególności mierzy wpływ hipokapnii na czas reakcji, czas uwagi i dokładność w krytycznych momentach gry. Następnie dostarcza graczom narzędzia i zautomatyzowane praktyki, aby nauczyć się odchodzić od dysfunkcyjnych nawyków, wyłączać wyzwalacze nawyków i ustanawiać nowe nawyki, które optymalizują oddychanie i poprawiają wydajność.',
        'Oprócz wymienionych powyżej pomiarów wydajności, może również poprawić pamięć krótkotrwałą i podejmowanie strategicznych decyzji, a także zmniejszyć lęk przed wydajnością i inne szkodliwe emocje, np. gniew wywołany hipokapnią.',
      ],
      requires: 'UWAGA: System CapnoGO™ E-sport zawiera również zablokowaną wersję Modułu Basic; korzystanie z dodatkowych Modułów wymaga zakupu odblokowanej wersji Modułu Basic (250,00 USD).',
    },
    groupwork: {
      name: 'Moduł Groupwork',
      tagline: 'Pracuj jednocześnie z maksymalnie sześcioma instrumentami CapnoGO,\nw tym HRV, w środowiskach warsztatowych.',
      paragraphs: [
        'Wielu specjalistów pracuje z klientami w warunkach grupowych. W niektórych grupach członkowie dzielą się swoją osobistą fizjologią oddechową i uczą się od siebie nawzajem pod kierunkiem specjalisty, np. kobiety w ciąży. W innych grupach specjaliści monitorują fizjologię członków, gdy mierzą się z tym samym wyzwaniem lub wykonują tę samą czynność, np. ratownicy i sportowcy. Ten moduł obsługuje obserwację na żywo zachowań oddechowych i HRV dla maksymalnie sześciu osób jednocześnie. Unikalne raporty pracy grupowej, w tym raporty cyfrowe i graficzne, są następnie dostępne w CapnoDatabase™ (Moduł Management).',
      ],
      requires: 'Ten Moduł wymaga Modułów Clients i Management.',
    },
    hrv: {
      name: 'Moduł HRV',
      tagline: 'Połącz swoje CapnoSoftware i Moduł Komórkowy z urządzeniami HRV firm trzecich.\nZintegruj HRV na żywo z fizjologią oddechową na żywo i raportami danych.',
      paragraphs: [
        'Ludzie na całym świecie trenują HRV, którego ważną częścią jest trening oddechowy, w celu zarządzania stresem i emocjami. Moduł HRV importuje dane EKG lub PPG od producentów czujników Bluetooth firm trzecich, np. opaski Polar (dostępnej na Amazon), i rozszerza możliwości CapnoSoftware™ o kompleksowy trening biofeedbacku HRV w połączeniu z CapnoLearning®.',
        'Integruje osobiste i profesjonalne zastosowania treningu HRV z monitorowaniem PCO₂ na komputerach, tabletach i telefonach komórkowych. Wykresy obejmują tętno w czasie rzeczywistym uderzenie po uderzeniu, amplitudę arytmii zatokowej oddechowej (RSA), historie sygnałów (transmisja na żywo średnich lub median), czasy odstępów R-R (tachogram), grafiki FFT (analiza spektralna), poszczególne pasma częstotliwości (VLF, LF i HF) oraz wskaźniki aktywacji, napięcia przywspółczulnego i rezerwy przywspółczulnej.',
        'Ekrany zawierają wiele wykresów tych samych sygnałów wraz z fizjologią oddechową, np. surowe PCO₂ i PetCO₂. Aplikacja Modułu Komórkowego zapewnia uproszczoną wersję powyższego.',
      ],
      requires: 'Ten Moduł wymaga urządzeń Bluetooth HRV firm trzecich, np. opaski Polar (H9 i H10).',
    },
    management: {
      name: 'Moduł Management',
      tagline: 'Zapewnia kompleksowe funkcje zarządzania praktyką\ndo oferowania usług oddechowych.',
      paragraphs: [
        'Moduł Management zastępuje Moduł Reports i w połączeniu z Modułami Clients, Trainers i Groupwork zapewnia kompleksowe zarządzanie ludźmi, działaniami i danymi, w tym klientami, sesjami, wieloma trenerami, wieloma instrumentami, pracą grupową, śledzeniem w terenie, wynajmem instrumentów, tetheringiem z niezależnymi instrumentami, formularzami i ich wypełnianiem, zautomatyzowanym tworzeniem raportów oraz zadaniami domowymi.',
        'Trenerzy współpracujący mają własne loginy i mogą śledzić swoich własnych klientów, którzy również mogą się logować, aby przeglądać swoje dane sesji, raporty specjalisty i wypełnione formularze. ADMIN (właściciel) może śledzić wszystkich trenerów, instrumenty, klientów i sesje. Ten Moduł jest dostępny zarówno w komputerowym CapnoSoftware™, jak i w aplikacji Komórkowej.',
        'Dostępnych jest wiele wstępnie skonfigurowanych raportów sesji do wyboru, zarówno indywidualnych, jak i grupowych, które można ponownie skonfigurować i zapisać. Specjaliści mogą wybrać konkretne rekordy i automatycznie połączyć je w jeden kompleksowy raport, np. notatki sesji i raportu, zrzuty sesji i raportu, wypełnione formularze, dane liczbowe, wykresy i adnotacje. Narzędzia do tworzenia raportów CapnoDatabase™ w Cloud MOGĄ TAKŻE być używane do tworzenia tych samych raportów z danymi znajdującymi się offline na komputerze, a nie na koncie Cloud.',
      ],
    },
    muscles: {
      name: 'Moduł Mięśni (EMG)',
      tagline: 'Zintegruj CapnoSoftware z czujnikami EMG Bluetooth firm trzecich.\nObserwuj aktywność mięśni na żywo podczas CapnoLearning.',
      paragraphs: [
        'Większość specjalistów biofeedbacku włącza trening biofeedbacku mięśniowego (EMG, elektromiograficznego) podczas wykonywania biofeedbacku oddechowego z klientami. Ten Moduł importuje do czterech sygnałów EMG jednocześnie od producentów czujników EMG Bluetooth firm trzecich.',
        'Ten Moduł rozszerza możliwości CapnoSoftware™ o wielokanałowy trening biofeedbacku EMG, połączony z fizjologią oddechową CapnoGO™ i fizjologią HRV Modułu HRV (jeśli jest obecny). Zapewnia wielowykresowe ekrany informacji zwrotnej EMG, wykresy historii EMG oraz wykresy treningu EMG lewo-prawo. Moduł rozszerza również CapnoDatabase™ o raporty danych EMG w połączeniu z fizjologią oddechową (i HRV, jeśli jest obecne).',
      ],
      requires: 'Czujniki EMG należy kupować bezpośrednio od producenta, np. ANR na www.anrcorp.com.',
    },
    practicums: {
      name: 'Moduł Practicums',
      tagline: 'Praktyki przedstawione w książce CapnoLearning są zautomatyzowane\ndo nauki osobistej i zadań domowych klientów.',
      paragraphs: [
        'Książka CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) opisuje 14 praktyk zarówno do oceny osobistych, jak i klienckich nawyków oddechowych oraz do CapnoLearning®. Moduł Practicums wprowadza zautomatyzowane wersje wszystkich 14 praktyk do CapnoSoftware™ wraz z zautomatyzowanymi instrukcjami krok po kroku i kwestionariuszami po praktyce. Ponieważ dane zarówno z praktyki, jak i kwestionariusza są zbierane podczas powtarzających się sesji, postęp (lub jego brak) jest przedstawiany zarówno w formie cyfrowej, jak i graficznej.',
        'Raporty są dostępne zarówno w samym oprogramowaniu komputerowym, jak i w Modułach Reports i Management CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Moduł Reports',
      tagline: 'Zapewnia raporty PDF dla wszystkich CapnoSystem.\nJeśli obecny, Moduł Management zastępuje Moduł Reports.',
      paragraphs: [
        'Moduł Reports obejmuje wstępnie skonfigurowane raporty, które można dostosować, zapisać jako pliki PDF i wydrukować; dostęp do notatek sesji, notatek audio, zrzutów ekranu i nagrań Zoom; liczne funkcje sterowania wykresami (np. adnotacje, przewijanie, powiększanie), przeglądanie i drukowanie tabel danych liczbowych, łączenie wykresów, przeglądanie wielu rekordów danych w ramach konkretnych sesji oraz odtwarzanie sygnału na żywo; a także robienie notatek raportowych i zrzutów zarejestrowanych danych do umieszczenia w raportach PDF. Ten Moduł jest dostępny zarówno w komputerowym CapnoSoftware™, jak i w aplikacji mobilnej.',
      ],
    },
    trainers: {
      name: 'Moduł Trainers',
      tagline: 'Powiąż specjalistów i ich klientów,\nktórzy stają się częścią Twojego CapnoSystem.',
      paragraphs: [
        'Wielu specjalistów pracuje ze współpracownikami z tej samej organizacji, którzy mogą korzystać z tego samego instrumentu CapnoGO™ lub dodatkowych instrumentów należących do tej samej organizacji.',
        'Ten Moduł zapewnia wielu specjalistom (Trainerom) własne logowanie do tego samego konta ADMIN (właściciela) w celu pracy z własnymi klientami. Umożliwia to śledzenie i przeglądanie pracy współpracujących specjalistów (trenerów) z ich klientami, zgodnie z wymaganiami/życzeniami ADMIN.',
      ],
      requires: 'Moduł Trainers wymaga zarówno Modułu Clients, jak i Modułu Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Dla każdego, kto interesuje się własnym oddychaniem\nświadomością oddechową, samobadaniem i samoregulacją.',
      includes: [
        'CapnoHeadset™ z jednym CapnoSensor™',
        'CapnoSoftware™, Moduł Komputerowy (oprogramowanie Apple i/lub PC)',
        'CapnoDatabase™, Moduł Reports (z kontem Cloud)',
        'Rok darmowej Subskrypcji Oprogramowania i Cloud (60,00 USD później)',
      ],
      subscriptions: ['Roczna Subskrypcja Oprogramowania i Cloud: 60,00 USD (pierwszy rok darmowy)'],
    },
    esports: {
      subtitle: 'Dla profesjonalnych i poważnych graczy\nPoprawa wydajności - fizycznej, poznawczej i emocjonalnej.',
      includes: [
        'CapnoHeadset™ z jednym CapnoSensor™',
        'CapnoSoftware™, Moduł Aplikacji E-sport (oprogramowanie Apple i/lub PC)',
        'CapnoDatabase™, Moduł Reports (Konto Cloud)',
        'Rok darmowej Subskrypcji Oprogramowania i Cloud (60,00 USD później)',
      ],
      subscriptions: ['Roczna Subskrypcja Oprogramowania i Cloud: 60,00 USD (pierwszy rok darmowy)'],
      note: 'UWAGA: klienci E-sport kupujący dodatkowe moduły muszą również kupić odblokowany Moduł Basic.',
    },
    advanced: {
      name: 'CapnoGO™ System Advanced',
      subtitle: 'Dla niezależnych specjalistów świadczących \nusługi nauki oddychania klientom.',
      includes: [
        'CapnoGO Basic z czterema dodatkowymi Modułami:',
        '— Moduł Funkcji Zaawansowanych (darmowy)',
        '— Moduł Komórkowy',
        '— Moduł Clients',
        '— Moduł Practicums',
      ],
      subscriptions: ['Roczna Subskrypcja Oprogramowania i Cloud: 60,00 USD (pierwszy rok darmowy)'],
    },
    professional: {
      name: 'CapnoGO™ System Professional',
      subtitle: 'Dla firm oferujących usługi nauki oddychania, \nzarządzając jednocześnie ludźmi, działaniami i technologią.',
      includes: [
        'CapnoGO Basic z siedmioma dodatkowymi Modułami i usługami:',
        '— Moduł Funkcji Zaawansowanych (darmowy)',
        '— Moduł Komórkowy',
        '— Moduł Clients',
        '— Moduł HRV',
        '— Moduł Practicums',
        '— Moduł Management (Baza Danych)',
        '— Moduł Trainers',
        '— Rozszerzona Gwarancja (dwa lata i uszkodzenia przypadkowe)',
      ],
      subscriptions: [
        'Roczna Subskrypcja Oprogramowania i Cloud: 60,00 USD (pierwszy rok darmowy)',
        'Rok darmowego Wsparcia Technicznego na Żywo — cztery wizyty (195,00 USD później)',
      ],
    },
    group: {
      name: 'CapnoGO™ System Grupowy',
      subtitle: 'Do jednoczesnej obserwacji fizjologii oddechowej\nwielu uczestników podczas interakcji grupowych.',
      includes: [
        'Każdy instrument zawiera:',
        'CapnoHeadset™ z jednym CapnoSensor™',
        'CapnoSoftware™, Moduł Komputerowy + CapnoDatabase™ Moduł Reports',
        'Cztery dodatkowe Moduły, jeden darmowy:',
        '— Moduł Funkcji Zaawansowanych (darmowy)',
        '— Moduł Clients',
        '— Moduł Group',
        '— Moduł Management',
      ],
      subscriptions: [
        'Roczna Subskrypcja Oprogramowania i Cloud: 60,00 USD za instrument (pierwszy rok darmowy)',
        'Od 2 do 6 instrumentów CapnoGO',
        'Od 2 do 6 czujników Bluetooth HRV (z Modułem HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Kompleksowy system do zarządzania usługami oddechowymi wydaje się nam idealny.',
    'Planujemy używać wielu instrumentów w naszej firmie, np. w klubie fitness.',
    'Więcej niż jeden specjalista będzie korzystać z CapnoGO™.',
    'Planujemy zbierać dane w terenie, a nie tylko na miejscu.',
    'Klienci będą potrzebować własnych loginów, aby zobaczyć swoje dane i raporty.',
    'Planujemy wynajmować instrumenty CapnoGO™ klientom.',
    'Personalizacja i automatyzacja raportów danych jest dla nas ważna.',
    'Kluczowe jest dla nas tworzenie raportów danych offline, a nie tylko w Cloud.',
    'Wbudowane formularze wywiadu dla klientów i trenerów byłyby dla nas pomocne.',
    'Będziemy używać CapnoGO™ do celów badawczych.',
    'Praca multimodalna, tj. EMG i HRV, jest podstawą naszych usług.',
    'Praca grupowa z wieloma klientami i instrumentami pasuje do naszego modelu usług.',
  ],
}

export default pl
