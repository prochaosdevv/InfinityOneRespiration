import type { QuickAnswerContent } from '@/components/quick-answers-slides'

// TODO: translate. Only ids present here override the English base — see
// getQuickAnswerSlides() in components/quick-answers-slides.tsx.
const pl: Partial<Record<string, QuickAnswerContent>> = {
  capnolearning: {
    question: 'Czym jest CapnoLearning®?',
    paragraphs: [
      'CapnoLearning® to program edukacyjny z zakresu analizy zachowań oddechowych, który łączy fizjologię oddychania, edukacyjną kapnografię oraz nauki behawioralne, aby uczyć nawyków i zachowań oddechowych optymalizujących oddychanie.',
    ],
  },
  capnogo: {
    question: 'Czym jest CapnoGO™?',
    paragraphs: [
      'CapnoGO™ to rewolucyjna technologia ubieralna - sprzęt i oprogramowanie połączone w jedno - która umożliwia stosowanie CapnoLearning® w wielu różnorodnych sytuacjach życiowych oraz aktywnościach, zarówno umysłowych, jak i fizycznych. Zapewnia wyjątkowo skuteczny zestaw narzędzi do identyfikowania, korygowania, zarządzania i uczenia się nawyków oddechowych, w tym do oduczania się złych nawyków, które osłabiają oddychanie i wywołują natychmiastowe, poważne, subtelne, długotrwałe, a często podstępne skutki dla zdrowia i wydajności.',
      'Składa się z CapnoHeadset™ z elektronicznym CapnoSensor, oprogramowania CapnoSoftware™ (na komputery, telefony komórkowe, tablety) oraz bazy danych CapnoDatabase™ (w chmurze). Robi znacznie więcej niż tylko dostarcza ciekawe i istotne informacje o oddychaniu - oferuje rozwiązania behawioralne w czasie rzeczywistym, które uczą nawyków i zachowań oddechowych optymalizujących oddychanie.',
    ],
  },
  'who-for': {
    question: 'Dla kogo przeznaczony jest CapnoGO™?',
    paragraphs: [
      'CapnoGO™ oferuje zastosowania osobiste, profesjonalne i organizacyjne dla szerokiego grona wykształconych odbiorców poważnie zainteresowanych nauką o oddychaniu, obejmujących zarówno specjalistów, JAK I ich klientów, wspólnie i niezależnie: trenerów sportowych, trenerów korporacyjnych, doradców, ratowników, trenerów fitness, edukatorów zdrowia, pracowników ochrony zdrowia, przedstawicieli pomocy społecznej, specjalistów zdrowia psychicznego, konsultantów ds. wydajności, trenerów personalnych, specjalistów samopomocy (np. jogi, medytacji) oraz nauczycieli.',
    ],
  },
  module: {
    question: 'Czym jest moduł CapnoGO™?',
    paragraphs: [
      'CapnoSoftware™ w połączeniu z bazą danych CapnoDatabase™ obejmuje kompleksowy i konfigurowalny zestaw 12 modułów aplikacji programowych przeznaczonych do użytku na komputerach PC i Apple, tabletach oraz telefonach komórkowych, które łącznie oferują szeroki zakres możliwości w zakresie analizy zachowań oddechowych i edukacji CapnoLearning®.',
    ],
  },
  system: {
    question: 'Czym jest CapnoSystem™?',
    paragraphs: [
      'Konkretne konfiguracje modułów CapnoSoftware™ tworzą CapnoSystems™. Systemy można dostosować indywidualnie lub zakupić jako gotowe, wstępnie skonfigurowane zestawy, np.:',
      'CapnoGO™ Basic: 995,00 USD — dla każdego zainteresowanego własnym oddychaniem, w tym nauką Świadomości, Eksploracji i Regulacji własnego oddechu (AER)',
      'CapnoSystem™ Advanced: 1745,00 USD — dla samodzielnie pracujących specjalistów oraz użytkowników potrzebujących większej funkcjonalności, w tym świadczenia usług nauki oddychania na rzecz innych osób',
      'CapnoSystem™ Professional System: 2495,00 USD — dla organizacji oferujących usługi nauki oddychania, w których niezbędne jest zarządzanie ludźmi, działaniami i technologią',
      'CapnoSystem™ Group (od 2 do 6 urządzeń): 1745 USD za sztukę — do jednoczesnej obserwacji do sześciu klientów podczas sesji szkoleniowych, edukacyjnych i pokazowych',
    ],
  },
  'right-system': {
    question: 'Jaki CapnoSystem™ jest odpowiedni dla mnie?',
    paragraphs: [
      'Jeśli którekolwiek z poniższych cech/funkcji odpowiadają Państwa potrzebom, polecamy CapnoSystem™ Professional.',
      '• Kompleksowy system do zarządzania usługami związanymi z oddychaniem brzmi jak idealne rozwiązanie.',
      '• Planujemy korzystać z wielu urządzeń w naszej działalności, np. w centrum fitness.',
      '• Z CapnoGO™ będzie korzystać więcej niż jeden specjalista.',
      '• Planujemy zbierać dane w terenie, a nie tylko na miejscu.',
      '• Klienci będą potrzebować własnych danych logowania, aby zobaczyć swoje dane i raporty.',
      '• Planujemy wynajmować urządzenia CapnoGO™ klientom.',
      '• Zależy nam na możliwości dostosowywania i automatyzacji raportów danych.',
      '• Kluczowe jest dla nas tworzenie raportów danych offline, a nie tylko w chmurze.',
      '• Wbudowane formularze wywiadu dla klientów i trenerów byłyby dla nas przydatne.',
      '• Będziemy wykorzystywać CapnoGO™ do celów badawczych.',
      '• Praca multimodalna, np. EMG i HRV, stanowi podstawę naszych usług.',
      '• Praca grupowa z udziałem wielu klientów i urządzeń odpowiada naszemu modelowi usług.',
    ],
  },
  sensor: {
    question: 'Czym jest CapnoSensor™?',
    paragraphs: [
      'CapnoSensor to jednorazowy mikroczujnik. Ten CapnoSensor™ łączy się z CapnoHeadset™ za pomocą wąskiego, elastycznego, płaskiego przewodu mocowanego magnetycznie i w razie potrzeby można go wymienić w ciągu kilku sekund. Jeśli urządzenie utraciło kalibrację lub sygnał CO₂ wydaje się być odczytywany nieprawidłowo, wyrzuć czujnik i zastąp go nowym.',
    ],
  },
  warranty: {
    question: 'Na czym polega gwarancja CapnoGO™?',
    paragraphs: [
      'Gwarancja obejmuje CapnoGO Headset™. Gwarancja NIE obejmuje CapnoSensors™, które są traktowane jako materiały eksploatacyjne, a nie część urządzenia.',
      'Standardowa gwarancja na CapnoGO obowiązuje przez okres jednego roku i obejmuje części, robociznę oraz przesyłkę zwrotną, jeśli jest wymagana przez producenta, firmę Better Physiology Ltd. Gwarancja rozpoczyna się w dniu wysyłki urządzenia CapnoGO.',
      'Dostępny jest również program gwarancji rozszerzonej za 145,00 USD.',
    ],
  },
  'customer-help': {
    question: 'Jak mogę uzyskać pomoc jako klient?',
    paragraphs: [
      'Udostępniamy specjalnie dla Państwa stronę obsługi klienta (www.capno.us)!',
      'Zapewniamy dostęp do usług obejmujących wielojęzyczną sztuczną inteligencję i biuletyny informacyjne, po programy szkoleniowe i indywidualne konsultacje.',
    ],
  },
  'learn-capnolearning': {
    question: 'Jak nauczyć się stosować CapnoLearning®?',
    paragraphs: [
      'Jeśli są Państwo użytkownikiem indywidualnym, wszyscy klienci otrzymują wersję PDF książki CapnoLearning: An Introductory Guide.',
      'Jeśli są Państwo specjalistą świadczącym usługi z zakresu oddychania, odwiedźcie stronę www.bp.edu lub kliknijcie tutaj, aby pobrać broszurę. Professional School of Behavioral Health Sciences oferuje program certyfikacji w zakresie CapnoLearning®.',
    ],
  },
}

export default pl
