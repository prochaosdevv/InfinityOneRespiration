import type { AboutCompanyContent } from '@/components/about-company-slides'

// Slovak translations. Only ids present here override the English base —
// see getAboutCompanySlides() in components/about-company-slides.tsx.
const sk: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Poslanie spoločnosti',
    answer:
      'Naším poslaním je spojiť fyziológiu, psychológiu a technológiu a vytvoriť tak účinné vzdelávacie nástroje na rozpoznávanie dobrých a zlých dychových návykov, na odnaučenie sa škodlivým návykom, ktoré narúšajú fyzickú a duševnú výkonnosť, a na osvojenie si nových návykov, ktoré podporujú zdravie a výkon.',
  },
  founded: {
    question: 'Kedy bola založená naša spoločnosť?',
    answer:
      'Spoločnosť Better Physiology, Ltd. bola založená v máji 2000 v Colorade. V súčasnosti ide o súkromnú korporáciu so sídlom vo Wyomingu, ktorú vlastní 52 akcionárov z celého sveta, pričom všetci sa hlásia k dôležitému poslaniu spoločnosti.',
  },
  why: {
    question: 'Prečo sme založili našu spoločnosť?',
    answer:
      'Spoločnosť bola založená na základe štatistík, ktoré naznačujú, že milióny ľudí na celom svete trpia hlbokými a nepochopenými príznakmi a nedostatkami spôsobenými naučenými dysfunkčnými dychovými návykmi. Odborníci bohužiaľ tieto návyky len zriedka rozpoznajú, ich účinky bývajú mylne pripisované iným príčinám a ponúkané riešenia majú predpisujúci charakter zameraný na príznaky, nie na príčiny.',
  },
  product: {
    question: 'Aký je náš produkt?',
    answer:
      'Vytvorili sme CapnoTrainer® a jeho najnovšiu verziu CapnoGO, aby sme pomohli identifikovať, skúmať a odnaučiť sa dysfunkčným dychovým návykom a osvojiť si nové návyky, ktoré optimalizujú dýchanie na základe princípov behaviorálnej analýzy.',
  },
  customers: {
    question: 'Kto sú naši zákazníci?',
    answer:
      'Medzi našich používateľov patria (1) ľudia, ktorí sa chcú dozvedieť viac o svojich vlastných dychových návykoch a ich vplyve na osobné zdravie a výkonnosť; (2) odborníci zo širokého spektra oblastí zdravotníctva, sociálnych služieb a tréningu výkonnosti; a (3) organizácie ako športové kluby, kliniky, poradenské firmy, veľké korporácie, záchranné zložky (napr. polícia), fitness centrá, štátne inštitúcie, nemocnice, vojenské inštitúcie, súkromné praxe, školy, univerzity a jogové centrá.',
  },
  'customer-locations': {
    question: 'Kde sa nachádzajú naši zákazníci?',
    answer:
      'Naši zákazníci pochádzajú z viac ako 60 krajín zo všetkých kontinentov planéty (dokonca aj z Antarktídy) a zastupujú široké spektrum profesií zo zdravotníctva, sociálnych služieb a tréningu výkonnosti.',
  },
  distributors: {
    question: 'Kde sa nachádzajú naši distribútori?',
    answer:
      'Naši distribútori sa nachádzajú v Ázii, Austrálii, Európe, Severnej Amerike a Južnej Amerike, pričom niektorí z nich tiež poskytujú školenia a odborné znalosti v oblasti analýzy dychového správania a CapnoLearning®.',
  },
}

export default sk
