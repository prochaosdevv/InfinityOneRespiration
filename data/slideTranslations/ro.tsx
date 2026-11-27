import type { SlideData } from '../slides'

// Romanian slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const ro: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p><strong className="text-brand">CapnoHeadset™</strong> arată grozav. Este un dispozitiv de învățare pentru performanță care arată și funcționează ca atare. Este ușor (28 g) și confortabil. Se așază pe urechi și înconjoară partea din spate a capului.</p>
        <p>Se conectează la <strong className="text-brand">CapnoSensor™</strong>-ul său detașabil fără bătăi de cap (un microsenzor de CO₂ cu microelectronică) care se prinde confortabil pe nas. Cele două împreună nu doar transmit date în timp real pentru afișare și analiză imediată pe computere, tablete și telefoane mobile, dar <em><strong>colectează și salvează și date independent de dispozitivele externe pentru încărcare ulterioară.</strong></em> Acest CapnoSensor™ se conectează la CapnoHeadset™ printr-un fir plat, îngust, flexibil și ușor transparent, prin magnet, și este înlocuibil în câteva secunde, dacă este necesar sau dorit.</p>
        <p>Nu există consumabile (de ex. canule), deși puteți înlocui CapnoSensor™ din orice motiv, oricând, de ex. pentru a-l atribui unei anumite persoane. Acest senzor nu necesită calibrare manuală la zero. Apa și particulele nu reprezintă niciodată o problemă. Calibrarea CO₂ nu este necesară; dacă aveți dubii, pur și simplu înlocuiți CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ funcționează pe computere PC și Apple. Modulul său App funcționează pe telefoane mobile (Android și iPhone) și tablete (inclusiv iPad).</p>
        <p>Așa cum este descris în altă parte, CapnoSoftware este modular. Este alcătuit din aplicații <strong className="text-brand">MODUL</strong> software care formează sistemul de învățare a respirației, <strong className="text-brand">CapnoSystem</strong>, pe care utilizatorul îl poate personaliza sau achiziționa în configurații recomandate, în funcție de preferință.</p>
        <p>Include multe ecrane de feedback în timp real pentru fiziologia respirației, inclusiv PCO₂ brut, grafică capnogramă, CO₂ la sfârșitul expirației (PetCO₂), frecvența respiratorie, indicele de capnie (indicele de deficit de CO₂), gâfâieli, pauze respiratorii și respirații întrerupte.</p>
        <p><em><strong>Gestionează până la șase dispozitive CapnoHeadset™ și HRV independente simultan</strong></em> pentru lucrul în grup (cu modulul Groupwork).</p>
        <p><em><strong>Se conectează automat la dispozitive Bluetooth purtabile de la terți</strong></em> pentru HRV, EMG și SpO₂, apoi afișează, integrează și înregistrează semnalele acestora împreună cu datele de respirație CapnoGO™ live și înregistrate.</p>
        <p><strong>AJUTOR:</strong> Citiți cartea <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), vizionați numeroasele tutoriale video disponibile în software, studiați manualul detaliat, adresați întrebări AI-ului nostru despre funcționarea și caracteristicile software-ului și abonați-vă la serviciul nostru de consultanță live pentru suport software.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoDatabase™ constă din două sisteme cuprinzătoare de bază de date bazate pe cloud, conforme HIPAA (care se exclud reciproc):</p>
        <p><strong>(1) modulul Report de bază, pentru:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>vizualizarea rapoartelor de date</li>
          <li>editarea rapoartelor de date</li>
          <li>descărcarea rapoartelor</li>
          <li>tipărirea rapoartelor de date</li>
        </ul>
        <p><strong>(2) modulul Management cuprinzător, pentru:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>crearea, vizualizarea, descărcarea, compilarea și tipărirea rapoartelor</li>
          <li>gestionarea și urmărirea mai multor Trainer și a Client-ilor acestora</li>
          <li>urmărirea mai multor instrumente și a detaliilor de închiriere</li>
          <li>rapoarte de date pentru lucrul în grup</li>
          <li>completarea, salvarea, încărcarea, descărcarea și tipărirea formularelor de sesiune</li>
          <li>autentificare CLIENT independentă pentru accesul la date, rapoarte și formulare</li>
          <li>autentificare TRAINER independentă pentru accesul la date, rapoarte și formulare</li>
          <li>instrumente pentru analiza offline a datelor și crearea de rapoarte</li>
          <li>numeroase funcții de editare a rapoartelor de date</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Modulul de bază',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Include software pentru PC și Apple și este deja inclus în toate sistemele CapnoSystem.</p>
        <p>Modulul de bază include protocoale de testare a respirației, provocări de sarcini, afișarea semnalului live și a istoricului, instrumente de gestionare a vizualizării, instrumente de gestionare a ecranului, instrumente de gestionare a semnalului, antrenament de tipar respirator, ecrane de antrenament biofeedback, capturarea imaginilor ecranului și graficelor (instantanee), note text în timpul sesiunii live, note audio în timpul sesiunii live, salvarea notelor și instantaneelor într-un folder desktop (independent de înregistrarea datelor), feedback auditiv, feedback verbal, monitorizare în fundal (de ex. în timp ce lucrați la computer), gestionarea pragurilor de semnal, adnotare grafică live, integrarea senzorilor SpO₂ Bluetooth de la terți, crearea de intrări de date multiple în cadrul sesiunilor înregistrate și numeroase funcții de afișare și vizualizare precum înghețarea semnalului, axa X în timp absolut vs. timp de ceas, ajustarea dimensiunii fontului și comutarea între PetCO₂ și PaCO₂ estimat.</p>
      </div>
    ),
  },
  13: {
    title: 'Modulul de caracteristici avansate',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Include multe funcții utile, inclusiv conectarea (tethering) cu alți utilizatori.</p>
        <p>Pe lângă caracteristicile standard ale Modulului de bază, Modulul de caracteristici avansate oferă multe funcții software suplimentare, inclusiv adăugarea de grafice de istoric asociate la ecranele de semnal live (de ex. respirații pe minut și indicele de capnie), suprapunerea mai multor semnale pe același grafic (de ex. PCO₂ cu HRV), biofeedback PetCO₂ arterial estimat (PaCO₂), opțiuni alternative de biofeedback vizual (schimbarea culorii semnalului și a fundalului), crearea/salvarea secvențelor automate de sarcini (de ex. valoare de bază, factor de stres, recuperare), afișaje digitale multiple ale mediilor sau medianelor peste graficele live (Linia de nume), prezentare digitală a valorilor de semnal asociate peste graficele live (Linia corolar), o opțiune "ștergere ecran", unități alternative de măsurare a semnalului (mmHg, kPa, %), poziționarea axei Y (partea stângă sau dreaptă a graficului), prezentarea liniei de grilă pe grafic (DA/NU), opțiuni de afișare a semnalului (de ex. linii, bare), atribuirea culorii semnalului, control de ascundere a semnalului (PORNIT, OPRIT), opțiuni de afișare a pragului (de ex. culoare și fundal), salvarea opțiunilor implicite alternative pentru ecranul de pornire, <strong>și conectarea (tethering) cu alți proprietari de CapnoGO™</strong>, adică salvarea datelor care provin de la instrumentele clienților în conturile cloud ale practicianului.</p>
        <p className="italic font-semibold">Tethering înseamnă conectarea CapnoGO™-ului dvs. la CapnoGO™-ul altei persoane. Necesită modulul Clients.</p>
      </div>
    ),
  },
  14: {
    title: 'Modulul telefon mobil',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Practicați CapnoLearning din mers.</p>
        <p>Există mulți utilizatori care preferă să lucreze pe tabletele și telefoanele lor mobile în locul computerelor. Lucrul la computer poate fi, de asemenea, impracticabil sau chiar imposibil. Aplicația pentru telefon mobil funcționează atât pe Android, cât și pe iPhone și poate fi descărcată din Apple App Store sau Play Store. Datele sunt salvate în modulul Report sau în modulul Management.</p>
        <p>Monitorizarea în timp real, biofeedback-ul și înregistrarea datelor în Modulul telefon mobil includ PCO₂ brut (capnogramă), PetCO₂, indicele de capnie, respirații pe minut și fiziologia SpO₂ și HRV de la terți <b>(numai cu modulul HRV)</b>.
        </p>
        <p>
           Funcțiile aplicației includ antrenament de tipar respirator, protocoale de testare (de ex. frecvențe respiratorii), opțiuni de provocare a sarcinilor, note text și audio, înregistrarea ecranului (instantanee), controale de semnal și prag (de ex. funcția de înghețare), setări de feedback verbal, citiri digitale (de ex. SpO₂), selecția Client și Trainer (numai cu modulele Clients și Trainers), și funcția de încărcare a datelor de pe CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Modulul Clients',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Colectați date despre clienți, note text, note audio și instantanee. Creați rapoarte.</p>
        <p>Practicienii care oferă servicii de evaluare și învățare a respirației vor dori în mod necesar să colecteze date de sesiune și să genereze rapoarte de sesiune pentru clienți specifici, sau pentru alți utilizatori — familie, prieteni și colegi. Acest modul oferă această capacitate. Fără el, puteți înregistra date și salva informații doar sub un singur nume (Self).</p>
        <p>Puteți crea și edita profiluri Client și salva date brute, note de sesiune, capturi de ecran și note audio în modulul Report CapnoDatabase™. Puteți selecta un Client existent sau crea unul nou, atât înainte de a intra în ecranele live, cât și după. De asemenea, puteți alege să oferiți Client-ului dvs. propria autentificare unică în baza de date pentru a-și vedea propriile date și rapoarte.</p>
      </div>
    ),
  },
  16: {
    title: 'Modulul E-sport',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Urmăriți respirația (CO₂) în momentele de eșec și succes în timpul jocului. Înregistrați timpul de reacție, timpul de atenție și acuratețea.</p>
        <p>Modulul integrează CapnoLearning® cu jocurile profesionale de e-sport, inclusiv <em>League of Legends</em>, <em>Counter-Strike 2</em> și <em>Dota 2</em>. Modulul urmărește CO₂ în timp real în timp ce jucați și identifică obiceiurile respiratorii declanșate de evenimente specifice, de ex. pierderea de puncte, care compromit grav respirația — hiperventilația care duce la hipocapnie.</p>
        <p>Mai exact, măsoară efectele hipocapniei asupra timpului de reacție, timpului de atenție și acurateței în punctele critice ale jocurilor. Apoi oferă jucătorilor instrumente și exerciții automate pentru a învăța să deconecteze obiceiurile disfuncționale, să dezactiveze declanșatorii de obiceiuri și să stabilească noi obiceiuri care optimizează respirația și îmbunătățesc performanța.</p>
        <p>Pe lângă măsurătorile de performanță enumerate mai sus, poate îmbunătăți și memoria pe termen scurt și luarea deciziilor strategice, precum și reduce anxietatea de performanță și alte emoții compromițătoare, de ex. furia declanșată de hipocapnie.</p>
        <p className="font-semibold italic text-gray-600">NOTĂ: Sistemul CapnoGO™ E-sport include, de asemenea, o versiune blocată a Modulului de bază; utilizarea modulelor suplimentare necesită achiziționarea versiunii deblocate a Modulului de bază (250,00 $).</p>
      </div>
    ),
  },
  17: {
    title: 'Modulul Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Lucrați simultan cu până la șase instrumente CapnoGO, inclusiv HRV, într-un mediu de tip workshop.</p>
        <p>Mulți practicieni lucrează cu clienți în medii de grup. În unele grupuri, membrii își împărtășesc fiziologia respiratorie personală unul cu celălalt, unde pot învăța unul de la celălalt sub îndrumarea unui practician, de ex. femeile însărcinate. În alte grupuri, practicienii monitorizează fiziologia membrilor în timp ce se confruntă cu aceeași provocare sau efectuează aceeași activitate, de ex. paramedicii și sportivii. Acest modul permite observarea live a comportamentului respirator și HRV pentru până la șase persoane simultan. Rapoarte unice de lucru în grup, atât digitale, cât și grafice, sunt apoi disponibile în CapnoDatabase™ (modulul Management).</p>
        <p className="italic font-semibold">Acest modul necesită modulele Clients și Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Modulul HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Conectați CapnoSoftware și Modulul telefon mobil la un dispozitiv HRV de la terți. Integrați HRV live cu fiziologia respiratorie live și rapoartele de date.</p>
        <p>Oameni din întreaga lume practică antrenamentul HRV, unde antrenamentul respirator este o parte importantă, pentru gestionarea stresului și a emoțiilor. Modulul HRV importă date ECG sau PPG de la producători terți de senzori Bluetooth, de ex. centura Polar (disponibilă pe Amazon), și extinde capacitatea CapnoSoftware™ pentru a include antrenament complet de biofeedback HRV în combinație cu CapnoLearning®.</p>
        <p>Integrează aplicații personale și profesionale ale antrenamentului HRV cu monitorizarea PCO₂ pe computere, tablete și telefoane mobile. Graficele includ frecvența cardiacă bătaie cu bătaie în timp real, amplitudinea aritmiei sinusale respiratorii (RSA), istoricul semnalului (transmisie live a mediilor sau medianelor), timpii intervalelor R-R (tahogramă), grafică FFT (analiză spectrală), benzi de frecvență individuale (VLF, LF și HF) și indici de activare, tonus parasimpatic și rezervă parasimpatică.</p>
        <p>Ecranele includ mai multe grafice ale acestor aceleași semnale împreună cu fiziologia respiratorie, de ex. PCO₂ brut și PetCO₂. Aplicația Modulului telefon mobil oferă o versiune simplificată a celor de mai sus.</p>
        <p className="italic font-semibold">Acest modul necesită dispozitive Bluetooth HRV de la terți, de ex. centura Polar (H9 și H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Modulul Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Oferă funcții cuprinzătoare de gestionare a practicii pentru furnizarea serviciilor de respirație.</p>
        <p>Modulul Management înlocuiește modulul Reports și oferă, în combinație cu modulele Client, Trainer și Groupwork, gestionarea cuprinzătoare a persoanelor, activităților și datelor, inclusiv clienți, sesiuni, mai mulți antrenori, mai multe instrumente, lucru în grup, urmărire pe teren, închirierea instrumentelor, conectare (tethering) la instrumente independente, formulare și finalizarea acestora, compilarea automată a rapoartelor și teme.</p>
        <p>Antrenorii colegi au propriile autentificări și își pot urmări proprii clienți, care se pot conecta și ei și pot vedea propriile date de sesiune, rapoartele practicianului și formularele completate. ADMIN (proprietarul) poate urmări toți antrenorii, instrumentele, clienții și sesiunile. Acest modul este disponibil atât din CapnoSoftware™ pentru computer, cât și din aplicația pentru telefon mobil.</p>
        <p>Există numeroase rapoarte de sesiune preconfigurate din care se poate alege, atât individuale, cât și bazate pe grup, care pot fi reconfigurate și salvate. Practicienii pot selecta înregistrări specifice și le pot compila automat într-un singur raport cuprinzător, de ex. note de sesiune și raport, instantanee de sesiune și raport, formulare completate, date numerice, grafice și adnotări.</p>
        <p>Instrumentele de creare a rapoartelor cloud CapnoDatabase™ <strong>pot fi UTILIZATE ȘI pentru a crea același tip de rapoarte cu date care se află offline pe un computer</strong> în loc de contul dvs. cloud.</p>
      </div>
    ),
  },
  20: {
    title: 'Modulul muscular (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integrați CapnoSoftware cu un senzor EMG Bluetooth de la terți. Observați activitatea musculară live în timpul CapnoLearning.</p>
        <p>Majoritatea practicienilor de biofeedback includ antrenament de biofeedback muscular (EMG, electromiografic) în timp ce efectuează biofeedback respirator cu clienții lor. Acest modul importă până la patru semnale EMG simultan de la producători terți de senzori EMG Bluetooth.</p>
        <p>Modulul extinde capacitatea CapnoSoftware™ pentru a include antrenament de biofeedback EMG multicanal în combinație cu fiziologia respiratorie furnizată de CapnoGO™ și fiziologia HRV furnizată de modulul HRV (dacă există). Oferă ecrane de feedback EMG multigrafic, grafice de istoric EMG și grafice de antrenament EMG stânga-dreapta. Modulul extinde de asemenea CapnoDatabase™ pentru a include rapoarte de date EMG în combinație cu fiziologia respiratorie (și HRV, dacă există).</p>
        <p className="italic font-semibold">Senzorii EMG trebuie achiziționați direct de la producător, de ex. ANR la <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Modulul Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Exercițiile practice din cartea CapnoLearning sunt automatizate pentru învățare personală și temele clienților.</p>
        <p>Cartea <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) descrie 14 exerciții practice (practicums) atât pentru autoevaluare, cât și pentru evaluarea de către client a obiceiurilor respiratorii, și pentru CapnoLearning®. Modulul Practicums aduce versiuni automatizate ale tuturor celor 14 exerciții practice în CapnoSoftware™ împreună cu instrucțiuni automate pas cu pas și chestionare post-exercițiu. Pe măsură ce sunt colectate date atât din exerciții, cât și din chestionare pe parcursul sesiunilor repetate, progresul (sau lipsa acestuia) este prezentat atât în format digital, cât și grafic.</p>
        <p>Rapoartele pot fi accesate atât în software-ul de computer în sine, cât și în modulele Report și Management ale CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Modulul Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Oferă rapoarte PDF pentru toate sistemele CapnoSystem. Dacă există, modulul Management înlocuiește modulul Reports.</p>
        <p>Modulul Reports include rapoarte preconfigurate care pot fi personalizate, salvate ca fișiere PDF și tipărite; acces la note de sesiune, note audio, instantanee și înregistrări Zoom; multe controale de grafic (de ex. adnotare, derulare, zoom), vizualizarea și tipărirea tabelelor de date numerice, legarea graficelor, vizualizarea mai multor intrări de date în cadrul sesiunilor specifice și redarea semnalului live; și realizarea de note de raport și instantanee ale datelor înregistrate pentru a fi incluse în rapoartele PDF. Acest modul este disponibil atât din CapnoSoftware™ pentru computer, cât și din aplicația pentru telefon mobil.</p>
      </div>
    ),
  },
  23: {
    title: 'Modulul Trainers',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Conectează practicienii și clienții lor, care devin parte a CapnoSystem-ului dvs.</p>
        <p>Mulți practicieni lucrează cu colegi din aceeași organizație, care pot utiliza același instrument CapnoGO™ sau instrumente suplimentare deținute de aceeași organizație.</p>
        <p>Acest modul oferă mai multor practicieni (Trainer) propria autentificare la același cont ADMIN (proprietar) pentru a lucra cu proprii clienți. Acest lucru permite urmărirea și revizuirea muncii practicienilor colegi (antrenori) cu clienții lor, așa cum poate fi solicitat/dorit de ADMIN.</p>
        <p className="italic font-semibold">Modulul Trainers necesită atât modulul Clients, cât și modulul Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pentru oricine este interesat de propria respirație<br />conștientizarea de sine respiratorie, autoexplorare și autoreglare</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDE:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ cu un CapnoSensor™</li>
            <li>CapnoSoftware™, Modulul Computer (software Apple și/sau PC)</li>
            <li>CapnoDatabase™, modulul Report (cu cont cloud)</li>
            <li>Un an de abonament software și cloud gratuit</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preț: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Abonament anual software și cloud: 60,00 $ (primul an gratuit)</p>
          <p className="text-gray-500 text-xs">(revizuiri, actualizări, cont cloud)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sport',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pentru jucători profesioniști și serioși<br />Îmbunătățirea performanței — fizică, cognitivă și emoțională</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDE:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ cu un CapnoSensor™</li>
            <li>CapnoSoftware™, modulul de aplicație E-sport (software Apple și/sau PC)</li>
            <li>CapnoDatabase™, modulul Report (cont cloud)</li>
            <li>Un an de abonament software și cloud gratuit</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">NOTĂ: Clienții CapnoGO™ E-sport care achiziționează module suplimentare trebuie să achiziționeze și Modulul de bază deblocat.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preț: 995,00 $</p> */}
          <p className="text-gray-500 text-xs">Abonament anual software și cloud: 60,00 $ (primul an gratuit)</p>
          <p className="text-gray-500 text-xs">(revizuiri, actualizări, cont cloud)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'Sistemul CapnoGO™ Advanced',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pentru practicieni independenți care oferă<br />servicii de învățare a respirației clienților lor</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDE:</p>
          <p>CapnoGO Basic cu</p>
          <p className="font-bold italic mt-1">Patru module suplimentare</p>
          <ul className="space-y-1 mt-1">
            <li>Modulul de caracteristici avansate (gratuit)</li>
            <li>Modulul telefon mobil</li>
            <li>Modulul Clients</li>
            <li>Modulul Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preț: 1.745,00 $</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'Sistemul CapnoGO™ Professional',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pentru afaceri care oferă servicii de învățare a respirației,<br />gestionând în același timp oameni, activități și tehnologie</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDE:</p>
          <p>CapnoGO Basic cu</p>
          <p className="font-bold italic mt-1">ȘAPTE module suplimentare cu servicii suplimentare</p>
          <ul className="space-y-1 mt-1">
            <li>Modulul de caracteristici avansate (gratuit)</li>
            <li>Modulul telefon mobil</li>
            <li>Modulul Clients</li>
            <li>Modulul HRV</li>
            <li>Modulul Practicums</li>
            <li>Modulul Management (bază de date)</li>
            <li>Modulul Trainers</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Garanție extinsă (doi ani, inclusiv deteriorare accidentală)</li>
            <li>Un an de Live Tech Support gratuit - patru programări (195,00 $ ulterior)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preț: 2.495,00 $</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Care CapnoSystem™ — Advanced sau Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSystem™ Professional este pentru practicieni, antrenori și consultanți care oferă servicii de respirație ca parte integrantă a afacerii lor, de ex. consultanță de performanță. Dacă <strong>oricâte</strong> dintre următoarele caracteristici/funcții sunt adevărate pentru dvs., vă recomandăm CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'Un sistem cuprinzător pentru gestionarea serviciilor de respirație ni se pare ideal.',
            'Plănuim să folosim mai multe instrumente în afacerea noastră, de ex. într-o sală de fitness.',
            'Mai mult de un practician va utiliza CapnoGO™.',
            'Plănuim să colectăm date pe teren, nu doar la fața locului.',
            'Clienții vor avea nevoie de propria lor autentificare pentru a-și vedea datele și rapoartele.',
            'Planificăm să închiriem instrumente CapnoGO™ clienților.',
            'Personalizarea și compilarea automată a rapoartelor de date sunt importante pentru noi.',
            'Este important pentru noi să putem crea rapoarte de date offline, nu doar în cloud.',
            'Un formular de interviu integrat pentru clienți și antrenori ne-ar fi util.',
            'Utilizăm CapnoGO™ în scopuri de cercetare.',
            'Munca multimodală, adică EMG și HRV, este fundamentală pentru serviciul nostru.',
            'Lucrul în grup cu mai mulți clienți și instrumente se potrivește modelului nostru de servicii.',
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
    title: 'Sistemul CapnoGO™ Group',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">pentru observarea simultană a fiziologiei respiratorii<br />la mai mulți jucători în timpul interacțiunii de grup</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDE:</p>
          <p>CapnoGO Basic cu</p>
          <p className="font-bold italic mt-1">Patru module suplimentare</p>
          <ul className="space-y-1 mt-1">
            <li>Modulul de caracteristici avansate (gratuit)</li>
            <li>Modulul Clients</li>
            <li>Modulul Group</li>
            <li>Modulul Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Preț: 1.745,00 $, per CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">per CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 până la 6 instrumente CapnoGO</p>
          <p className="text-gray-500 text-xs">2 până la 6 senzori Bluetooth HRV (cu modulul HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'Despre CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSensor este un microsenzor de unică folosință. Dacă instrumentul dvs. nu este calibrat sau semnalul CO₂ nu citește corect, aruncați senzorul și înlocuiți-l cu altul.</p>
        <p><strong>Utilizare personală:</strong> Puteți utiliza un senzor pe termen nelimitat pentru uz personal. Puteți curăța senzorul cu alcool izopropilic 70%. Utilizați o sticlă cu pulverizator pentru aceasta. Urmați instrucțiunile furnizate cu CapnoSensor™.</p>
        <p><strong>Utilizare profesională:</strong> Atribuiți un CapnoSensor™ unui client. Asigurați-vă că înțelege că este doar pentru propria sa utilizare. Includeți costul în onorariul dvs. sau facturați-l separat. Oferiți-l sau vindeți-l clientului dvs. Scrieți-i numele pe punga furnizată cu CapnoSensor™. Îl puteți utiliza pe termen nelimitat cu același client. NU utilizați același CapnoSensor™ cu mai mulți clienți.</p>
        {/* <p className="font-semibold text-brand">Puteți achiziționa pachete de cinci CapnoSensor™ pentru 295,00 $.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Instrumente suplimentare',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Modulele de aplicație sunt componente ale unor instrumente specifice. La achiziționare, sunt atribuite unor CapnoHeadset™ specifice. Fiecare instrument necesită propria sa configurație de module.</p>
        <p><em><strong>Dacă decideți să achiziționați instrumente suplimentare</strong></em>, puteți alege să configurați conturi <strong>INDEPENDENTE</strong> pentru fiecare dintre ele <strong>SAU</strong> să le includeți în <strong>ACELAȘI</strong> cont. Dacă se află în același cont, datele tuturor sunt gestionate împreună cu aceleași date de conectare. Pentru a configura mai multe sisteme în același cont, configurați fiecare instrument CapnoGO cu cel puțin aceste trei module: Caracteristici avansate, Clients și Management.</p>
        <p>Dacă adăugați modulul HRV la un sistem CapnoGO, de exemplu, dar nu la altul, munca HRV va fi posibilă numai atunci când se utilizează acel instrument. De exemplu, conectarea a două instrumente CapnoGO™ configurate ca sisteme Advanced necesită achiziționarea a două module Management, câte unul pentru fiecare sistem Advanced.</p>
      </div>
    ),
  },
  33: {
    title: 'Abonamente anuale',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Abonament software și cloud: 60,00 $</p>
          <p className="italic mb-2">Include următoarele servicii:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Suport AI</li>
            <li>Actualizări software</li>
            <li>Revizuiri software</li>
            <li>Cont bază de date cloud</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Tech Support: 195,00 $</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Suport software și aplicație live, programat</li>
            <li>Include patru programări</li>
            <li className="text-red-600 font-medium">Acest serviciu NU include consultanță respiratorie.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Garanție extinsă',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">ACTUALIZĂRI</p>
          <ul className="space-y-1">
            <li>Actualizare de la Basic la Advanced: 750,00 $</li>
            <li>Actualizare de la Basic la Professional: 1.500 $</li>
            <li>Actualizare de la Advanced la Professional: 750,00 $</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Pachet de cinci: 295,00 $ (59,00 $ bucata)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">GARANȚIE EXTINSĂ</p> */}
          <ul className="space-y-1">
            <li>Trebuie achiziționată împreună cu CapnoGO™</li>
            <li>Doi ani, 145,00 $</li>
            <li>Deteriorare accidentală</li>
            <li>Nu include CapnoSensor™ de unică folosință</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default ro
