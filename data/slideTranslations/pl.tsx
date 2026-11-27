import type { SlideData } from '../slides'

// Polish slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const pl: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> wygląda świetnie. To urządzenie do nauki wydajności, które tak wygląda i tak działa. Jest lekkie (28 g) i wygodne. Zakłada się na uszy i owija wokół tyłu głowy.</p>
        <p>Łączy się z wygodnie odłączanym <strong className="text-brand">CapnoSensor™</strong> (mikroczujnikiem CO₂ z mikroelektroniką), który wygodnie mocuje się na nosie. Razem przesyłają dane w czasie rzeczywistym do natychmiastowego wyświetlania i analizy na komputerach, tabletach i telefonach komórkowych, a <em><strong>także zbierają i zapisują dane niezależnie od urządzeń zewnętrznych do późniejszego przesłania.</strong></em> Ten CapnoSensor™ łączy się z CapnoHeadset™ za pomocą wąskiego, elastycznego, półprzezroczystego płaskiego przewodu za pomocą magnesu i można go wymienić, gdy jest to konieczne lub pożądane, w kilka sekund.</p>
        <p>Nie ma materiałów eksploatacyjnych (np. kaniul), chociaż można wymieniać CapnoSensor™ z dowolnego powodu w dowolnym momencie, np. przypisując je konkretnym osobom. Te czujniki nie wymagają ręcznej kalibracji zera. Woda i cząstki nigdy nie stanowią problemu. Kalibracja CO₂ nie jest konieczna; w razie wątpliwości po prostu wymień CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ działa na komputerach PC i Apple. Jego moduł App działa na telefonach komórkowych (Android i iPhone) oraz tabletach (w tym iPad).</p>
        <p>Jak opisano gdzie indziej, CapnoSoftware jest modułowy. Składa się z <strong className="text-brand">MODUŁÓW</strong> aplikacji programowej, które tworzą systemy nauki oddychania, <strong className="text-brand">CapnoSystems</strong>, które użytkownicy mogą dostosowywać lub kupować w zalecanych konfiguracjach zgodnie ze swoimi preferencjami.</p>
        <p>Obejmuje liczne ekrany natychmiastowej informacji zwrotnej dotyczącej fizjologii oddychania w czasie rzeczywistym, w tym surowe PCO₂, wykres kapnogramu, CO₂ końcowo-wydechowe (PetCO₂), częstość oddechów, wskaźnik kapnii (wskaźnik niedoboru CO₂), sapanie, wstrzymywanie oddechu i przerwane oddechy.</p>
        <p><em><strong>Zarządza jednocześnie do sześciu niezależnych urządzeń CapnoHeadset™ i HRV</strong></em> do pracy grupowej (z modułem Groupwork).</p>
        <p><em><strong>Automatycznie łączy się z noszonymi urządzeniami Bluetooth innych firm dla HRV, EMG i SpO₂</strong></em>, a następnie wyświetla, integruje i rejestruje ich sygnały wraz z danymi oddechowymi CapnoGO™ na żywo i zapisanymi.</p>
        <p><strong>POMOC:</strong> Przeczytaj <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), obejrzyj liczne samouczki wideo dostępne w oprogramowaniu, przestudiuj szczegółową instrukcję, poproś naszą sztuczną inteligencję o odpowiedzi dotyczące działania i funkcji oprogramowania, i zapisz się na nasze usługi wsparcia oprogramowania z konsultacją na żywo.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™ składa się z dwóch (wzajemnie wykluczających się) kompleksowych systemów baz danych w chmurze, zgodnych z HIPAA:</p>
        <p><strong>(1) podstawowy moduł Report, do:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>przeglądania raportów danych</li>
          <li>edytowania raportów danych</li>
          <li>pobierania raportów</li>
          <li>drukowania raportów danych</li>
        </ul>
        <p><strong>(2) kompleksowy moduł Management, do:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>tworzenia, przeglądania, pobierania, kompilowania i drukowania raportów</li>
          <li>zarządzania i śledzenia wielu Trainerów i ich Klientów</li>
          <li>śledzenia wielu instrumentów i szczegółów działalności wynajmu</li>
          <li>raportów danych z pracy grupowej</li>
          <li>wypełniania, zapisywania, przesyłania, pobierania i drukowania formularzy sesji</li>
          <li>niezależnego logowania CLIENT do dostępu do danych, raportów i formularzy</li>
          <li>niezależnego logowania TRAINER do dostępu do danych, raportów i formularzy</li>
          <li>offline'owych narzędzi analizy danych i tworzenia raportów</li>
          <li>licznych funkcji edycji raportów danych</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Moduł Podstawowy',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Zawiera oprogramowanie dla PC i Apple i jest dołączony do wszystkich CapnoSystems.</p>
        <p>Moduł Podstawowy obejmuje protokoły testów oddechowych, wyzwania zadaniowe, wyświetlanie sygnału i historii na żywo, narzędzia zarządzania wyświetlaniem, narzędzia zarządzania ekranem, narzędzia zarządzania sygnałem, trening z szablonami oddychania, ekrany treningu biofeedback, przechwytywanie obrazów ekranu i wykresów (migawki), robienie notatek tekstowych podczas sesji na żywo, robienie notatek głosowych podczas sesji na żywo, zapisywanie notatek i migawek w folderze pulpitu (niezależnie od rejestracji danych), informację zwrotną słuchową, informację zwrotną werbalną, monitorowanie w tle (np. podczas pracy na komputerze), zarządzanie progami sygnału, adnotacje wykresów na żywo, integrację czujników Bluetooth SpO₂ innych firm, tworzenie wielu rekordów danych w ramach zarejestrowanych sesji oraz liczne funkcje ekranu i wyświetlania, takie jak zamrożenie sygnału, oś X w czasie bezwzględnym vs. czasie zegarowym, dostosowanie rozmiaru czcionki oraz przełączanie między PetCO₂ a szacowanym PaCO₂.</p>
      </div>
    ),
  },
  13: {
    title: 'Moduł Funkcji Zaawansowanych',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Zawiera wiele przydatnych funkcji, w tym tethering z innymi użytkownikami.</p>
        <p>Oprócz standardowych funkcji Modułu Podstawowego, Moduł Funkcji Zaawansowanych oferuje liczne dodatkowe funkcje oprogramowania, w tym dodawanie towarzyszących wykresów historii do ekranów sygnału na żywo (np. oddechy na minutę i wskaźnik kapnii), nakładanie wielu sygnałów na tym samym wykresie (np. PCO₂ z HRV), szacowane biofeedback tętniczego PetCO₂ (PaCO₂), alternatywne opcje wizualnego biofeedbacku (zmiany koloru sygnału i tła), tworzenie/zapisywanie zautomatyzowanych sekwencji zadań (np. linia bazowa, stresor, powrót do zdrowia), wiele cyfrowych wyświetlaczy średnich lub median nad wykresami na żywo (Pasek Nazwy), cyfrową prezentację powiązanych wartości sygnału nad wykresami na żywo, np. oddechy na minutę (Pasek Korelacji), opcję "wyczyść ekran", alternatywne jednostki miary sygnału (mmHg, kPa, %), pozycjonowanie osi Y (po lewej lub prawej stronie wykresu), prezentację linii siatki na wykresach (TAK/NIE), opcje wyświetlania sygnału (np. linie, słupki), przypisywanie koloru sygnału, kontrolę ukrywania sygnału (WŁ., WYŁ.), opcje wyświetlania progów (np. kolory i tło), zapisywanie alternatywnych domyślnych opcji ekranu początkowego <strong>oraz tethering z innymi właścicielami CapnoGO™</strong>, czyli zapisywanie danych pochodzących z instrumentów klientów na kontach w chmurze specjalisty.</p>
        <p className="italic font-semibold">Tethering oznacza połączenie Twojego CapnoGO™ z CapnoGO™ innej osoby. Wymaga modułu Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'Moduł Telefonu Komórkowego',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Ćwicz CapnoLearning w terenie.</p>
        <p>Wielu użytkowników woli pracować na tabletach i telefonach komórkowych niż na komputerach. Praca na komputerze może być również niewygodna lub wręcz niemożliwa. Aplikację mobilną można używać zarówno z Androidem, jak i iPhone'em, pobierając ją z Apple App Store lub Play Store. Dane są przechowywane w module Report lub module Management.</p>
        <p>Monitorowanie w czasie rzeczywistym, biofeedback i rejestracja danych Modułu Telefonu Komórkowego obejmują surowe PCO₂ (kapnogram), PetCO₂, wskaźnik kapnii, oddechy na minutę oraz fizjologię SpO₂ i HRV innych firm <b>(tylko z modułem HRV)</b>.
        </p>
        <p>
           Funkcje aplikacji obejmują trening z szablonami oddychania, protokoły testowe (np. częstość oddechów), opcje wyzwań zadaniowych, robienie notatek tekstowych i głosowych, przechwytywanie ekranu (migawki), kontrolę sygnału i progu (np. funkcję zamrożenia), ustawienia informacji zwrotnej werbalnej, odczyty cyfrowe (np. SpO₂), wybór Klienta i Trainera (tylko z modułami Clients i Trainers) oraz funkcję przesyłania danych z CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Moduł Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Zbieraj dane klientów, notatki tekstowe, notatki głosowe i migawki. Twórz raporty.</p>
        <p>Specjaliści świadczący usługi oceny i nauki oddychania będą chcieli gromadzić dane sesji i generować raporty sesji dla konkretnych klientów, lub w przypadku innych użytkowników — rodziny, przyjaciół i współpracowników. Ten moduł zapewnia tę możliwość. Bez niego można rejestrować dane i zapisywać informacje tylko pod jedną nazwą (Self).</p>
        <p>Możesz tworzyć i edytować Profile Klienta oraz zapisywać surowe dane, notatki sesji, migawki ekranu i notatki głosowe w module Report CapnoDatabase™. Możesz wybrać istniejącego Klienta lub utworzyć nowego przed lub po wejściu na ekrany na żywo. Możesz również zapewnić swojemu Klientowi unikalne logowanie do bazy danych, aby mógł przeglądać swoje własne dane i raporty.</p>
      </div>
    ),
  },
  16: {
    title: 'Moduł E-sportowy',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Monitoruj oddychanie (CO₂) w momentach porażki i sukcesu podczas gry. Rejestruj czas reakcji, czas uwagi i precyzję.</p>
        <p>Moduł integruje CapnoLearning® z profesjonalnym gamingiem e-sportowym, w tym <em>League of Legends</em>, <em>Counter-Strike 2</em> i <em>Dota 2</em>. Moduł śledzi CO₂ w czasie rzeczywistym podczas gry i identyfikuje nawyki oddechowe wywołane konkretnymi zdarzeniami (np. utratą punktów), które poważnie zaburzają oddychanie — czyli hiperwentylację prowadzącą do hipokapni.</p>
        <p>Konkretnie, mierzy wpływ hipokapni na czas reakcji, czas uwagi i precyzję w kluczowych momentach gry. Następnie zapewnia graczom narzędzia i zautomatyzowane praktyki do nauki odłączania dysfunkcyjnych nawyków, wyłączania wyzwalaczy nawyków oraz ustanawiania nowych nawyków, które optymalizują oddychanie i poprawiają wydajność.</p>
        <p>Oprócz wymienionych powyżej pomiarów wydajności, może również poprawić pamięć krótkotrwałą i podejmowanie decyzji strategicznych, a także zmniejszyć lęk przed wydajnością i inne obciążające emocje, np. gniew wywołany hipokapnią.</p>
        <p className="font-semibold italic text-gray-600">UWAGA: System CapnoGO™ E-sportowy zawiera również zablokowaną wersję Modułu Podstawowego; korzystanie z dodatkowych modułów wymaga zakupu odblokowanej wersji Modułu Podstawowego ($250,00).</p>
      </div>
    ),
  },
  17: {
    title: 'Moduł Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Pracuj jednocześnie z maksymalnie sześcioma instrumentami CapnoGO, w tym HRV, w środowiskach warsztatowych.</p>
        <p>Wielu specjalistów pracuje z klientami w warunkach grupowych. W niektórych grupach członkowie dzielą się swoją osobistą fizjologią oddechową ze sobą nawzajem i uczą się od siebie pod kierunkiem specjalisty, np. kobiety w ciąży. W innych grupach specjaliści monitorują fizjologię swoich członków, gdy stają przed tym samym wyzwaniem lub wykonują tę samą czynność, np. ratownicy medyczni i sportowcy. Ten moduł umożliwia obserwację na żywo zachowań oddechowych i HRV do sześciu osób jednocześnie. Unikalne raporty pracy grupowej, zarówno cyfrowe, jak i graficzne, są wówczas dostępne w CapnoDatabase™ (moduł Management).</p>
        <p className="italic font-semibold">Ten moduł wymaga modułów Clients i Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Moduł HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Połącz swój CapnoSoftware i Moduł Telefonu Komórkowego z zewnętrznymi urządzeniami HRV. Zintegruj HRV na żywo z fizjologią oddechową na żywo i raportami danych.</p>
        <p>Ludzie na całym świecie trenują HRV, którego trening oddechowy jest ważną częścią, w celu zarządzania stresem i emocjami. Moduł HRV importuje dane EKG lub PPG od zewnętrznych producentów czujników Bluetooth, np. pasa Polar (dostępnego na Amazon), i rozszerza możliwości CapnoSoftware™ o kompleksowy trening biofeedback HRV w połączeniu z CapnoLearning®.</p>
        <p>Integruje osobiste i zawodowe zastosowania treningu HRV z monitorowaniem PCO₂ na komputerach, tabletach i telefonach komórkowych. Wykresy obejmują tętno uderzenie po uderzeniu w czasie rzeczywistym, amplitudę arytmii zatokowej oddechowej (RSA), historie sygnałów (transmisja na żywo średnich lub median), czasy interwałów R-R (tachogram), wykresy FFT (analiza widmowa), poszczególne pasma częstotliwości (VLF, LF i HF) oraz wskaźniki aktywacji, tonu przywspółczulnego i rezerwy przywspółczulnej.</p>
        <p>Ekrany obejmują wiele wykresów tych samych sygnałów wraz z fizjologią oddechową, np. surowe PCO₂ i PetCO₂. Aplikacja Modułu Telefonu Komórkowego oferuje uproszczoną wersję powyższego.</p>
        <p className="italic font-semibold">Ten moduł wymaga zewnętrznych urządzeń Bluetooth HRV, np. pasa Polar (H9 i H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Moduł Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Oferuje kompleksowe funkcje zarządzania praktyką w zakresie świadczenia usług oddechowych.</p>
        <p>Moduł Management zastępuje moduł Reports i, w połączeniu z modułami Client, Trainer i Groupwork, zapewnia kompleksowe zarządzanie ludźmi, działaniami i danymi, w tym klientami, sesjami, wieloma trainerami, wieloma instrumentami, pracą grupową, śledzeniem w terenie, wynajmem instrumentów, tetheringiem do niezależnych instrumentów, formularzami i ich wypełnianiem, zautomatyzowanym kompilowaniem raportów i przydzielaniem zadań domowych.</p>
        <p>Koledzy trainerzy mają własne loginy i mogą śledzić własnych klientów, którzy również mogą się zalogować, aby zobaczyć własne dane sesji, raporty specjalisty i wypełnione formularze. ADMIN (właściciel) może śledzić wszystkich trainerów, instrumenty, klientów i sesje. Ten moduł jest dostępny zarówno z poziomu CapnoSoftware™ na komputerze, jak i z Aplikacji na Telefon Komórkowy.</p>
        <p>Do wyboru jest wiele wstępnie skonfigurowanych raportów sesji, zarówno indywidualnych, jak i grupowych, które można ponownie skonfigurować i zapisać. Specjaliści mogą wybrać konkretne rekordy i automatycznie skompilować je w jeden kompleksowy raport, np. notatki sesji i raportu, migawki sesji i raportu, wypełnione formularze, dane liczbowe, wykresy i adnotacje.</p>
        <p>Narzędzia do tworzenia raportów CapnoDatabase™ w chmurze <strong>mogą TAKŻE być używane do tworzenia tych samych raportów z danymi znajdującymi się offline na komputerze</strong>, a nie na koncie w chmurze.</p>
      </div>
    ),
  },
  20: {
    title: 'Moduł Mięśni (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Zintegruj CapnoSoftware z zewnętrznymi czujnikami Bluetooth EMG. Obserwuj aktywność mięśniową na żywo podczas CapnoLearning.</p>
        <p>Większość specjalistów biofeedbacku włącza trening biofeedbacku mięśniowego (EMG, elektromiograficzny) podczas biofeedbacku oddechowego ze swoimi klientami. Ten moduł importuje jednocześnie do czterech sygnałów EMG od zewnętrznych producentów czujników Bluetooth EMG.</p>
        <p>Ten moduł rozszerza możliwości CapnoSoftware™ o wielokanałowy trening biofeedback EMG, połączony z fizjologią oddechową CapnoGO™ i fizjologią HRV modułu HRV (jeśli jest obecny). Zapewnia wielografowe ekrany informacji zwrotnej EMG, wykresy historii EMG oraz wykresy treningu EMG lewy-prawy. Moduł rozszerza również CapnoDatabase™ o raporty danych EMG w połączeniu z fizjologią oddechową (i HRV, jeśli jest obecne).</p>
        <p className="italic font-semibold">Czujniki EMG należy kupować bezpośrednio od producenta, np. ANR na stronie <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Moduł Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Praktyki przedstawione w książce CapnoLearning są zautomatyzowane do nauki osobistej i zadań domowych dla klientów.</p>
        <p>Książka <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) opisuje 14 praktyk (practicums) zarówno do samodzielnej, jak i klienckiej oceny nawyków oddechowych oraz dla CapnoLearning®. Moduł Practicums wprowadza zautomatyzowane wersje wszystkich 14 praktyk do CapnoSoftware™, wraz z zautomatyzowanymi instrukcjami krok po kroku i kwestionariuszami po praktyce. W miarę gromadzenia danych zarówno z praktyki, jak i kwestionariusza w powtarzanych sesjach, postęp (lub jego brak) jest prezentowany zarówno w formacie cyfrowym, jak i graficznym.</p>
        <p>Raporty są dostępne zarówno w samym oprogramowaniu komputerowym, jak i w modułach Report i Management CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Moduł Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Dostarcza raporty PDF dla wszystkich CapnoSystems. Jeśli jest obecny, moduł Management zastępuje moduł Reports.</p>
        <p>Moduł Reports obejmuje wstępnie skonfigurowane raporty, które można dostosować, zapisać jako pliki PDF i wydrukować; dostęp do notatek sesji, notatek głosowych, migawek i nagrań Zoom; liczne kontrolki wykresów (np. adnotacje, przewijanie, powiększanie), przeglądanie i drukowanie tabel danych liczbowych, łączenie wykresów, przeglądanie wielu rekordów danych w ramach konkretnych sesji oraz odtwarzanie sygnału na żywo; a także robienie notatek raportowych i migawek zarejestrowanych danych do umieszczenia w raportach PDF. Ten moduł jest dostępny zarówno z poziomu CapnoSoftware™ na komputerze, jak i z aplikacji mobilnej.</p>
      </div>
    ),
  },
  23: {
    title: 'Moduł Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Łączy specjalistów i ich klientów, którzy stają się częścią Twojego CapnoSystem.</p>
        <p>Wielu specjalistów współpracuje z kolegami z tej samej organizacji, którzy mogą korzystać z tego samego instrumentu CapnoGO™ lub dodatkowych instrumentów należących do tej samej organizacji.</p>
        <p>Ten moduł zapewnia wielu specjalistom (Trainerom) własne logowanie do tego samego konta ADMIN (właściciela), aby pracować z własnymi klientami. Umożliwia to śledzenie i przeglądanie pracy kolegów specjalistów (trainerów) z ich klientami, zgodnie z wymaganiami/życzeniami ADMIN.</p>
        <p className="italic font-semibold">Moduł Trainers wymaga zarówno modułu Clients, jak i modułu Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">dla każdego, kto interesuje się własnym oddychaniem<br />samoświadomość, samopoznanie i samoregulacja oddechowa</p>
        <div>
          <p className="font-bold underline mb-2">ZAWIERA:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ z jednym CapnoSensor™</li>
            <li>CapnoSoftware™, Moduł Computer (oprogramowanie Apple i/lub PC)</li>
            <li>CapnoDatabase™, moduł Report (z kontem w chmurze)</li>
            <li>Rok darmowej Subskrypcji Oprogramowania i Chmury</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: $995,00</p> */}
          <p className="text-gray-500 text-xs">Roczna Subskrypcja Oprogramowania i Chmury: $60,00 (pierwszy rok gratis)</p>
          <p className="text-gray-500 text-xs">(rewizje, aktualizacje, konto w chmurze)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sportowy',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">dla profesjonalnych i poważnych graczy<br />Poprawa wydajności - fizycznej, poznawczej i emocjonalnej</p>
        <div>
          <p className="font-bold underline mb-2">ZAWIERA:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ z jednym CapnoSensor™</li>
            <li>CapnoSoftware™, Moduł Aplikacji E-sportowej (oprogramowanie Apple i/lub PC)</li>
            <li>CapnoDatabase™, moduł Report (konto w chmurze)</li>
            <li>Rok darmowej Subskrypcji Oprogramowania i Chmury</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">UWAGA: klienci E-sportowi kupujący dodatkowe moduły muszą również kupić odblokowany Moduł Podstawowy.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: $995,00</p> */}
          <p className="text-gray-500 text-xs">Roczna Subskrypcja Oprogramowania i Chmury: $60,00 (pierwszy rok gratis)</p>
          <p className="text-gray-500 text-xs">(rewizje, aktualizacje, konto w chmurze)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ System Advanced',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">dla samodzielnych praktyków świadczących<br />usługi nauki oddychania swoim klientom</p>
        <div>
          <p className="font-bold underline mb-2">ZAWIERA:</p>
          <p>CapnoGO Basic z</p>
          <p className="font-bold italic mt-1">Czterema dodatkowymi modułami</p>
          <ul className="space-y-1 mt-1">
            <li>Moduł Funkcji Zaawansowanych (gratis)</li>
            <li>Moduł Telefonu Komórkowego</li>
            <li>Moduł Clients</li>
            <li>Moduł Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: $1745,00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ System Professional',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">dla firm oferujących usługi nauki oddychania,<br />zarządzających jednocześnie ludźmi, działaniami i technologią</p>
        <div>
          <p className="font-bold underline mb-2">ZAWIERA:</p>
          <p>CapnoGO Basic z</p>
          <p className="font-bold italic mt-1">SIEDMIOMA dodatkowymi modułami z dodatkowymi usługami</p>
          <ul className="space-y-1 mt-1">
            <li>Moduł Funkcji Zaawansowanych (gratis)</li>
            <li>Moduł Telefonu Komórkowego</li>
            <li>Moduł Clients</li>
            <li>Moduł HRV</li>
            <li>Moduł Practicums</li>
            <li>Moduł Management (Baza Danych)</li>
            <li>Moduł Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Rozszerzona Gwarancja (dwa lata i przypadkowe uszkodzenia)</li>
            <li>Rok darmowego Wsparcia Technicznego na Żywo - cztery wizyty (potem $195,00)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: $2495,00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Który CapnoSystem™ — Advanced czy Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional jest przeznaczony dla specjalistów, trainerów i konsultantów, którzy świadczą usługi oddechowe jako integralną część swojej działalności, np. doradztwo w zakresie wydajności. Jeśli <strong>dowolna liczba</strong> poniższych cech/funkcji dotyczy Ciebie, polecamy CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'Kompleksowy system do zarządzania usługami oddechowymi wydaje się nam idealny.',
            'Planujemy używać wielu instrumentów w naszej działalności, np. w centrum fitness.',
            'Więcej niż jeden specjalista będzie korzystać z CapnoGO™.',
            'Planujemy zbierać dane w terenie, nie tylko na miejscu.',
            'Klienci będą potrzebować własnych loginów, aby zobaczyć swoje dane i raporty.',
            'Planujemy wynajmować instrumenty CapnoGO™ klientom.',
            'Dostosowywanie i automatyzacja raportów danych jest dla nas ważne.',
            'Konieczne jest, abyśmy mogli tworzyć raporty danych offline, nie tylko w chmurze.',
            'Wbudowane formularze wywiadu dla klientów i trainerów byłyby dla nas przydatne.',
            'Będziemy używać CapnoGO™ do celów badawczych.',
            'Praca multimodalna, tj. EMG i HRV, jest podstawą naszych usług.',
            'Praca grupowa z wieloma klientami i instrumentami pasuje do naszego modelu usług.',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 w-2 h-2 rounded-full bg-brand flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  30: {
    title: 'CapnoGO™ System Grupowy',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">do jednoczesnej obserwacji fizjologii oddechowej<br />u wielu graczy podczas interakcji grupowych</p>
        <div>
          <p className="font-bold underline mb-2">ZAWIERA:</p>
          <p>CapnoGO Basic z</p>
          <p className="font-bold italic mt-1">Czterema dodatkowymi modułami</p>
          <ul className="space-y-1 mt-1">
            <li>Moduł Funkcji Zaawansowanych (gratis)</li>
            <li>Moduł Clients</li>
            <li>Moduł Group</li>
            <li>Moduł Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cena: $1745,00, za każdy CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">za każdy CapnoGO™</p>
          <p className="text-gray-500 text-xs">Od 2 do 6 instrumentów CapnoGO</p>
          <p className="text-gray-500 text-xs">Od 2 do 6 czujników Bluetooth HRV (z modułem HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor to jednorazowy mikroczujnik. Jeśli Twój instrument jest niekalibrowany lub sygnał CO₂ nie odczytuje się poprawnie, wyrzuć czujnik i zastąp go innym.</p>
        <p><strong>Użytek osobisty:</strong> Możesz używać jednego czujnika w nieskończoność do użytku osobistego. Możesz czyścić czujnik 70% alkoholem izopropylowym. Użyj do tego butelki z rozpylaczem. Postępuj zgodnie z instrukcjami dołączonymi do CapnoSensor™.</p>
        <p><strong>Użytek profesjonalny:</strong> Przypisz CapnoSensor™ do klienta. Upewnij się, że rozumie, że jest to wyłącznie do jego użytku. Uwzględnij koszt w swojej opłacie lub naliczaj go osobno. Przekaż lub sprzedaj go swojemu klientowi. Napisz jego imię na torebce dołączonej do CapnoSensor™. Możesz go używać w nieskończoność z tym samym klientem. NIE używaj tego samego CapnoSensor™ z wieloma klientami.</p>
        {/* <p className="font-semibold text-brand">Możesz kupić paczki po pięć CapnoSensor™ za $295,00.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Wiele Instrumentów',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Moduły Aplikacji są komponentami konkretnych instrumentów. Po zakupie są przypisywane do konkretnych urządzeń CapnoHeadset™. Każdy instrument wymaga własnej konfiguracji modułów.</p>
        <p><em><strong>Jeśli zdecydujesz się kupić dodatkowe instrumenty</strong></em>, możesz wybrać skonfigurowanie <strong>NIEZALEŻNYCH</strong> kont dla każdego z nich <strong>LUB</strong> włączenie ich do <strong>TEGO SAMEGO</strong> konta. Jeśli włączysz je do tego samego konta, dane wszystkich z nich są zarządzane razem przy użyciu tych samych danych logowania. Aby skonfigurować wiele systemów w ramach tego samego konta, skonfiguruj każdy instrument CapnoGO z co najmniej następującymi trzema modułami: Funkcje Zaawansowane, Clients i Management.</p>
        <p>Jeśli dodasz moduł HRV do jednego systemu CapnoGO, na przykład, ale nie do pozostałych, praca z HRV będzie możliwa tylko przy użyciu tego instrumentu. Połączenie dwóch instrumentów CapnoGO™ skonfigurowanych jako Systemy Advanced wymaga na przykład zakupu dwóch modułów Management, po jednym dla każdego Systemu Advanced.</p>
      </div>
    ),
  },
  33: {
    title: 'Subskrypcje Roczne',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Subskrypcja Oprogramowania i Chmury: $60,00</p>
          <p className="italic mb-2">Obejmuje następujące usługi:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Wsparcie AI</li>
            <li>Aktualizacje oprogramowania</li>
            <li>Rewizje oprogramowania</li>
            <li>Konto w chmurze bazy danych</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Wsparcie Techniczne na Żywo: $195,00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Wsparcie oprogramowania i aplikacji na żywo po umówieniu wizyty</li>
            <li>Obejmuje cztery wizyty</li>
            <li className="text-red-600 font-medium">Ta usługa NIE obejmuje konsultacji oddechowej.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Rozszerzona Gwarancja',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">ULEPSZENIA</p>
          <ul className="space-y-1">
            <li>Ulepszenie z Basic do Advanced: $750,00</li>
            <li>Ulepszenie z Basic do Professional: $1500</li>
            <li>Ulepszenie z Advanced do Professional: $750,00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Paczka pięciu: $295,00 ($59,00 za sztukę)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">ROZSZERZONA GWARANCJA</p> */}
          <ul className="space-y-1">
            <li>Musi być zakupiona razem z CapnoGO™</li>
            <li>Dwa lata, $145,00</li>
            <li>Przypadkowe uszkodzenia</li>
            <li>Nie obejmuje jednorazowego CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default pl
