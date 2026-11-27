import type { CapnoDataTranslation } from '@/lib/capno-data'

// Romanian translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const ro: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Modulul Funcții Avansate',
      tagline: 'Include multe funcții utile, inclusiv tethering cu alți utilizatori.',
      paragraphs: [
        'Pe lângă funcțiile standard ale Modulului Basic, Modulul Funcții Avansate oferă numeroase funcții software suplimentare, inclusiv adăugarea de grafice istorice însoțitoare la ecranele de semnal live (de ex., respirații pe minut și indice de capnie), suprapunerea mai multor semnale pe același grafic (de ex., PCO₂ cu HRV), biofeedback pentru PetCO₂ arterial estimat (PaCO₂), opțiuni alternative de biofeedback vizual (schimbări de culoare a semnalului și fundalului), crearea/salvarea secvențelor automate de sarcini (de ex., valoare de bază, factor de stres, recuperare), afișaje digitale multiple ale mediilor sau medianelor deasupra graficelor live (Bara de Nume), prezentarea digitală a valorilor de semnal aferente deasupra graficelor live, de ex., respirații pe minut (Bara Corolară), o opțiune „golește ecranul", unități alternative de măsurare a semnalului (mmHg, kPa, %), poziționarea axei Y (stânga sau dreapta unui grafic), afișarea liniilor de grilă pe grafice (DA/NU), opțiuni de afișare a semnalului (de ex., linii, bare), atribuirea culorii semnalului, controlul ascunderii semnalului (PORNIT, OPRIT), opțiuni de afișare a pragurilor (de ex., culori și fundal), salvarea opțiunilor alternative implicite pentru ecranul inițial, precum și tethering cu alți proprietari de CapnoGO™, adică salvarea datelor provenite de la instrumentele clienților în conturile Cloud ale practicianului.',
      ],
      requires: 'Tethering înseamnă conectarea CapnoGO™-ului tău la CapnoGO™-ul altei persoane. Este necesar Modulul Clients.',
    },
    cellphone: {
      name: 'Modulul Telefon Mobil',
      tagline: 'Practică CapnoLearning oriunde.',
      paragraphs: [
        'Mulți utilizatori preferă să lucreze pe tablete și telefoane mobile în loc de computere. Lucrul pe un computer poate fi, de asemenea, incomod sau chiar imposibil. Aplicația mobilă funcționează atât cu Android, cât și cu iPhone și poate fi descărcată din Apple App Store sau Play Store. Datele sunt stocate fie în Modulul Reports, fie în Modulul Management.',
        'Monitorizarea în timp real, biofeedback-ul și înregistrarea datelor ale Modulului Telefon Mobil includ PCO₂ brut (capnogramă), PetCO₂, indice de capnie, respirații pe minut și fiziologia SpO₂ și HRV de la terți (§doar cu Modulul HRV§).',
        'Funcțiile aplicației includ antrenamentul cu șabloane de respirație, protocoale de testare (de ex., ritmuri de respirație), opțiuni de provocare a sarcinilor, luarea de notițe text și audio, capturarea ecranului (instantanee), controale de semnal și prag (de ex., funcția de îngheț), setări de feedback verbal, citiri digitale (de ex., SpO₂), selectarea Client și Trainer (doar cu Modulele Clients și Trainers) și funcția de încărcare a datelor de pe CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Modulul Clients',
      tagline: 'Colectează date despre clienți, notițe text, notițe audio și instantanee. Creează rapoarte.',
      paragraphs: [
        'Practicienii care oferă servicii de evaluare și învățare a respirației vor dori în mod necesar să colecteze date de sesiune și să genereze rapoarte de sesiune pentru anumiți clienți, sau, în cazul altor utilizatori — familie, prieteni și colegi. Acest modul oferă această capacitate. Fără el, poți doar să înregistrezi date și să salvezi informații sub un singur nume (Self). Poți crea și edita Profiluri Client și salva date brute, notițe de sesiune, instantanee de ecran și notițe audio în Modulul Reports al CapnoDatabase™. Poți selecta un Client existent sau crea unul nou înainte sau după intrarea în ecranele live. De asemenea, poți oferi Client-ului tău un cont unic de bază de date pentru a-și vizualiza propriile date și rapoarte.',
      ],
    },
    basic: {
      name: 'Modulul Computer',
      tagline: 'Include software pentru PC și Apple și este inclus în toate sistemele CapnoSystem.',
      paragraphs: [
        'Modulul Basic include protocoale de testare a respirației, provocări de sarcini, afișaje live ale semnalului și istoricului, instrumente de gestionare a afișajului, instrumente de gestionare a ecranului, instrumente de gestionare a semnalului, antrenament cu șabloane de respirație, ecrane de antrenament biofeedback, capturarea imaginilor de ecran și grafic (instantanee), luarea de notițe text în timpul sesiunii live, luarea de notițe audio în timpul sesiunii live, salvarea notițelor și instantaneelor într-un folder de pe desktop (independent de înregistrarea datelor), feedback auditiv, feedback verbal, monitorizare în fundal (de ex., în timp ce lucrezi la computer), gestionarea pragurilor de semnal, adnotarea graficelor live, integrarea cu senzori SpO₂ Bluetooth de la terți, crearea de mai multe înregistrări de date în cadrul sesiunilor înregistrate și numeroase funcții de ecran și afișaj, cum ar fi înghețarea semnalului, axa X în timp absolut vs. timp de ceas, ajustarea dimensiunii fontului și comutarea între PetCO₂ și PaCO₂ estimat.',
      ],
    },
    esports: {
      name: 'Modulul E-sport',
      tagline: 'Urmărește respirația (CO₂) în momentele de eșec și succes în timpul jocului.\nÎnregistrează timpul de reacție, timpul de atenție și precizia.',
      paragraphs: [
        'Modulul integrează CapnoLearning® cu jocurile profesionale de E-sport, inclusiv League of Legends, Counter-Strike 2 și Dota 2. Modulul urmărește CO₂ în timp real în timpul jocului și identifică obiceiurile de respirație declanșate de evenimente specifice (de ex., pierderea de puncte) care compromit grav respirația — adică hiperventilația care duce la hipocapnie.',
        'Mai exact, măsoară efectele hipocapniei asupra timpului de reacție, timpului de atenție și preciziei în momentele critice ale jocurilor. Apoi oferă jucătorilor instrumente și exerciții automatizate pentru a învăța să renunțe la obiceiurile disfuncționale, să dezactiveze declanșatorii obiceiurilor și să stabilească obiceiuri noi care optimizează respirația și îmbunătățesc performanța.',
        'Pe lângă măsurătorile de performanță enumerate mai sus, poate îmbunătăți și memoria de scurtă durată și luarea deciziilor strategice, precum și reduce anxietatea de performanță și alte emoții compromițătoare, de ex., furia declanșată de hipocapnie.',
      ],
      requires: 'NOTĂ: Sistemul CapnoGO™ E-sport include, de asemenea, o versiune blocată a Modulului Basic; utilizarea Modulelor suplimentare necesită achiziționarea versiunii deblocate a Modulului Basic (250,00 USD).',
    },
    groupwork: {
      name: 'Modulul Groupwork',
      tagline: 'Lucrează simultan cu până la șase instrumente CapnoGO,\nincluzând HRV, în medii de tip workshop.',
      paragraphs: [
        'Mulți practicieni lucrează cu clienți în grup. În unele grupuri, membrii își împărtășesc reciproc fiziologia personală a respirației și învață unii de la alții sub îndrumarea unui practician, de ex., femei însărcinate. În alte grupuri, practicienii monitorizează fiziologia membrilor pe măsură ce aceștia se confruntă cu aceeași provocare sau desfășoară aceeași activitate, de ex., echipe de intervenție și sportivi. Acest modul susține observarea live a comportamentului respirator și a HRV pentru până la șase subiecți simultan. Rapoarte unice de lucru în grup, inclusiv rapoarte digitale și grafice, devin apoi disponibile în CapnoDatabase™ (Modulul Management).',
      ],
      requires: 'Acest modul necesită Modulele Clients și Management.',
    },
    hrv: {
      name: 'Modulul HRV',
      tagline: 'Conectează CapnoSoftware și Modulul Telefon Mobil cu dispozitive HRV de la terți.\nIntegrează HRV live cu fiziologia respirației live și rapoarte de date.',
      paragraphs: [
        'Oamenii din întreaga lume fac antrenament HRV, din care antrenamentul respirator este o componentă importantă, pentru gestionarea stresului și a emoțiilor. Modulul HRV importă date ECG sau PPG de la producători de senzori Bluetooth terți, de ex., banda Polar (disponibilă pe Amazon), și extinde capacitatea CapnoSoftware™ pentru a include un antrenament complet de biofeedback HRV în combinație cu CapnoLearning®.',
        'Integrează aplicații personale și profesionale ale antrenamentului HRV cu monitorizarea PCO₂ pe computere, tablete și telefoane mobile. Graficele includ ritmul cardiac în timp real bătaie cu bătaie, amplitudinea aritmiei sinusale respiratorii (RSA), istoricul semnalelor (transmisie live a mediilor sau medianelor), timpii de interval R-R (tahogramă), grafice FFT (analiză spectrală), benzi de frecvență individuale (VLF, LF și HF), precum și indici de activare, ton parasimpatic și rezervă parasimpatică.',
        'Ecranele includ mai multe grafice ale acelorași semnale împreună cu fiziologia respirației, de ex., PCO₂ brut și PetCO₂. Aplicația Modulului Telefon Mobil oferă o versiune simplificată a celor de mai sus.',
      ],
      requires: 'Acest modul necesită dispozitive Bluetooth HRV de la terți, de ex., banda Polar (H9 și H10).',
    },
    management: {
      name: 'Modulul Management',
      tagline: 'Oferă funcții complete de gestionare a practicii\npentru furnizarea de servicii de respirație.',
      paragraphs: [
        'Modulul Management înlocuiește Modulul Reports și, combinat cu Modulele Clients, Trainers și Groupwork, oferă o gestionare cuprinzătoare a persoanelor, activităților și datelor, inclusiv clienți, sesiuni, mai mulți trainer, mai multe instrumente, lucru în grup, urmărire pe teren, închiriere de instrumente, tethering cu instrumente independente, formulare și completarea acestora, asamblare automată a rapoartelor și atribuirea temelor.',
        'Trainer-colegii au propriile autentificări și își pot urmări proprii clienți, care se pot conecta și ei pentru a-și vizualiza datele de sesiune, rapoartele practicianului și formularele completate. ADMIN (proprietarul) poate urmări toți trainer-ii, instrumentele, clienții și sesiunile. Acest modul este accesibil atât din CapnoSoftware™ pentru computer, cât și din Aplicația pentru Telefon Mobil.',
        'Există numeroase rapoarte de sesiune preconfigurate din care poți alege, atât individuale, cât și de grup, care pot fi reconfigurate și salvate. Practicienii pot alege înregistrări specifice și le pot asambla automat într-un singur raport cuprinzător, de ex., notițe de sesiune și raport, instantanee de sesiune și raport, formulare completate, date numerice, grafice și adnotări. Instrumentele de creare a rapoartelor CapnoDatabase™ din Cloud pot fi utilizate ȘI pentru a crea aceleași rapoarte cu date aflate offline pe un computer, în loc de contul Cloud.',
      ],
    },
    muscles: {
      name: 'Modulul Mușchi (EMG)',
      tagline: 'Integrează CapnoSoftware cu senzori EMG Bluetooth de la terți.\nObservă activitatea musculară live în timpul CapnoLearning.',
      paragraphs: [
        'Majoritatea practicienilor de biofeedback includ antrenament de biofeedback muscular (EMG, electromiografic) în timp ce fac biofeedback respirator cu clienții lor. Acest modul importă până la patru semnale EMG simultan de la producători de senzori EMG Bluetooth terți.',
        'Acest modul extinde capacitatea CapnoSoftware™ pentru a include antrenament de biofeedback EMG multicanal, combinat cu fiziologia respirației de la CapnoGO™ și fiziologia HRV de la Modulul HRV (dacă este prezent). Oferă ecrane de feedback EMG cu mai multe grafice, grafice de istoric EMG și grafice de antrenament EMG stânga-dreapta. Modulul extinde, de asemenea, CapnoDatabase™ pentru a include rapoarte de date EMG în combinație cu fiziologia respirației (și HRV, dacă este prezent).',
      ],
      requires: 'Senzorii EMG trebuie achiziționați direct de la producător, de ex., ANR la www.anrcorp.com.',
    },
    practicums: {
      name: 'Modulul Practicums',
      tagline: 'Aplicațiile practice prezentate în cartea CapnoLearning sunt automatizate\npentru învățare personală și teme pentru clienți.',
      paragraphs: [
        'Cartea CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) descrie 14 aplicații practice atât pentru evaluarea obiceiurilor de respirație proprii, cât și ale clienților, precum și pentru CapnoLearning®. Modulul Practicums aduce versiuni automatizate ale tuturor celor 14 aplicații practice în CapnoSoftware™, împreună cu instrucțiuni automate pas cu pas și chestionare după aplicația practică. Deoarece atât datele aplicației practice, cât și cele ale chestionarului sunt colectate pe parcursul unor sesiuni repetate, progresul (sau lipsa acestuia) este prezentat atât în format digital, cât și grafic.',
        'Rapoartele pot fi accesate atât în cadrul software-ului pentru computer, cât și în Modulele Reports și Management ale CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Modulul Reports',
      tagline: 'Oferă rapoarte PDF pentru toate sistemele CapnoSystem.\nDacă este prezent, Modulul Management înlocuiește Modulul Reports.',
      paragraphs: [
        'Modulul Reports include rapoarte preconfigurate care pot fi personalizate, salvate ca fișiere PDF și tipărite; acces la notițe de sesiune, notițe audio, instantanee și înregistrări Zoom; numeroase controale de grafic (de ex., adnotare, derulare, zoom), vizualizarea și tipărirea tabelelor de date numerice, conectarea graficelor, vizualizarea mai multor înregistrări de date în cadrul unor sesiuni specifice și redarea semnalului live; precum și luarea de notițe de raport și instantanee ale datelor înregistrate pentru a fi incluse în rapoartele PDF. Acest modul este accesibil atât din CapnoSoftware™ pentru computer, cât și din aplicația pentru telefon mobil.',
      ],
    },
    trainers: {
      name: 'Modulul Trainers',
      tagline: 'Asociază practicienii și clienții lor,\ncare devin parte din CapnoSystem-ul tău.',
      paragraphs: [
        'Mulți practicieni lucrează cu colegi din aceeași organizație care pot folosi același instrument CapnoGO™ sau instrumente suplimentare deținute de aceeași organizație.',
        'Acest modul oferă mai multor practicieni (Trainer) propria lor autentificare la același cont ADMIN (proprietar) pentru a lucra cu proprii clienți. Acest lucru face posibilă urmărirea și revizuirea activității practicienilor colegi (trainer) cu clienții lor, conform cerințelor/dorinței ADMIN.',
      ],
      requires: 'Modulul Trainers necesită atât Modulul Clients, cât și Modulul Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Pentru oricine este interesat de propria respirație\nconștientizare respiratorie, autoexplorare și autoreglare.',
      includes: [
        'CapnoHeadset™ cu un CapnoSensor™',
        'CapnoSoftware™, Modul Computer (software Apple și/sau PC)',
        'CapnoDatabase™, Modul Reports (cu cont Cloud)',
        'Un an gratuit de Abonament Software și Cloud (60,00 USD ulterior)',
      ],
      subscriptions: ['Abonament anual Software și Cloud: 60,00 USD (primul an gratuit)'],
    },
    esports: {
      subtitle: 'Pentru gameri profesioniști și serioși\nÎmbunătățirea performanței - fizică, cognitivă și emoțională.',
      includes: [
        'CapnoHeadset™ cu un CapnoSensor™',
        'CapnoSoftware™, Modul Aplicație E-sport (software Apple și/sau PC)',
        'CapnoDatabase™, Modul Reports (Cont Cloud)',
        'Un an gratuit de Abonament Software și Cloud (60,00 USD ulterior)',
      ],
      subscriptions: ['Abonament anual Software și Cloud: 60,00 USD (primul an gratuit)'],
      note: 'NOTĂ: clienții E-sport care achiziționează module suplimentare trebuie să achiziționeze și Modulul Basic deblocat.',
    },
    advanced: {
      name: 'Sistemul CapnoGO™ Advanced',
      subtitle: 'Pentru practicienii independenți care oferă \nservicii de învățare a respirației clienților.',
      includes: [
        'CapnoGO Basic cu patru Module suplimentare:',
        '— Modulul Funcții Avansate (gratuit)',
        '— Modulul Telefon Mobil',
        '— Modulul Clients',
        '— Modulul Practicums',
      ],
      subscriptions: ['Abonament anual Software și Cloud: 60,00 USD (primul an gratuit)'],
    },
    professional: {
      name: 'Sistemul CapnoGO™ Professional',
      subtitle: 'Pentru afaceri care oferă servicii de învățare a respirației, \ngestionând în același timp persoane, activități și tehnologie.',
      includes: [
        'CapnoGO Basic cu șapte Module și servicii suplimentare:',
        '— Modulul Funcții Avansate (gratuit)',
        '— Modulul Telefon Mobil',
        '— Modulul Clients',
        '— Modulul HRV',
        '— Modulul Practicums',
        '— Modulul Management (Bază de Date)',
        '— Modulul Trainers',
        '— Garanție Extinsă (doi ani și daune accidentale)',
      ],
      subscriptions: [
        'Abonament anual Software și Cloud: 60,00 USD (primul an gratuit)',
        'Un an gratuit de Suport Tehnic Live — patru programări (195,00 USD ulterior)',
      ],
    },
    group: {
      name: 'Sistemul CapnoGO™ Group',
      subtitle: 'Pentru observarea simultană a fiziologiei respirației\nla mai mulți participanți în timpul interacțiunilor de grup.',
      includes: [
        'Fiecare instrument include:',
        'CapnoHeadset™ cu un CapnoSensor™',
        'CapnoSoftware™, Modul Computer + CapnoDatabase™ Modul Reports',
        'Patru Module suplimentare, unul gratuit:',
        '— Modulul Funcții Avansate (gratuit)',
        '— Modulul Clients',
        '— Modulul Group',
        '— Modulul Management',
      ],
      subscriptions: [
        'Abonament anual Software și Cloud: 60,00 USD per instrument (primul an gratuit)',
        '2 până la 6 instrumente CapnoGO',
        '2 până la 6 senzori Bluetooth HRV (cu Modulul HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Un sistem cuprinzător pentru gestionarea serviciilor de respirație ni se pare ideal.',
    'Plănuim să folosim mai multe instrumente în afacerea noastră, de ex., într-un centru de fitness.',
    'Mai mult de un practician va folosi CapnoGO™.',
    'Plănuim să colectăm date pe teren, nu doar la sediu.',
    'Clienții vor avea nevoie de propriile autentificări pentru a-și vedea datele și rapoartele.',
    'Plănuim să închiriem instrumente CapnoGO™ clienților.',
    'Personalizarea și automatizarea rapoartelor de date sunt importante pentru noi.',
    'Este esențial să putem crea rapoarte de date offline, nu doar în Cloud.',
    'Formularele de interviu integrate pentru clienți și trainer ne-ar fi utile.',
    'Vom folosi CapnoGO™ în scopuri de cercetare.',
    'Munca multimodală, adică EMG și HRV, este esențială pentru serviciile noastre.',
    'Munca în grup cu mai mulți clienți și instrumente se potrivește modelului nostru de servicii.',
  ],
}

export default ro
