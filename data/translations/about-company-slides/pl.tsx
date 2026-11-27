import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const pl: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Misja firmy',
    answer:
      'Naszą misją jest połączenie fizjologii, psychologii i technologii w celu stworzenia skutecznych narzędzi edukacyjnych, które pomagają rozpoznawać dobre i złe nawyki oddechowe, oduczać się nawyków szkodliwych dla sprawności fizycznej i psychicznej oraz kształtować nowe nawyki wspierające zdrowie i wydajność.',
  },
  founded: {
    question: 'Kiedy powstała nasza firma?',
    answer:
      'Better Physiology, Ltd. zostało zarejestrowane w maju 2000 roku w stanie Colorado. Obecnie jest to prywatna spółka z siedzibą w stanie Wyoming, należąca do 52 akcjonariuszy z całego świata, którzy podzielają ważną misję firmy.',
  },
  why: {
    question: 'Dlaczego założyliśmy naszą firmę?',
    answer:
      'Firma została założona w oparciu o dane statystyczne wskazujące, że miliony ludzi na całym świecie cierpią z powodu poważnych i często niezrozumianych objawów oraz deficytów wynikających z wyuczonych, dysfunkcyjnych nawyków oddechowych. Niestety nawyki te rzadko są rozpoznawane przez specjalistów, ich skutki błędnie przypisuje się innym przyczynom, a proponowane rozwiązania mają charakter objawowy, skupiając się na symptomach, a nie na ich przyczynach.',
  },
  product: {
    question: 'Czym jest nasz produkt?',
    answer:
      'Stworzyliśmy CapnoTrainer® oraz jego najnowszą wersję, CapnoGO, aby umożliwić rozpoznawanie, badanie i oduczanie się dysfunkcyjnych nawyków oddechowych oraz nabywanie nowych, które optymalizują oddychanie w oparciu o zasady analizy behawioralnej.',
  },
  customers: {
    question: 'Kim są nasi klienci?',
    answer:
      'Naszymi użytkownikami są (1) osoby zainteresowane własnymi nawykami oddechowymi i ich wpływem na zdrowie oraz wydajność; (2) specjaliści z wielu dziedzin ochrony zdrowia, pomocy społecznej i szkolenia wydajności; oraz (3) organizacje takie jak kluby sportowe, kliniki, firmy doradcze, duże korporacje, służby ratunkowe (np. policja), centra fitness, instytucje rządowe, szpitale, instytucje wojskowe, prywatne gabinety, szkoły, uniwersytety i centra jogi.',
  },
  'customer-locations': {
    question: 'Gdzie znajdują się nasi klienci?',
    answer:
      'Nasi klienci pochodzą z ponad 60 krajów, obejmujących każdy kontynent na świecie (nawet Antarktydę), i reprezentują szeroki zakres zawodów związanych z ochroną zdrowia, pomocą społeczną i szkoleniem wydajności.',
  },
  distributors: {
    question: 'Gdzie znajdują się nasi dystrybutorzy?',
    answer:
      'Nasi dystrybutorzy działają w Azji, Australii, Europie, Ameryce Północnej i Ameryce Południowej, a niektórzy z nich oferują również szkolenia oraz wiedzę specjalistyczną z zakresu analizy zachowań oddechowych i CapnoLearning®.',
  },
}

export default pl
