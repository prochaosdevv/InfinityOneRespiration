import type { CapnoDataTranslation } from '@/lib/capno-data'

// Croatian translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const hr: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Modul Napredne značajke',
      tagline: 'Sadrži mnoge korisne značajke, uključujući tethering s drugim korisnicima.',
      paragraphs: [
        'Uz standardne značajke modula Basic, modul Napredne značajke nudi brojne dodatne softverske značajke, uključujući dodavanje popratnih povijesnih grafikona uživo prikazima signala (npr. udisaji u minuti i indeks kapnije), preklapanje više signala na istom grafikonu (npr. PCO₂ s HRV), biofeedback procijenjenog arterijskog PetCO₂ (PaCO₂), alternativne opcije vizualnog biofeedbacka (promjene boje signala i pozadine), izradu/spremanje automatiziranih nizova zadataka (npr. početna vrijednost, stresor, oporavak), više digitalnih prikaza prosjeka ili medijana iznad grafikona uživo (traka imena), digitalni prikaz povezanih vrijednosti signala iznad grafikona uživo, npr. udisaji u minuti (dodatna traka), opciju "očisti zaslon", alternativne mjerne jedinice signala (mmHg, kPa, %), pozicioniranje Y osi (lijevo ili desno od grafikona), prikaz mrežnih linija na grafikonima (DA/NE), opcije prikaza signala (npr. linije, stupci), dodjelu boje signala, kontrolu skrivanja signala (UKLJUČENO, ISKLJUČENO), opcije prikaza praga (npr. boje i pozadina), spremanje alternativnih zadanih postavki početnog zaslona, kao i tethering s drugim vlasnicima CapnoGO™, odnosno spremanje podataka koji dolaze s instrumenata klijenata na Cloud računima praktičara.',
      ],
      requires: 'Tethering znači povezivanje vašeg CapnoGO™ uređaja s CapnoGO™ uređajem druge osobe. To zahtijeva modul Clients.',
    },
    cellphone: {
      name: 'Modul za mobitel',
      tagline: 'Vježbajte CapnoLearning bilo gdje.',
      paragraphs: [
        'Mnogi korisnici radije rade na tabletima i mobilnim telefonima nego na računalima. Rad na računalu također može biti nepraktičan ili čak nemoguć. Mobilna aplikacija radi i s Androidom i s iPhoneom, a može se preuzeti s Apple App Storea ili Play Storea. Podaci se pohranjuju ili u modul Reports ili u modul Management.',
        'Praćenje u stvarnom vremenu, biofeedback i bilježenje podataka modula za mobitel uključuju sirovi PCO₂ (kapnogram), PetCO₂, indeks kapnije, udisaje u minuti te fiziologiju SpO₂ i HRV trećih strana (§samo uz modul HRV§).',
        'Značajke aplikacije uključuju trening prema predlošcima disanja, testne protokole (npr. frekvenciju disanja), opcije izazova zadataka, bilježenje tekstualnih i audio bilješki, snimanje zaslona (snimke), kontrole signala i praga (npr. funkciju zamrzavanja), postavke verbalne povratne informacije, digitalne prikaze (npr. SpO₂), odabir Client i Trainer (samo uz module Clients i Trainers) te funkciju prijenosa podataka s CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Modul Clients',
      tagline: 'Prikupljajte podatke o klijentima, tekstualne bilješke, audio bilješke i snimke zaslona. Izradite izvještaje.',
      paragraphs: [
        'Praktičari koji nude usluge procjene i učenja disanja nužno će htjeti prikupljati podatke o sesijama i generirati izvještaje o sesijama za određene klijente, ili za druge korisnike — obitelj, prijatelje i kolege. Ovaj modul pruža tu mogućnost. Bez njega možete bilježiti podatke i spremati informacije samo pod jednim imenom (Self). Možete izraditi i uređivati profile Client te spremati sirove podatke, bilješke sa sesija, snimke zaslona i audio bilješke u modul Reports vašeg CapnoDatabase™. Možete odabrati postojećeg Client ili izraditi novog prije ili nakon ulaska u zaslone uživo. Također možete svom Client-u dodijeliti jedinstvenu prijavu u bazu podataka kako bi mogao pregledavati vlastite podatke i izvještaje.',
      ],
    },
    basic: {
      name: 'Modul za računalo',
      tagline: 'Uključuje softver za PC i Apple, a dolazi uz sve CapnoSystem sustave.',
      paragraphs: [
        'Modul Basic uključuje protokole testiranja disanja, izazove zadataka, prikaz signala i povijesti uživo, alate za upravljanje prikazom, alate za upravljanje zaslonom, alate za upravljanje signalom, trening prema predlošcima disanja, zaslone za trening biofeedbacka, snimanje slika zaslona i grafikona (snimke), bilježenje tekstualnih bilješki tijekom sesije uživo, bilježenje audio bilješki tijekom sesije uživo, spremanje bilješki i snimaka u mapu na radnoj površini (neovisno o bilježenju podataka), slušnu povratnu informaciju, verbalnu povratnu informaciju, praćenje u pozadini (npr. dok radite na računalu), upravljanje pragovima signala, anotaciju grafikona uživo, integraciju s Bluetooth SpO₂ senzorima trećih strana, izradu više zapisa podataka unutar snimljenih sesija te brojne značajke zaslona i prikaza poput zamrzavanja signala, X osi u apsolutnom vremenu naspram vremena sata, prilagodbe veličine fonta te prebacivanja između PetCO₂ i procijenjenog PaCO₂.',
      ],
    },
    esports: {
      name: 'Modul E-sport',
      tagline: 'Pratite disanje (CO₂) u trenucima neuspjeha i uspjeha tijekom igranja.\nBilježite vrijeme reakcije, vrijeme pažnje i točnost.',
      paragraphs: [
        'Modul integrira CapnoLearning® s profesionalnim E-sport igranjem, uključujući League of Legends, Counter-Strike 2 i Dota 2. Modul prati CO₂ u stvarnom vremenu tijekom igranja i identificira navike disanja koje pokreću određeni događaji (npr. gubitak bodova) i koji ozbiljno ugrožavaju disanje — odnosno prekomjerno disanje koje rezultira hipokapnijom.',
        'Konkretno, mjeri učinke hipokapnije na vrijeme reakcije, vrijeme pažnje i točnost u kritičnim trenucima igara. Zatim igračima pruža alate i automatizirane vježbe za učenje odvajanja od disfunkcionalnih navika, deaktiviranja okidača navika i uspostavljanja novih navika koje optimiziraju disanje i poboljšavaju uspješnost.',
        'Osim gore navedenih mjerenja uspješnosti, može poboljšati i kratkoročno pamćenje i strateško donošenje odluka, kao i smanjiti tjeskobu zbog uspješnosti i druge ugrožavajuće emocije, npr. ljutnju izazvanu hipokapnijom.',
      ],
      requires: 'NAPOMENA: Sustav CapnoGO™ E-sport također uključuje zaključanu verziju modula Basic; korištenje dodatnih modula zahtijeva kupnju otključane verzije modula Basic (250,00 USD).',
    },
    groupwork: {
      name: 'Modul Groupwork',
      tagline: 'Radite istovremeno s do šest CapnoGO instrumenata,\nuključujući HRV, u okruženjima radionica.',
      paragraphs: [
        'Mnogi praktičari rade s klijentima u grupnim okruženjima. U nekim skupinama članovi međusobno dijele svoju osobnu fiziologiju disanja i uče jedni od drugih pod vodstvom praktičara, npr. trudnice. U drugim skupinama praktičari prate fiziologiju članova dok se suočavaju s istim izazovom ili obavljaju istu aktivnost, npr. hitne službe i sportaši. Ovaj modul podržava promatranje ponašanja pri disanju i HRV-a uživo za do šest ispitanika istovremeno. Jedinstveni izvještaji o grupnom radu, uključujući digitalne i grafičke izvještaje, tada su dostupni u CapnoDatabase™ (modul Management).',
      ],
      requires: 'Ovaj modul zahtijeva module Clients i Management.',
    },
    hrv: {
      name: 'Modul HRV',
      tagline: 'Povežite svoj CapnoSoftware i modul za mobitel s HRV uređajima trećih strana.\nIntegrirajte HRV uživo s fiziologijom disanja uživo i izvještajima podataka.',
      paragraphs: [
        'Ljudi diljem svijeta provode HRV trening, čiji je važan dio trening disanja, radi upravljanja stresom i emocijama. Modul HRV uvozi EKG ili PPG podatke od proizvođača Bluetooth senzora trećih strana, npr. Polar pojasa (dostupnog na Amazonu), i proširuje mogućnosti CapnoSoftware™ kako bi uključio sveobuhvatan HRV biofeedback trening u kombinaciji s CapnoLearning®.',
        'Integrira osobne i profesionalne primjene HRV treninga s praćenjem PCO₂ na računalima, tabletima i mobilnim telefonima. Grafikoni uključuju srčani ritam u stvarnom vremenu od otkucaja do otkucaja, amplitudu respiratorne sinusne aritmije (RSA), povijesti signala (prijenos uživo prosjeka ili medijana), vremena R-R intervala (takogram), FFT grafiku (spektralnu analizu), pojedinačne frekvencijske pojaseve (VLF, LF i HF) te indekse aktivacije, parasimpatičkog tonusa i parasimpatičke rezerve.',
        'Zasloni uključuju više grafikona istih tih signala zajedno s fiziologijom disanja, npr. sirovi PCO₂ i PetCO₂. Aplikacija modula za mobitel pruža pojednostavljenu verziju gore navedenog.',
      ],
      requires: 'Ovaj modul zahtijeva Bluetooth HRV uređaje trećih strana, npr. Polar pojas (H9 i H10).',
    },
    management: {
      name: 'Modul Management',
      tagline: 'Pruža sveobuhvatne funkcije upravljanja praksom\nza pružanje usluga disanja.',
      paragraphs: [
        'Modul Management zamjenjuje modul Reports i, u kombinaciji s modulima Clients, Trainers i Groupwork, pruža sveobuhvatno upravljanje ljudima, aktivnostima i podacima, uključujući klijente, sesije, više trainera, više instrumenata, grupni rad, praćenje na terenu, iznajmljivanje instrumenata, tethering s neovisnim instrumentima, obrasce i njihovo popunjavanje, automatizirano sastavljanje izvještaja i dodjeljivanje zadaća.',
        'Kolege treneri imaju vlastite prijave i mogu pratiti vlastite klijente, koji se također mogu prijaviti kako bi pregledali svoje podatke sa sesija, izvještaje praktičara i popunjene obrasce. ADMIN (vlasnik) može pratiti sve trainere, instrumente, klijente i sesije. Ovaj modul dostupan je i iz računalnog CapnoSoftware™ i iz aplikacije za mobitel.',
        'Dostupni su brojni unaprijed konfigurirani izvještaji o sesijama za odabir, i pojedinačni i grupni, koje je moguće ponovno konfigurirati i spremiti. Praktičari mogu odabrati određene zapise i automatski ih sastaviti u jedan sveobuhvatan izvještaj, npr. bilješke sa sesije i izvještaja, snimke sa sesije i izvještaja, popunjene obrasce, brojčane podatke, grafikone i napomene. Alati za izradu izvještaja CapnoDatabase™ u oblaku mogu se TAKOĐER koristiti za izradu istih izvještaja s podacima koji se nalaze izvanmrežno na računalu umjesto na Cloud računu.',
      ],
    },
    muscles: {
      name: 'Modul Mišići (EMG)',
      tagline: 'Integrirajte CapnoSoftware s Bluetooth EMG senzorima trećih strana.\nPromatrajte mišićnu aktivnost uživo tijekom CapnoLearninga.',
      paragraphs: [
        'Većina praktičara biofeedbacka uključuje mišićni (EMG, elektromiografski) biofeedback trening dok provode biofeedback disanja sa svojim klijentima. Ovaj modul uvozi do četiri EMG signala istovremeno od proizvođača Bluetooth EMG senzora trećih strana.',
        'Ovaj modul proširuje mogućnosti CapnoSoftware™ kako bi uključio višekanalni EMG biofeedback trening, kombiniran s fiziologijom disanja iz CapnoGO™ i HRV fiziologijom iz modula HRV (ako postoji). Pruža EMG povratne zaslone s više grafikona, EMG grafikone povijesti te lijevo-desno EMG grafikone treninga. Modul također proširuje CapnoDatabase™ kako bi uključio izvještaje EMG podataka u kombinaciji s fiziologijom disanja (i HRV-om, ako postoji).',
      ],
      requires: 'EMG senzori moraju se kupiti izravno od proizvođača, npr. ANR na www.anrcorp.com.',
    },
    practicums: {
      name: 'Modul Practicums',
      tagline: 'Praktikumi predstavljeni u knjizi CapnoLearning automatizirani su\nza osobno učenje i domaće zadaće klijenata.',
      paragraphs: [
        'Knjiga CapnoLearning: An Introductory Guide (Litchfield i Reamer 2023) opisuje 14 praktikuma i za samoprocjenu i za procjenu navika disanja klijenata, kao i za CapnoLearning®. Modul Practicums donosi automatizirane verzije svih 14 praktikuma u CapnoSoftware™, zajedno s automatiziranim uputama korak po korak i upitnicima nakon praktikuma. Budući da se podaci i iz praktikuma i iz upitnika prikupljaju tijekom ponovljenih sesija, napredak (ili njegov nedostatak) prikazuje se u digitalnom i grafičkom formatu.',
        'Izvještajima se može pristupiti i unutar samog računalnog softvera i u modulima Reports i Management CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Modul Reports',
      tagline: 'Pruža PDF izvještaje za sve CapnoSystem sustave.\nAko postoji, modul Management zamjenjuje modul Reports.',
      paragraphs: [
        'Modul Reports uključuje unaprijed konfigurirane izvještaje koje je moguće prilagoditi, spremiti kao PDF datoteke i ispisati; pristup bilješkama sa sesije, audio bilješkama, snimkama zaslona i Zoom snimkama; brojne kontrole grafikona (npr. anotiranje, pomicanje, zumiranje), pregled i ispis tablica brojčanih podataka, povezivanje grafikona, pregled više zapisa podataka unutar određenih sesija i reprodukciju signala uživo; te bilježenje bilješki uz izvještaj i snimaka snimljenih podataka za uključivanje u PDF izvještaje. Ovaj modul dostupan je i iz računalnog CapnoSoftware™ i iz aplikacije za mobitel.',
      ],
    },
    trainers: {
      name: 'Modul Trainers',
      tagline: 'Povežite praktičare i njihove klijente,\nkoji postaju dio vašeg CapnoSystem.',
      paragraphs: [
        'Mnogi praktičari rade s kolegama iz iste organizacije koji možda koriste isti CapnoGO™ instrument ili dodatne instrumente u vlasništvu iste organizacije.',
        'Ovaj modul pruža više praktičara (Trainer) vlastite prijave na isti ADMIN račun (vlasnik) za rad s vlastitim klijentima. To omogućuje praćenje i pregled rada kolega praktičara (trainer) s njihovim klijentima, prema zahtjevu/želji ADMIN-a.',
      ],
      requires: 'Modul Trainers zahtijeva i modul Clients i modul Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Za svakoga tko je zainteresiran za vlastito disanje\nsvijest o disanju, samoistraživanje i samoregulaciju.',
      includes: [
        'CapnoHeadset™ s jednim CapnoSensor™',
        'CapnoSoftware™, Modul za računalo (softver Apple i/ili PC)',
        'CapnoDatabase™, modul Reports (s Cloud računom)',
        'Jedna godina besplatne pretplate na softver i Cloud (60,00 USD nakon toga)',
      ],
      subscriptions: ['Godišnja pretplata na softver i Cloud: 60,00 USD (prva godina besplatna)'],
    },
    esports: {
      subtitle: 'Za profesionalne i ozbiljne igrače\nPoboljšanje uspješnosti - fizičke, kognitivne i emocionalne.',
      includes: [
        'CapnoHeadset™ s jednim CapnoSensor™',
        'CapnoSoftware™, modul aplikacije E-sport (softver Apple i/ili PC)',
        'CapnoDatabase™, modul Reports (Cloud račun)',
        'Jedna godina besplatne pretplate na softver i Cloud (60,00 USD nakon toga)',
      ],
      subscriptions: ['Godišnja pretplata na softver i Cloud: 60,00 USD (prva godina besplatna)'],
      note: 'NAPOMENA: klijenti E-sporta koji kupuju dodatne module također moraju kupiti otključani modul Basic.',
    },
    advanced: {
      name: 'Sustav CapnoGO™ Advanced',
      subtitle: 'Za samostalne praktičare koji pružaju \nusluge učenja disanja klijentima.',
      includes: [
        'CapnoGO Basic s četiri dodatna modula:',
        '— Modul Napredne značajke (besplatno)',
        '— Modul za mobitel',
        '— Modul Clients',
        '— Modul Practicums',
      ],
      subscriptions: ['Godišnja pretplata na softver i Cloud: 60,00 USD (prva godina besplatna)'],
    },
    professional: {
      name: 'Sustav CapnoGO™ Professional',
      subtitle: 'Za tvrtke koje nude usluge učenja disanja, \nuz istovremeno upravljanje ljudima, aktivnostima i tehnologijom.',
      includes: [
        'CapnoGO Basic sa sedam dodatnih modula i usluga:',
        '— Modul Napredne značajke (besplatno)',
        '— Modul za mobitel',
        '— Modul Clients',
        '— Modul HRV',
        '— Modul Practicums',
        '— Modul Management (Baza podataka)',
        '— Modul Trainers',
        '— Produljeno jamstvo (dvije godine i slučajna oštećenja)',
      ],
      subscriptions: [
        'Godišnja pretplata na softver i Cloud: 60,00 USD (prva godina besplatna)',
        'Jedna godina besplatne tehničke podrške uživo — četiri termina (195,00 USD nakon toga)',
      ],
    },
    group: {
      name: 'Sustav CapnoGO™ Group',
      subtitle: 'Za istovremeno promatranje fiziologije disanja\nviše sudionika tijekom grupnih interakcija.',
      includes: [
        'Svaki instrument uključuje:',
        'CapnoHeadset™ s jednim CapnoSensor™',
        'CapnoSoftware™, Modul za računalo + CapnoDatabase™ modul Reports',
        'Četiri dodatna modula, jedan besplatan:',
        '— Modul Napredne značajke (besplatno)',
        '— Modul Clients',
        '— Modul Group',
        '— Modul Management',
      ],
      subscriptions: [
        'Godišnja pretplata na softver i Cloud: 60,00 USD po instrumentu (prva godina besplatna)',
        '2 do 6 CapnoGO instrumenata',
        '2 do 6 Bluetooth HRV senzora (s modulom HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Sveobuhvatan sustav za upravljanje uslugama disanja čini nam se idealnim.',
    'Planiramo koristiti više instrumenata u našem poslovanju, npr. u fitness centru.',
    'CapnoGO™ će koristiti više od jednog praktičara.',
    'Planiramo prikupljati podatke na terenu, ne samo na licu mjesta.',
    'Klijentima će trebati vlastite prijave kako bi vidjeli svoje podatke i izvještaje.',
    'Planiramo iznajmljivati CapnoGO™ instrumente klijentima.',
    'Prilagodba i automatizacija izvještaja podataka važna nam je.',
    'Bitno nam je da možemo izraditi izvještaje podataka izvanmrežno, ne samo u Cloudu.',
    'Ugrađeni obrasci za intervjue za klijente i trainere bili bi nam korisni.',
    'CapnoGO™ ćemo koristiti u istraživačke svrhe.',
    'Multimodalni rad, odnosno EMG i HRV, temelj je naših usluga.',
    'Grupni rad s više klijenata i instrumenata odgovara našem modelu usluga.',
  ],
}

export default hr
