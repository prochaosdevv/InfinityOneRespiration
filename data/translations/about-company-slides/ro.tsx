import type { AboutCompanyContent } from '@/components/about-company-slides'

// Romanian translations. Only ids present here override the English base —
// see getAboutCompanySlides() in components/about-company-slides.tsx.
const ro: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Misiunea companiei',
    answer:
      'Misiunea noastră este să reunim fiziologia, psihologia și tehnologia pentru a crea instrumente de învățare puternice, capabile să identifice obiceiurile respiratorii bune și rele, să ajute la renunțarea la obiceiurile dăunătoare care compromit competența fizică și mentală și să faciliteze dobândirea unor obiceiuri noi care promovează sănătatea și performanța.',
  },
  founded: {
    question: 'Când am înființat compania noastră?',
    answer:
      'Better Physiology, Ltd. a fost înființată în mai 2000, în Colorado. În prezent este o corporație privată din Wyoming, deținută de 52 de acționari din întreaga lume, toți subscriind la misiunea importantă a companiei.',
  },
  why: {
    question: 'De ce am creat compania noastră?',
    answer:
      'Compania a fost fondată pe baza unor statistici care sugerează că milioane de oameni din întreaga lume suferă de simptomele profunde și greșit înțelese, precum și de deficiențele cauzate de obiceiuri respiratorii disfuncționale învățate. Din păcate, aceste obiceiuri sunt rareori identificate de practicieni, efectele lor sunt adesea atribuite greșit altor cauze, iar soluțiile propuse au un caracter prescriptiv, concentrându-se pe simptome mai degrabă decât pe cauze.',
  },
  product: {
    question: 'Care este produsul nostru?',
    answer:
      'Am creat CapnoTrainer® și cea mai recentă versiune a acestuia, CapnoGO, pentru a identifica, explora și dezvăța obiceiurile respiratorii disfuncționale și pentru a învăța obiceiuri noi care optimizează respirația, pe baza principiilor analizei comportamentale.',
  },
  customers: {
    question: 'Cine sunt clienții noștri?',
    answer:
      'Utilizatorii noștri includ (1) persoane interesate să își cunoască propriile obiceiuri respiratorii și efectele acestora asupra sănătății personale și performanței; (2) practicieni dintr-o gamă largă de profesii din domeniul sănătății, al serviciilor umane și al antrenamentului de performanță; și (3) organizații precum cluburi sportive, clinici, firme de consultanță, corporații mari, organizații de prim ajutor (de exemplu, poliția), centre de fitness, agenții guvernamentale, spitale, instituții militare, cabinete private, școli, universități și centre de yoga.',
  },
  'customer-locations': {
    question: 'Unde se află clienții noștri?',
    answer:
      'Clienții noștri provin din peste 60 de țări, incluzând fiecare continent al planetei (chiar și Antarctica), și reprezintă o gamă largă de profesii din domeniul sănătății, al serviciilor umane și al antrenamentului de performanță.',
  },
  distributors: {
    question: 'Unde se află distribuitorii noștri?',
    answer:
      'Distribuitorii noștri se află în Asia, Australia, Europa, America de Nord și America de Sud, iar unii dintre ei oferă și instruire și expertiză în analiza comportamentului respirator și CapnoLearning®.',
  },
}

export default ro
