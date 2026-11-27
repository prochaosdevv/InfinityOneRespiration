import type { ContentBlocksData } from './types'

// Polish translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/pl.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const pl: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Patent w trakcie rejestracji</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> to urządzenie wellness służące do
        nauczania, uczenia się, prowadzenia i eksplorowania zachowań oddechowych z perspektywy
        fizjologii oddychania i zachowania.
      </p>
      <p>
        CapnoGO łączy fizjologię oddychania, technologię CO₂ i naukę o zachowaniu, aby pomóc
        użytkownikom nauczyć się zachowań i nawyków oddechowych optymalizujących oddychanie i
        wydajność.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> to technologia służąca do
        identyfikowania, modyfikowania, odłączania i uczenia się nawyków oddechowych, które
        bezpośrednio wpływają na regulację dwutlenku węgla (CO₂); czyli{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> to elektroniczny zestaw wellness,
        który wraz z CapnoSensor™, CapnoSoftware™ i CapnoDatabase™ zapewnia informacje zwrotne w
        czasie rzeczywistym, umożliwiające naukę samoregulacji CO₂ i optymalizację oddychania.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> to znacznie więcej niż
        dostarczanie ciekawych i ważnych informacji o Twoim oddychaniu; oferuje behawioralne
        rozwiązania w czasie rzeczywistym, które optymalizują oddychanie.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Zastosowania</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO może pomóc każdemu</strong>, kto
        poważnie interesuje się nauką o oddychaniu z perspektywy fizjologicznej i wydajnościowej,
        zarówno użytkownikom profesjonalnym, jak i prywatnym. CapnoGO™ został zaprojektowany, aby
        pomóc osobom z deficytami i objawami wynikającymi z behawioralnie zaburzonego oddychania
        nauczyć się nawyków oddechowych poprawiających zdrowie i optymalizujących wydajność.
      </p>
      <p>
        <strong className="italic text-gray-900">Profesjonalne zastosowania CapnoGO</strong>,
        gdzie specjaliści konsultują się z klientami, są istotne dla trenerów sportowych,
        trenerów korporacyjnych, doradców, ratowników medycznych, trenerów fitness, edukatorów
        zdrowia, pracowników opieki zdrowotnej, dostawców usług społecznych, specjalistów
        zdrowia psychicznego, konsultantów ds. wydajności, trenerów osobistych, specjalistów
        samopomocy (np. jogi, medytacji) i nauczycieli.
      </p>
      <p>
        <strong className="italic text-gray-900">Osobiste zastosowania CapnoGO</strong>, gdzie
        użytkownicy eksplorują własne oddychanie, są istotne dla każdego, kto jest
        zainteresowany identyfikowaniem i poznawaniem zachowań, nawyków i wzorców oddechowych,
        które wpływają na osobiste zdrowie i wydajność, w tym konkretnych deficytów i objawów
        (np. deficytu uwagi podczas testów).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystems™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong> to systemy nauki
        oddychania. Składają się z CapnoHeadset™, CapnoSensor™, CapnoSoftware™ i CapnoDatabase™,
        które razem zapewniają użytkownikom kompleksowe programy CapnoLearning umożliwiające
        naukę samoregulacji CO₂ w celu optymalizacji oddychania i wydajności.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, wraz z
        elektronicznym <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>,{' '}
        <span className="text-red-600">oferuje</span> innowacyjną, przełomową technologię
        (patent w trakcie rejestracji), którą można nosić w dowolnym miejscu i czasie, aby
        nauczyć się respiratorycznej samoregulacji, w tym obserwacji CO₂, biofeedbacku i
        rejestrowania danych (np. podczas aktywności fizycznej).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> jest modułowe.
        Składa się z 10 konkretnych modułów aplikacji, CapnoModules™, do użytku na komputerach
        PC i Apple, tabletach i telefonach komórkowych. Użytkownicy mogą konfigurować lub
        dostosowywać unikalne CapnoSystems zgodnie ze swoimi wymaganiami lub kupić zalecane
        Systems: <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (użytkownicy
        prywatni), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (gracze),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (praktycy
        indywidualni), Professional (firmy) i{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (prowadzący warsztaty).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>, ze swoimi dwoma modułami
        opartymi na chmurze, składa się z dwóch aplikacji do analizy danych zgodnych z HIPAA
        (moduły Reports i Management) do tworzenia, edytowania i zarządzania raportami dotyczącymi
        oddychania i powiązanej fizjologii.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> wygląda świetnie.
        To urządzenie do nauki wydajności, które tak wygląda i tak działa. Jest lekkie (28 g) i
        wygodne. Zakłada się na uszy i owija wokół tyłu głowy.
      </p>
      <p>
        Łączy się z wygodnie odłączanym{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (mikroczujnikiem
        CO₂ z mikroelektroniką), który wygodnie mocuje się na nosie. Razem przesyłają dane w
        czasie rzeczywistym do natychmiastowego wyświetlania i analizy na komputerach, tabletach
        i telefonach komórkowych, a także zbierają i zapisują dane niezależnie od urządzeń
        zewnętrznych do późniejszego przesłania. Ten CapnoSensor™ łączy się z CapnoHeadset™ za
        pomocą wąskiego, elastycznego, półprzezroczystego płaskiego przewodu za pomocą magnesu i
        można go wymienić, gdy jest to konieczne lub pożądane, w kilka sekund.
      </p>
      <p>
        Nie ma materiałów eksploatacyjnych (np. kaniul), chociaż można wymieniać CapnoSensor™ z
        dowolnego powodu w dowolnym momencie, np. przypisując je konkretnym osobom. Te czujniki
        nie wymagają ręcznej kalibracji zera. Woda i cząstki nigdy nie stanowią problemu.
        Kalibracja CO₂ nie jest konieczna; w razie wątpliwości po prostu wymień CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor to jednorazowy mikroczujnik. Jeśli Twój instrument jest niekalibrowany lub
        sygnał CO₂ nie odczytuje się poprawnie, wyrzuć czujnik i zastąp go innym.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Użytek osobisty</h4>
          <p className="text-sm text-gray-700">
            Możesz używać jednego czujnika w nieskończoność do użytku osobistego. Możesz czyścić
            czujnik 70% alkoholem izopropylowym. Użyj do tego butelki z rozpylaczem. Postępuj
            zgodnie z instrukcjami dołączonymi do CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Użytek profesjonalny</h4>
          <p className="text-sm text-gray-700">
            Przypisz CapnoSensor™ do klienta. Upewnij się, że rozumie, że jest to wyłącznie do
            jego użytku. Uwzględnij koszt w swojej opłacie lub naliczaj go osobno. Przekaż lub
            sprzedaj go swojemu klientowi. Napisz jego imię na torebce dołączonej do
            CapnoSensor™. Możesz go używać w nieskończoność z tym samym klientem. NIE używaj
            tego samego CapnoSensor™ z wieloma klientami.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Możesz kupić paczki po pięć CapnoSensor™ za $295,00.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> działa na komputerach PC i
          Apple. Jego moduł App działa na telefonach komórkowych (Android i iPhone) oraz
          tabletach (w tym iPad).
        </p>
        <p>
          Jak opisano gdzie indziej, CapnoSoftware jest modułowy. Składa się z{' '}
          <strong className="italic text-[rgb(77,0,77)]">Modułów</strong> aplikacji
          programowej, które tworzą systemy nauki oddychania,{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong>, które
          użytkownicy mogą dostosowywać lub kupować w zalecanych konfiguracjach zgodnie ze
          swoimi preferencjami.
        </p>
        <p>
          Obejmuje liczne ekrany natychmiastowej informacji zwrotnej dotyczącej fizjologii
          oddychania w czasie rzeczywistym, w tym surowe PCO₂, wykres kapnogramu, CO₂
          końcowo-wydechowe (PetCO₂), częstość oddechów, wskaźnik kapnii (wskaźnik niedoboru
          CO₂), sapanie, wstrzymywanie oddechu i przerwane oddechy.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Zarządza jednocześnie do sześciu niezależnych urządzeń CapnoHeadsets™ i HRV
          </strong>{' '}
          do pracy grupowej (z modułem Groupwork).{' '}
          <strong className="italic text-gray-900">
            Automatycznie łączy się z noszonymi urządzeniami Bluetooth innych firm dla HRV, EMG
            i SpO₂,
          </strong>{' '}
          a następnie wyświetla, integruje i rejestruje ich sygnały wraz z danymi oddechowymi
          CapnoGO™ na żywo i zapisanymi.
        </p>
        <p>
          <strong className="text-gray-900">POMOC:</strong> Przeczytaj{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), obejrzyj
          liczne samouczki wideo dostępne w oprogramowaniu, przestudiuj szczegółową instrukcję,
          poproś naszą sztuczną inteligencję o odpowiedzi dotyczące działania i funkcji
          oprogramowania, i zapisz się na nasze usługi wsparcia oprogramowania z konsultacją na
          żywo.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> składa się z dwóch (wzajemnie
        wykluczających się) kompleksowych systemów baz danych w chmurze, zgodnych z HIPAA:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Podstawowy <span className="text-[rgb(77,0,77)]">moduł Report</span>, do:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• przeglądania raportów danych;</li>
            <li>• edytowania raportów danych;</li>
            <li>• pobierania raportów; i</li>
            <li>• drukowania raportów danych.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Kompleksowy <span className="text-[rgb(77,0,77)]">moduł Management</span>, do:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• tworzenia, przeglądania, pobierania, kompilowania i drukowania raportów;</li>
            <li>• zarządzania i śledzenia wielu Trainerów i ich Klientów;</li>
            <li>• śledzenia wielu instrumentów i szczegółów działalności wynajmu;</li>
            <li>• raportów danych z pracy grupowej;</li>
            <li>• wypełniania, zapisywania, przesyłania, pobierania i drukowania formularzy sesji;</li>
            <li>• niezależnego logowania CLIENT do dostępu do danych, raportów i formularzy;</li>
            <li>• niezależnego logowania TRAINER do dostępu do danych, raportów i formularzy;</li>
            <li>• offline'owych narzędzi analizy danych i tworzenia raportów; i</li>
            <li>• licznych funkcji edycji raportów danych.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Opcje CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Konfiguracje podstawowe</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              dla każdego, kto interesuje się własnym oddychaniem — samoświadomość, samopoznanie
              i samoregulacja oddechowa
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sportowy</p>
            <p className="text-sm">
              dla profesjonalnych i poważnych graczy — poprawa wydajności: fizycznej,
              poznawczej i emocjonalnej
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Zalecane CapnoSystems</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ System Advanced</p>
            <p className="text-sm">dla samodzielnych praktyków świadczących usługi nauki oddychania swoim klientom</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ System Professional</p>
            <p className="text-sm">
              dla firm oferujących usługi nauki oddychania, zarządzających jednocześnie ludźmi,
              działaniami i technologią
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ System Grupowy (2 do 6 instrumentów)</p>
            <p className="text-sm">
              do jednoczesnej obserwacji fizjologii oddechowej u wielu graczy podczas interakcji
              grupowych
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Uwaga:</strong> Możesz dodawać Moduły do dowolnego z tych systemów w dowolnym
        momencie, np. Moduł Mięśni (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced czy Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional jest przeznaczony dla specjalistów, trainerów i konsultantów,
        którzy świadczą usługi oddechowe jako integralną część swojej działalności, np.
        doradztwo w zakresie wydajności. Jeśli dowolna liczba poniższych cech/funkcji dotyczy
        Ciebie, polecamy CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <div key={item} className="flex items-start">
            <span className="text-black font-bold mr-3">→</span>
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  ),

  instruments: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Wiele instrumentów</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Moduły Aplikacji są komponentami konkretnych instrumentów. Po zakupie są przypisywane
        do konkretnych urządzeń CapnoHeadsets™. Każdy instrument wymaga własnej konfiguracji
        modułów.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Jeśli zdecydujesz się kupić dodatkowe instrumenty</strong>,
        możesz wybrać skonfigurowanie <strong>NIEZALEŻNYCH</strong> kont dla każdego z nich{' '}
        <strong>LUB</strong> włączenie ich do <strong>TEGO SAMEGO</strong> konta. Jeśli
        włączysz je do tego samego konta, dane wszystkich z nich są zarządzane razem przy
        użyciu tych samych danych logowania. Aby skonfigurować wiele systemów w ramach tego
        samego konta, skonfiguruj każdy instrument CapnoGO z co najmniej następującymi trzema
        modułami: <strong className="italic">Funkcje Zaawansowane, Clients i Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Jeśli dodasz moduł HRV do jednego systemu CapnoGO, na przykład, ale nie do pozostałych,
        praca z HRV będzie możliwa tylko przy użyciu tego instrumentu. Połączenie dwóch
        instrumentów CapnoGO™ skonfigurowanych jako Systemy Advanced wymaga na przykład zakupu
        dwóch modułów Management, po jednym dla każdego Systemu Advanced.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Produkty</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995,00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sportowy:</span>{' '}
        <strong className="text-black">$995,00</strong>
      </p>

      <p className="font-bold italic mt-6">Zalecane wstępnie skonfigurowane CapnoSystems™:</p>
      <p>Zakup Systemu obejmuje bezpłatny Moduł Funkcji Zaawansowanych.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> System Advanced:{' '}
          <strong className="text-black">$1745,00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> System Professional:{' '}
          <strong className="text-black">$2495,00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> System Grupowy (2 do 6 instrumentów):{' '}
          <strong className="text-black">$1745 za sztukę</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Pojedyncze Moduły:</span>{' '}
          <strong className="text-black">$250,00 za sztukę</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295,00</strong> za paczkę pięciu
        </p>
      </div>

      <div className="mt-6">
        <p>
          Rozszerzona Gwarancja: <strong className="text-black">$145,00</strong>
        </p>
        <p>Musi być zakupiona razem z CapnoGO™</p>
        <p>Dwa lata, przypadkowe uszkodzenia</p>
        <p>Nie obejmuje jednorazowego CapnoSensor™</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Subskrypcje Roczne</h2>

      <p className="font-bold">
        Subskrypcja Oprogramowania i Chmury: <strong className="text-black">$60,00</strong>
      </p>
      <p className="italic mt-4">Obejmuje następujące usługi:</p>
      <p>Wsparcie AI</p>
      <p>Aktualizacje oprogramowania</p>
      <p>Rewizje oprogramowania</p>
      <p>Konto w chmurze bazy danych</p>

      <p className="font-bold mt-6">
        Wsparcie Techniczne na Żywo: <strong className="text-black">$195,00</strong>
      </p>
      <p className="mt-2">Wsparcie oprogramowania i aplikacji na żywo po umówieniu wizyty</p>
      <p>Obejmuje cztery wizyty</p>
      <p>Ta usługa NIE obejmuje konsultacji oddechowej.</p>
    </div>
  ),

  'system-detail': {
    price: 'Cena',
    includes: 'Zawiera',
  },

  'products-label': 'Produkty',
  'annual-subscriptions-label': 'Subskrypcje Roczne',
}

export default pl
