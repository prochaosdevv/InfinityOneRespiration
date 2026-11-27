import type { AboutCompanyContent } from '@/components/about-company-slides'

// Croatian translations. Only ids present here override the English base —
// see getAboutCompanySlides() in components/about-company-slides.tsx.
const hr: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: 'Misija tvrtke',
    answer:
      'Naša je misija povezati fiziologiju, psihologiju i tehnologiju kako bismo stvorili snažne alate za učenje koji omogućuju prepoznavanje dobrih i loših navika disanja, odvikavanje od loših navika koje narušavaju tjelesnu i mentalnu sposobnost te usvajanje novih navika koje potiču zdravlje i uspješnost.',
  },
  founded: {
    question: 'Kada je osnovana naša tvrtka?',
    answer:
      'Tvrtka Better Physiology, Ltd. osnovana je u svibnju 2000. godine u Coloradu. Trenutno je riječ o privatnoj korporaciji sa sjedištem u Wyomingu, u vlasništvu 52 dioničara iz cijeloga svijeta, koji svi podržavaju važnu misiju tvrtke.',
  },
  why: {
    question: 'Zašto smo osnovali našu tvrtku?',
    answer:
      'Tvrtka je osnovana na temelju statističkih podataka koji upućuju na to da milijuni ljudi diljem svijeta pate od dubokih i pogrešno shvaćenih simptoma i nedostataka uzrokovanih naučenim disfunkcionalnim navikama disanja. Nažalost, stručnjaci te navike rijetko prepoznaju, njihovi se učinci pogrešno pripisuju drugim uzrocima, a predložena rješenja imaju propisujuću narav, usmjeravajući se na simptome, a ne na uzroke.',
  },
  product: {
    question: 'Koji je naš proizvod?',
    answer:
      'Stvorili smo CapnoTrainer® i njegovu najnoviju verziju, CapnoGO, kako bismo prepoznali, istražili i odviknuli se od disfunkcionalnih navika disanja te naučili nove navike koje optimiziraju disanje na temelju načela bihevioralne analize.',
  },
  customers: {
    question: 'Tko su naši korisnici?',
    answer:
      'Naši korisnici uključuju (1) osobe zainteresirane za upoznavanje vlastitih navika disanja i njihovih učinaka na osobno zdravlje i uspješnost; (2) stručnjake iz širokog raspona zdravstvenih, socijalnih i strukovnih djelatnosti usmjerenih na trening uspješnosti; i (3) organizacije poput sportskih klubova, klinika, konzultantskih tvrtki, velikih korporacija, hitnih službi (npr. policije), fitness centara, državnih tijela, bolnica, vojnih institucija, privatnih ordinacija, škola, sveučilišta i centara za jogu.',
  },
  'customer-locations': {
    question: 'Gdje se nalaze naši korisnici?',
    answer:
      'Naši korisnici dolaze iz više od 60 zemalja, sa svih kontinenata planeta (čak i Antarktike), te predstavljaju širok raspon zdravstvenih, socijalnih i strukovnih djelatnosti usmjerenih na trening uspješnosti.',
  },
  distributors: {
    question: 'Gdje se nalaze naši distributeri?',
    answer:
      'Naši distributeri nalaze se u Aziji, Australiji, Europi, Sjevernoj Americi i Južnoj Americi, a neki od njih pružaju i edukaciju te stručnost u analizi ponašanja pri disanju i CapnoLearning®-u.',
  },
}

export default hr
