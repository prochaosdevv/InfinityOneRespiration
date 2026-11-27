import type { SlideData } from '../slides'

// Croatian slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const hr: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> izgleda super. To je uređaj za učenje performansi koji tako izgleda i tako djeluje. Lagan je (28 g) i udoban. Nalazi se na ušima i obavija stražnji dio glave.</p>
        <p>Povezuje se s lako odvojivim <strong className="text-brand">CapnoSensor™</strong> (mikro-CO₂ senzorom s mikroelektronikom) koji se udobno pričvršćuje na nos. Njih dvoje zajedno ne samo da prenose podatke u stvarnom vremenu za trenutni prikaz i analizu na računalima, tabletima i mobilnim telefonima, već <em><strong>također prikupljaju i pohranjuju podatke neovisno o vanjskim uređajima za kasnije prijenošenje.</strong></em> Ovaj CapnoSensor™ povezuje se s CapnoHeadset™ uskom, fleksibilnom i pomalo prozirnom plosnatom žicom pomoću magneta i može se zamijeniti u nekoliko sekundi kada je to potrebno ili poželjno.</p>
        <p>Nema potrošnog materijala (npr. kanila), iako CapnoSensor™ možete zamijeniti u bilo kojem trenutku iz bilo kojeg razloga, npr. kako biste ga dodijelili određenoj osobi. Ovaj senzor ne zahtijeva ručnu nul-kalibraciju. Voda i čestice nikada nisu problem. Kalibracija CO₂ nije potrebna; ako niste sigurni, jednostavno zamijenite CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ radi na PC i Apple računalima. Njegov modul App radi na mobilnim telefonima (Android i iPhone) i tabletima (uključujući iPad).</p>
        <p>Kao što je opisano drugdje, CapnoSoftware je modularan. Sastoji se od softverskih aplikacija <strong className="text-brand">MODUL</strong> koje čine sustav za učenje disanja, <strong className="text-brand">CapnoSystem</strong>, koji korisnik može prilagoditi ili kupiti u preporučenim konfiguracijama prema svojim željama.</p>
        <p>Uključuje mnoge zaslone za povratne informacije u stvarnom vremenu o fiziologiji disanja, uključujući sirovi PCO₂, kapnogramsku grafiku, CO₂ na kraju izdisaja (PetCO₂), frekvenciju disanja, kapnijski indeks (indeks deficita CO₂), zadihanost, pauze u disanju i prekinute udisaje.</p>
        <p><em><strong>Upravlja s do šest neovisnih CapnoHeadset™ i HRV uređaja istovremeno</strong></em> za grupni rad (s modulom Groupwork).</p>
        <p><em><strong>Automatski se povezuje s nosivim Bluetooth uređajima trećih strana</strong></em> za HRV, EMG i SpO₂, a zatim prikazuje, integrira i bilježi njihove signale zajedno s uživo i snimljenim CapnoGO™ podacima o disanju.</p>
        <p><strong>POMOĆ:</strong> Pročitajte knjigu <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), pogledajte brojne video vodiče dostupne u softveru, proučite detaljni priručnik, postavite pitanja našoj umjetnoj inteligenciji o radu i značajkama softvera te se pretplatite na našu uslugu konzultacija uživo za podršku softveru.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™ sastoji se od dva sveobuhvatna HIPAA-usklađena sustava baze podataka temeljena na oblaku (koji se međusobno isključuju):</p>
        <p><strong>(1) osnovni modul Report, za:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>pregled izvještaja o podacima</li>
          <li>uređivanje izvještaja o podacima</li>
          <li>preuzimanje izvještaja</li>
          <li>ispis izvještaja o podacima</li>
        </ul>
        <p><strong>(2) sveobuhvatni modul Management, za:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>izradu, pregled, preuzimanje, sastavljanje i ispis izvještaja</li>
          <li>upravljanje i praćenje više Trainer i njihovih Client</li>
          <li>praćenje više instrumenata i pojedinosti o iznajmljivanju</li>
          <li>izvještaje o podacima za grupni rad</li>
          <li>ispunjavanje, spremanje, prijenošenje, preuzimanje i ispis obrazaca sesija</li>
          <li>neovisnu CLIENT prijavu za pristup podacima, izvještajima i obrascima</li>
          <li>neovisnu TRAINER prijavu za pristup podacima, izvještajima i obrascima</li>
          <li>alate za offline analizu podataka i izradu izvještaja</li>
          <li>mnoge funkcije uređivanja izvještaja o podacima</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Osnovni modul',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Uključuje softver za PC i Apple i već je dio svih CapnoSystem.</p>
        <p>Osnovni modul uključuje protokole testiranja disanja, izazove zadataka, prikaz signala uživo i povijesti, alate za upravljanje prikazom, alate za upravljanje zaslonom, alate za upravljanje signalom, trening obrasca disanja, zaslone za trening biofeedbacka, snimanje zaslona i grafikona (snimke zaslona), tekstualne bilješke tijekom sesije uživo, audio bilješke tijekom sesije uživo, spremanje bilješki i snimki u mapu na radnoj površini (neovisno o snimanju podataka), slušnu povratnu informaciju, verbalnu povratnu informaciju, pozadinsko praćenje (npr. dok radite na računalu), upravljanje pragovima signala, označavanje grafikona uživo, integraciju Bluetooth SpO₂ senzora trećih strana, izradu više unosa podataka unutar snimljenih sesija te mnoge funkcije prikaza i pregleda poput zamrzavanja signala, X osi u apsolutnom vremenu naspram vremena sata, prilagodbe veličine fonta i prebacivanja između PetCO₂ i procijenjenog PaCO₂.</p>
      </div>
    ),
  },
  13: {
    title: 'Modul naprednih značajki',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Uključuje mnoge korisne značajke, uključujući povezivanje (tethering) s drugim korisnicima.</p>
        <p>Uz standardne značajke Osnovnog modula, Modul naprednih značajki nudi mnoge dodatne softverske funkcije, uključujući dodavanje povezanih grafikona povijesti prikazima signala uživo (npr. udisaja u minuti i kapnijskog indeksa), preklapanje više signala na istom grafikonu (npr. PCO₂ s HRV), procijenjeni arterijski PetCO₂ (PaCO₂) biofeedback, alternativne opcije vizualnog biofeedbacka (promjene boje signala i pozadine), izradu/spremanje automatiziranih nizova zadataka (npr. osnovna vrijednost, stresor, oporavak), više digitalnih prikaza prosjeka ili medijana iznad grafikona uživo (Redak imena), digitalni prikaz povezanih vrijednosti signala iznad grafikona uživo (Redak dopune), opciju "obriši zaslon", alternativne jedinice mjerenja signala (mmHg, kPa, %), pozicioniranje Y osi (lijeva ili desna strana grafikona), prikaz mrežnih linija na grafikonu (DA/NE), opcije prikaza signala (npr. linije, trake), dodjelu boje signala, kontrolu skrivanja signala (UKLJUČENO, ISKLJUČENO), opcije prikaza pragova (npr. boja i pozadina), spremanje alternativnih zadanih opcija za početni zaslon, <strong>i povezivanje (tethering) s drugim vlasnicima CapnoGO™</strong>, tj. spremanje podataka koji dolaze s instrumenata klijenata u račune u oblaku terapeuta.</p>
        <p className="italic font-semibold">Tethering znači povezivanje vašeg CapnoGO™ s CapnoGO™ druge osobe. Zahtijeva modul Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'Modul mobilnog telefona',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Vježbajte CapnoLearning u pokretu.</p>
        <p>Mnogi korisnici radije rade na svojim tabletima i mobilnim telefonima nego na računalima. Rad na računalu također može biti nepraktičan ili čak nemoguć. Aplikacija za mobilni telefon radi i na Androidu i na iPhoneu i može se preuzeti s Apple App Storea ili Play Storea. Podaci se spremaju u modul Report ili modul Management.</p>
        <p>Praćenje u stvarnom vremenu, biofeedback i snimanje podataka u Modulu mobilnog telefona uključuju sirovi PCO₂ (kapnogram), PetCO₂, kapnijski indeks, udisaje u minuti te fiziologiju SpO₂ i HRV trećih strana <b>(samo s modulom HRV)</b>.
        </p>
        <p>
           Funkcije aplikacije uključuju trening obrasca disanja, protokole testiranja (npr. frekvencije disanja), opcije izazova zadataka, tekstualne i audio bilješke, snimanje zaslona (snimke zaslona), kontrole signala i pragova (npr. funkciju zamrzavanja), postavke verbalne povratne informacije, digitalne očitanja (npr. SpO₂), odabir Client i Trainer (samo s modulima Clients i Trainers) te funkciju prijenosa podataka s CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Modul Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Prikupljajte podatke o klijentima, tekstualne bilješke, audio bilješke i snimke zaslona. Izrađujte izvještaje.</p>
        <p>Terapeuti koji nude usluge procjene i učenja disanja nužno će željeti prikupljati podatke sesija i generirati izvještaje sesija za određene klijente, ili za druge korisnike — obitelj, prijatelje i kolege. Ovaj modul omogućuje tu mogućnost. Bez njega možete snimati podatke i spremati informacije samo pod jednim imenom (Self).</p>
        <p>Možete izraditi i uređivati profile Client i spremati sirove podatke, bilješke sesija, snimke zaslona i audio bilješke u vaš modul CapnoDatabase™ Report. Možete odabrati postojećeg Client ili izraditi novog, kako prije tako i nakon ulaska u zaslone uživo. Također možete odabrati dati svom Client vlastitu jedinstvenu prijavu u bazu podataka za pregled vlastitih podataka i izvještaja.</p>
      </div>
    ),
  },
  16: {
    title: 'Modul E-sport',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Pratite disanje (CO₂) u trenucima neuspjeha i uspjeha tijekom igranja. Bilježite vrijeme reakcije, vrijeme pažnje i točnost.</p>
        <p>Modul integrira CapnoLearning® s profesionalnim e-sport igranjem, uključujući <em>League of Legends</em>, <em>Counter-Strike 2</em> i <em>Dota 2</em>. Modul prati CO₂ u stvarnom vremenu dok igrate i identificira navike disanja izazvane određenim događajima, npr. gubitkom bodova, koji ozbiljno ugrožavaju disanje — prekomjerno disanje koje rezultira hipokapnijom.</p>
        <p>Konkretno, mjeri učinke hipokapnije na vrijeme reakcije, vrijeme pažnje i točnost u kritičnim točkama igara. Zatim igračima pruža alate i automatizirane vježbe kako bi naučili prekinuti disfunkcionalne navike, deaktivirati okidače navika i uspostaviti nove navike koje optimiziraju disanje i poboljšavaju performanse.</p>
        <p>Uz gore navedena mjerenja performansi, može također poboljšati kratkoročno pamćenje i strateško donošenje odluka, kao i smanjiti anksioznost zbog performansi i druge ugrožavajuće emocije, npr. bijes izazvan hipokapnijom.</p>
        <p className="font-semibold italic text-gray-600">NAPOMENA: Sustav CapnoGO™ E-sport također uključuje zaključanu verziju Osnovnog modula; korištenje dodatnih modula zahtijeva kupnju otključane verzije Osnovnog modula (250,00 $).</p>
      </div>
    ),
  },
  17: {
    title: 'Modul Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Radite istovremeno s do šest CapnoGO instrumenata, uključujući HRV, u okruženju radionice.</p>
        <p>Mnogi terapeuti rade s klijentima u grupnom okruženju. U nekim grupama članovi dijele svoju osobnu fiziologiju disanja jedni s drugima, gdje mogu učiti jedni od drugih pod vodstvom terapeuta, npr. trudnice. U drugim grupama terapeuti prate fiziologiju članova dok se suočavaju s istim izazovom ili obavljaju istu aktivnost, npr. prvi spasioci i sportaši. Ovaj modul omogućuje promatranje uživo ponašanja disanja i HRV za do šest osoba istovremeno. Jedinstveni izvještaji grupnog rada, i digitalni i grafički, tada su dostupni u CapnoDatabase™ (modul Management).</p>
        <p className="italic font-semibold">Ovaj modul zahtijeva module Clients i Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Modul HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Povežite svoj CapnoSoftware i Modul mobilnog telefona s HRV uređajem treće strane. Integrirajte HRV uživo s fiziologijom disanja uživo i izvještajima o podacima.</p>
        <p>Ljudi diljem svijeta prakticiraju HRV trening, gdje je trening disanja važan dio, radi upravljanja stresom i emocijama. Modul HRV uvozi EKG ili PPG podatke od proizvođača Bluetooth senzora trećih strana, npr. Polar remena (dostupan na Amazonu), i proširuje kapacitet CapnoSoftware™ kako bi uključio sveobuhvatan HRV biofeedback trening u kombinaciji s CapnoLearning®.</p>
        <p>Integrira osobne i profesionalne primjene HRV treninga s praćenjem PCO₂ na računalima, tabletima i mobilnim telefonima. Grafikoni uključuju srčanu frekvenciju u stvarnom vremenu od otkucaja do otkucaja, amplitudu respiratorne sinusne aritmije (RSA), povijest signala (uživo strujanje prosjeka ili medijana), vremena R-R intervala (takogram), FFT grafiku (spektralnu analizu), pojedinačne frekvencijske pojaseve (VLF, LF i HF) te indekse aktivacije, parasimpatičkog tonusa i parasimpatičke rezerve.</p>
        <p>Zasloni uključuju više grafikona istih tih signala zajedno s fiziologijom disanja, npr. sirovim PCO₂ i PetCO₂. Aplikacija Modula mobilnog telefona nudi pojednostavljenu verziju gore navedenog.</p>
        <p className="italic font-semibold">Ovaj modul zahtijeva Bluetooth HRV uređaje trećih strana, npr. Polar remen (H9 i H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Modul Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Pruža sveobuhvatne funkcije upravljanja praksom za pružanje usluga disanja.</p>
        <p>Modul Management zamjenjuje modul Reports i pruža, u kombinaciji s modulima Client, Trainer i Groupwork, sveobuhvatno upravljanje ljudima, aktivnostima i podacima, uključujući klijente, sesije, više trenera, više instrumenata, grupni rad, praćenje na terenu, iznajmljivanje instrumenata, povezivanje (tethering) s neovisnim instrumentima, obrasce i njihovo ispunjavanje, automatizirano sastavljanje izvještaja i domaće zadaće.</p>
        <p>Kolege-treneri imaju vlastite prijave i mogu pratiti svoje vlastite klijente, koji se također mogu prijaviti i pregledati svoje vlastite podatke sesija, izvještaje terapeuta i ispunjene obrasce. ADMIN (vlasnik) može pratiti sve trenere, instrumente, klijente i sesije. Ovaj modul dostupan je i iz računalnog CapnoSoftware™ i iz aplikacije za mobilni telefon.</p>
        <p>Postoje mnogi unaprijed konfigurirani izvještaji sesija za odabir, i pojedinačni i grupni, koji se mogu ponovno konfigurirati i spremiti. Terapeuti mogu odabrati određene zapise i automatski ih sastaviti u jedan sveobuhvatan izvještaj, npr. bilješke sesije i izvještaj, snimke sesije i izvještaj, ispunjene obrasce, numeričke podatke, grafikone i napomene.</p>
        <p>Alati za izradu izvještaja u oblaku CapnoDatabase™ <strong>MOGU se TAKOĐER koristiti za izradu iste vrste izvještaja s podacima koji se nalaze izvan mreže na računalu</strong> umjesto u vašem računu u oblaku.</p>
      </div>
    ),
  },
  20: {
    title: 'Mišićni modul (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integrirajte CapnoSoftware s Bluetooth EMG senzorom treće strane. Promatrajte mišićnu aktivnost uživo tijekom CapnoLearning.</p>
        <p>Većina terapeuta biofeedbacka uključuje mišićni (EMG, elektromiografski) biofeedback trening dok provode disajni biofeedback sa svojim klijentima. Ovaj modul uvozi do četiri EMG signala istovremeno od proizvođača EMG Bluetooth senzora trećih strana.</p>
        <p>Modul proširuje kapacitet CapnoSoftware™ kako bi uključio višekanalni EMG biofeedback trening u kombinaciji s fiziologijom disanja koju pruža CapnoGO™ i HRV fiziologijom koju pruža modul HRV (ako postoji). Pruža multigrafičke zaslone povratnih informacija EMG, grafikone povijesti EMG i grafikone treninga EMG lijevo-desno. Modul također proširuje CapnoDatabase™ kako bi uključio izvještaje o podacima EMG u kombinaciji s fiziologijom disanja (i HRV, ako postoji).</p>
        <p className="italic font-semibold">EMG senzori moraju se kupiti izravno od proizvođača, npr. ANR na <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Modul Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Praktične vježbe iz knjige CapnoLearning automatizirane su za osobno učenje i domaće zadaće klijenata.</p>
        <p>Knjiga <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) opisuje 14 praktičnih vježbi (practicums) za samoprocjenu i procjenu klijenta o navikama disanja, te za CapnoLearning®. Modul Practicums donosi automatizirane verzije svih 14 praktičnih vježbi u CapnoSoftware™ zajedno s automatiziranim uputama korak po korak i upitnicima nakon vježbe. Kako se podaci vježbi i upitnika prikupljaju tijekom ponovljenih sesija, napredak (ili nedostatak istog) prikazuje se u digitalnom i grafičkom obliku.</p>
        <p>Izvještajima se može pristupiti i u samom računalnom softveru i u modulima Report i Management aplikacije CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Modul Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Pruža PDF izvještaje za sve CapnoSystem. Ako postoji, modul Management zamjenjuje modul Reports.</p>
        <p>Modul Reports uključuje unaprijed konfigurirane izvještaje koji se mogu prilagoditi, spremiti kao PDF datoteke i ispisati; pristup bilješkama sesija, audio bilješkama, snimkama zaslona i Zoom snimkama; mnoge kontrole grafikona (npr. označavanje, pomicanje, zumiranje), pregled i ispis numeričkih tablica podataka, povezivanje grafikona, pregled više unosa podataka unutar određenih sesija i reprodukciju signala uživo; te izradu bilješki izvještaja i snimki zaslona snimljenih podataka za uključivanje u PDF izvještaje. Ovaj modul dostupan je i iz računalnog CapnoSoftware™ i iz aplikacije za mobilni telefon.</p>
      </div>
    ),
  },
  23: {
    title: 'Modul Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Povezuje terapeute i njihove klijente, koji postaju dio vašeg CapnoSystem.</p>
        <p>Mnogi terapeuti rade s kolegama u istoj organizaciji koji mogu koristiti isti instrument CapnoGO™ ili dodatne instrumente u vlasništvu iste organizacije.</p>
        <p>Ovaj modul pruža više terapeutima (Trainer) vlastitu prijavu na isti račun ADMIN (vlasnik) za rad sa svojim vlastitim klijentima. To omogućuje praćenje i pregled rada kolega-terapeuta (trenera) s njihovim klijentima, kako to ADMIN može zahtijevati/željeti.</p>
        <p className="italic font-semibold">Modul Trainers zahtijeva i modul Clients i modul Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">za svakoga tko se zanima za vlastito disanje<br />samosvijest o disanju, samoistraživanje i samoregulacija</p>
        <div>
          <p className="font-bold underline mb-2">UKLJUČUJE:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ s jednim CapnoSensor™</li>
            <li>CapnoSoftware™, Računalni modul (softver za Apple i/ili PC)</li>
            <li>CapnoDatabase™, modul Report (s računom u oblaku)</li>
            <li>Godinu dana besplatne pretplate na softver i oblak</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cijena: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Godišnja pretplata na softver i oblak: 60,00 $ (prva godina besplatno)</p>
          <p className="text-gray-500 text-xs">(revizije, ažuriranja, račun u oblaku)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sport',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">za profesionalne i ozbiljne igrače<br />Poboljšanje performansi — fizičkih, kognitivnih i emocionalnih</p>
        <div>
          <p className="font-bold underline mb-2">UKLJUČUJE:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ s jednim CapnoSensor™</li>
            <li>CapnoSoftware™, modul aplikacije E-sport (softver za Apple i/ili PC)</li>
            <li>CapnoDatabase™, modul Report (račun u oblaku)</li>
            <li>Godinu dana besplatne pretplate na softver i oblak</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">NAPOMENA: Klijenti CapnoGO™ E-sport koji kupuju dodatne module moraju kupiti i otključani Osnovni modul.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cijena: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Godišnja pretplata na softver i oblak: 60,00 $ (prva godina besplatno)</p>
          <p className="text-gray-500 text-xs">(revizije, ažuriranja, račun u oblaku)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'Sustav CapnoGO™ Advanced',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">za neovisne terapeute koji nude<br />usluge učenja disanja svojim klijentima</p>
        <div>
          <p className="font-bold underline mb-2">UKLJUČUJE:</p>
          <p>CapnoGO Basic s</p>
          <p className="font-bold italic mt-1">Četiri dodatna modula</p>
          <ul className="space-y-1 mt-1">
            <li>Modul naprednih značajki (besplatan)</li>
            <li>Modul mobilnog telefona</li>
            <li>Modul Clients</li>
            <li>Modul Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cijena: 1745,00 $</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'Sustav CapnoGO™ Professional',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">za tvrtke koje nude usluge učenja disanja,<br />dok upravljaju ljudima, aktivnostima i tehnologijom</p>
        <div>
          <p className="font-bold underline mb-2">UKLJUČUJE:</p>
          <p>CapnoGO Basic s</p>
          <p className="font-bold italic mt-1">SEDAM dodatnih modula s dodatnim uslugama</p>
          <ul className="space-y-1 mt-1">
            <li>Modul naprednih značajki (besplatan)</li>
            <li>Modul mobilnog telefona</li>
            <li>Modul Clients</li>
            <li>Modul HRV</li>
            <li>Modul Practicums</li>
            <li>Modul Management (baza podataka)</li>
            <li>Modul Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Produženo jamstvo (dvije godine, uključujući slučajno oštećenje)</li>
            <li>Godinu dana besplatan Live Tech Support - četiri termina (195,00 $ nakon toga)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cijena: 2495,00 $</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Koji CapnoSystem™ — Advanced ili Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional namijenjen je terapeutima, trenerima i konzultantima koji nude usluge disanja kao sastavni dio svog poslovanja, npr. savjetovanje o performansama. Ako je <strong>bilo koji broj</strong> sljedećih karakteristika/funkcija istinit za vas, preporučujemo CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'Sveobuhvatan sustav za upravljanje uslugama disanja zvuči nam idealno.',
            'Planiramo koristiti više instrumenata u našem poslovanju, npr. u fitness centru.',
            'Više od jednog terapeuta koristit će CapnoGO™.',
            'Planiramo prikupljati podatke na terenu, ne samo na licu mjesta.',
            'Klijentima će biti potrebna vlastita prijava za pregled svojih podataka i izvještaja.',
            'Planiramo iznajmljivati instrumente CapnoGO™ klijentima.',
            'Prilagodba i automatsko sastavljanje izvještaja o podacima važni su nam.',
            'Važno nam je moći izrađivati izvještaje o podacima izvan mreže, ne samo u oblaku.',
            'Ugrađeni obrazac za intervju za klijente i trenere bio bi nam koristan.',
            'Koristimo CapnoGO™ u istraživačke svrhe.',
            'Multimodalni rad, tj. EMG i HRV, temelj je naše usluge.',
            'Grupni rad s više klijenata i instrumenata odgovara našem modelu usluge.',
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
    title: 'Sustav CapnoGO™ Group',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">za istovremeno promatranje fiziologije disanja<br />kod više igrača tijekom grupne interakcije</p>
        <div>
          <p className="font-bold underline mb-2">UKLJUČUJE:</p>
          <p>CapnoGO Basic s</p>
          <p className="font-bold italic mt-1">Četiri dodatna modula</p>
          <ul className="space-y-1 mt-1">
            <li>Modul naprednih značajki (besplatan)</li>
            <li>Modul Clients</li>
            <li>Modul Group</li>
            <li>Modul Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Cijena: 1745,00 $, po CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">po CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 do 6 instrumenata CapnoGO</p>
          <p className="text-gray-500 text-xs">2 do 6 Bluetooth HRV senzora (s modulom HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'O CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor je jednokratni mikrosenzor. Ako je vaš instrument nekalibriran ili signal CO₂ ne očitava ispravno, bacite senzor i zamijenite ga drugim.</p>
        <p><strong>Osobna uporaba:</strong> Jedan senzor možete koristiti neograničeno vrijeme za osobnu uporabu. Senzor možete čistiti 70%-tnim izopropilnim alkoholom. Za to koristite bočicu sa sprejem. Slijedite upute priložene uz CapnoSensor™.</p>
        <p><strong>Profesionalna uporaba:</strong> Dodijelite CapnoSensor™ klijentu. Provjerite razumiju li da je namijenjen samo njihovoj vlastitoj uporabi. Uključite trošak u svoj honorar ili ga zaračunajte zasebno. Dajte ga ili prodajte svom klijentu. Napišite njihovo ime na vrećicu priloženu uz CapnoSensor™. Možete ga koristiti neograničeno vrijeme s istim klijentom. NE koristite isti CapnoSensor™ s više klijenata.</p>
        {/* <p className="font-semibold text-brand">Pakiranja od pet CapnoSensor™ možete kupiti za 295,00 $.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Dodatni instrumenti',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Moduli aplikacije komponente su specifičnih instrumenata. Nakon kupnje dodjeljuju se određenim CapnoHeadset™. Svaki instrument zahtijeva vlastitu konfiguraciju modula.</p>
        <p><em><strong>Ako odlučite kupiti dodatne instrumente</strong></em>, možete odabrati postavljanje <strong>NEOVISNIH</strong> računa za svaki od njih <strong>ILI</strong> ih uključiti u <strong>ISTI</strong> račun. Ako su na istom računu, podaci svih upravljaju se zajedno s istim podacima za prijavu. Da biste konfigurirali više sustava na istom računu, konfigurirajte svaki instrument CapnoGO s barem ova tri modula: Napredne značajke, Clients i Management.</p>
        <p>Ako, na primjer, dodate modul HRV jednom sustavu CapnoGO, ali ne i drugom, rad s HRV bit će moguć samo kada se koristi taj instrument. Na primjer, povezivanje dvaju instrumenata CapnoGO™ konfiguriranih kao sustavi Advanced zahtijeva kupnju dva modula Management, jednog za svaki sustav Advanced.</p>
      </div>
    ),
  },
  33: {
    title: 'Godišnje pretplate',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Pretplata na softver i oblak: 60,00 $</p>
          <p className="italic mb-2">Uključuje sljedeće usluge:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Podrška umjetne inteligencije</li>
            <li>Ažuriranja softvera</li>
            <li>Revizije softvera</li>
            <li>Račun baze podataka u oblaku</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Tech Support: 195,00 $</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Podrška uživo za softver i aplikaciju po dogovoru</li>
            <li>Uključuje četiri termina</li>
            <li className="text-red-600 font-medium">Ova usluga NE uključuje konzultacije o disanju.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Produženo jamstvo',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">NADOGRADNJE</p>
          <ul className="space-y-1">
            <li>Nadogradnja s Basic na Advanced: 750,00 $</li>
            <li>Nadogradnja s Basic na Professional: 1500 $</li>
            <li>Nadogradnja s Advanced na Professional: 750,00 $</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Pakiranje od pet: 295,00 $ (59,00 $ po komadu)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">PRODUŽENO JAMSTVO</p> */}
          <ul className="space-y-1">
            <li>Mora se kupiti zajedno s CapnoGO™</li>
            <li>Dvije godine, 145,00 $</li>
            <li>Slučajno oštećenje</li>
            <li>Ne uključuje jednokratni CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default hr
