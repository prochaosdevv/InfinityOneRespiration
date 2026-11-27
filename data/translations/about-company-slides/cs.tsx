import type { AboutCompanyContent } from '@/components/about-company-slides'

// Czech translations. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const cs: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Poslání společnosti',
    answer:
      'Naším posláním je propojit fyziologii, psychologii a technologii a vytvořit tak účinné vzdělávací nástroje pro rozpoznávání dobrých a špatných dechových návyků, pro odnaučení se škodlivým návykům, které narušují fyzickou a duševní výkonnost, a pro osvojení si nových návyků, které podporují zdraví a výkon.',
  },
  founded: {
    question: 'Kdy byla naše společnost založena?',
    answer:
      'Společnost Better Physiology, Ltd. byla založena v květnu 2000 v Coloradu. V současné době se jedná o soukromou korporaci se sídlem ve Wyomingu, kterou vlastní 52 akcionářů z celého světa, přičemž všichni se hlásí k důležitému poslání společnosti.',
  },
  why: {
    question: 'Proč jsme založili naši společnost?',
    answer:
      'Společnost byla založena na základě statistik naznačujících, že miliony lidí na celém světě trpí hlubokými a nepochopenými příznaky a nedostatky, které jsou důsledkem naučených dysfunkčních dechových návyků. Tyto návyky bohužel odborníci jen zřídka rozpoznají, jejich účinky bývají mylně přisuzovány jiným příčinám a nabízená řešení mají povahu předpisů zaměřených na příznaky, nikoli na příčiny.',
  },
  product: {
    question: 'Jaký je náš produkt?',
    answer:
      'Vytvořili jsme CapnoTrainer® a jeho nejnovější verzi CapnoGO, abychom pomohli rozpoznávat, zkoumat a odnaučovat se dysfunkčním dechovým návykům a osvojovat si nové návyky, které optimalizují dýchání na základě principů behaviorální analýzy.',
  },
  customers: {
    question: 'Kdo jsou naši zákazníci?',
    answer:
      'Mezi naše uživatele patří (1) lidé, kteří se chtějí dozvědět více o svých vlastních dechových návycích a jejich vlivu na osobní zdraví a výkonnost; (2) odborníci z široké škály oborů zdravotnictví, sociálních služeb a výkonnostního tréninku; a (3) organizace jako sportovní kluby, kliniky, poradenské firmy, velké korporace, záchranné složky (např. policie), fitness centra, státní instituce, nemocnice, vojenské instituce, soukromé praxe, školy, univerzity a jógová centra.',
  },
  'customer-locations': {
    question: 'Kde se nacházejí naši zákazníci?',
    answer:
      'Naši zákazníci pocházejí z více než 60 zemí ze všech kontinentů planety (dokonce i z Antarktidy) a zastupují širokou škálu profesí ze zdravotnictví, sociálních služeb a výkonnostního tréninku.',
  },
  distributors: {
    question: 'Kde se nacházejí naši distributoři?',
    answer:
      'Naši distributoři se nacházejí v Asii, Austrálii, Evropě, Severní Americe a Jižní Americe, přičemž někteří z nich rovněž poskytují školení a odborné znalosti v oblasti analýzy dechového chování a CapnoLearning®.',
  },
}

export default cs
