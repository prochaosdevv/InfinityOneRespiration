import type { ContentBlocksData } from './types'

// Romanian translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/ro.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const ro: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Brevet în curs de înregistrare</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> este un dispozitiv de wellness
        pentru predare, învățare, ghidare și explorare a comportamentului respirator dintr-o
        perspectivă fiziologică și comportamentală.
      </p>
      <p>
        CapnoGO reunește fiziologia respirației, tehnologia CO₂ și știința comportamentală
        pentru a-i ajuta pe utilizatori să învețe comportamente și obiceiuri respiratorii care
        optimizează respirația și performanța.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> este o tehnologie pentru
        identificarea, modificarea, deconectarea și învățarea obiceiurilor respiratorii care
        afectează direct reglarea dioxidului de carbon (CO₂); adică{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> este o cască electronică de wellness
        care, împreună cu CapnoSensor™, CapnoSoftware™ și CapnoDatabase™, oferă feedback în
        timp real pentru a învăța autoreglarea CO₂ și optimizarea respirației.
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong> face mult mai mult decât să
        ofere informații interesante și importante despre respirația dvs.; oferă soluții
        comportamentale în timp real pentru optimizarea respirației.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Aplicații</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO poate ajuta pe oricine</strong> are un
        interes serios pentru știința respirației dintr-o perspectivă fiziologică și de
        performanță, atât utilizatori profesioniști, cât și personali. CapnoGO™ este conceput
        pentru a-i ajuta pe cei cu deficite și simptome cauzate de o respirație compromisă
        comportamental să învețe obiceiuri respiratorii care îmbunătățesc sănătatea și
        optimizează performanța.
      </p>
      <p>
        <strong className="italic text-gray-900">Aplicațiile profesionale ale CapnoGO</strong>,
        unde practicienii consiliază clienți, sunt relevante pentru antrenori sportivi,
        antrenori corporativi, consilieri, paramedici, antrenori de fitness, educatori pentru
        sănătate, cadre medicale, furnizori de servicii sociale, profesioniști în sănătatea
        mintală, consultanți de performanță, antrenori personali, specialiști în autoajutorare
        (de ex. yoga, meditație) și profesori.
      </p>
      <p>
        <strong className="italic text-gray-900">Aplicațiile personale ale CapnoGO</strong>,
        unde utilizatorii își explorează propria respirație, sunt relevante pentru oricine este
        interesat să identifice și să învețe despre comportamente, obiceiuri și tipare
        respiratorii care afectează sănătatea și performanța personală, inclusiv deficite și
        simptome specifice (de ex. deficit de atenție în timpul testelor).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> sunt sisteme de
        învățare a respirației. Constau dintr-un CapnoHeadset™, un CapnoSensor™, CapnoSoftware™
        și CapnoDatabase™, care împreună oferă utilizatorilor programe CapnoLearning cuprinzătoare
        pentru a învăța autoreglarea CO₂ pentru optimizarea respirației și performanței.
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, împreună cu{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>-ul electronic,{' '}
        <span className="text-red-600">oferă</span> o tehnologie inovatoare revoluționară
        (brevet în curs de înregistrare) care poate fi purtată oriunde, oricând, pentru a învăța
        autoreglarea respiratorie, inclusiv observarea CO₂, biofeedback și înregistrarea datelor
        (de ex. în timpul activității sportive).
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> este modular.
        Constă din 10 module de aplicație specifice, CapnoModules™, pentru utilizare pe
        computere PC și Apple, tablete și telefoane mobile. Utilizatorii pot configura sau
        personaliza CapnoSystem unice în funcție de cerințele lor sau pot achiziționa Systems
        recomandate: <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (utilizatori
        personali), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (jucători),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (practicieni
        independenți), Professional (firme) și{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (lideri de workshop-uri).
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>, cu cele două module cloud ale
        sale, constă din două aplicații de analiză a datelor conforme HIPAA (modulele Reports și
        Management) pentru crearea, editarea și gestionarea rapoartelor despre respirație și
        fiziologia asociată.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> arată grozav.
        Este un dispozitiv de învățare pentru performanță care arată și funcționează ca atare.
        Este ușor (28 g) și confortabil. Se așază pe urechi și înconjoară partea din spate a
        capului.
      </p>
      <p>
        Se conectează la{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong>-ul său detașabil
        fără bătăi de cap (un microsenzor de CO₂ cu microelectronică) care se prinde confortabil
        pe nas. Cele două împreună transmit date în timp real pentru afișare și analiză
        imediată pe computere, tablete și telefoane mobile, și colectează și salvează și date
        independent de dispozitivele externe pentru încărcare ulterioară. Acest CapnoSensor™
        se conectează la CapnoHeadset™ printr-un fir plat, îngust, flexibil și ușor transparent,
        prin magnet, și este înlocuibil în câteva secunde, dacă este necesar sau dorit.
      </p>
      <p>
        Nu există consumabile (de ex. canule), deși puteți înlocui CapnoSensor™ din orice motiv,
        oricând, de ex. pentru a-l atribui unei anumite persoane. Acest senzor nu necesită
        calibrare manuală la zero. Apa și particulele nu reprezintă niciodată o problemă.
        Calibrarea CO₂ nu este necesară; dacă aveți dubii, pur și simplu înlocuiți CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor este un microsenzor de unică folosință. Dacă instrumentul dvs. nu este
        calibrat sau semnalul CO₂ nu citește corect, aruncați senzorul și înlocuiți-l cu altul.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Utilizare personală</h4>
          <p className="text-sm text-gray-700">
            Puteți utiliza un senzor pe termen nelimitat pentru uz personal. Puteți curăța
            senzorul cu alcool izopropilic 70%. Utilizați o sticlă cu pulverizator pentru
            aceasta. Urmați instrucțiunile furnizate cu CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Utilizare profesională</h4>
          <p className="text-sm text-gray-700">
            Atribuiți un CapnoSensor™ unui client. Asigurați-vă că înțelege că este doar pentru
            propria sa utilizare. Includeți costul în onorariul dvs. sau facturați-l separat.
            Oferiți-l sau vindeți-l clientului dvs. Scrieți-i numele pe punga furnizată cu
            CapnoSensor™. Îl puteți utiliza pe termen nelimitat cu același client. NU utilizați
            același CapnoSensor™ cu mai mulți clienți.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Puteți achiziționa pachete de cinci CapnoSensor™ pentru 295,00 $.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> funcționează pe computere
          PC și Apple. Modulul său App funcționează pe telefoane mobile (Android și iPhone) și
          tablete (inclusiv iPad).
        </p>
        <p>
          Așa cum este descris în altă parte, CapnoSoftware este modular. Este alcătuit din{' '}
          <strong className="italic text-[rgb(77,0,77)]">Module</strong> software care formează
          sistemul de învățare a respirației,{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>, pe care
          utilizatorul îl poate personaliza sau achiziționa în configurații recomandate, în
          funcție de preferință.
        </p>
        <p>
          Include multe ecrane de feedback în timp real pentru fiziologia respirației, inclusiv
          PCO₂ brut, grafică capnogramă, CO₂ la sfârșitul expirației (PetCO₂), frecvența
          respiratorie, indicele de capnie (indicele de deficit de CO₂), gâfâieli, pauze
          respiratorii și respirații întrerupte.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Gestionează până la șase dispozitive CapnoHeadsets™ și HRV independente simultan
          </strong>{' '}
          pentru lucrul în grup (cu modulul Groupwork).{' '}
          <strong className="italic text-gray-900">
            Se conectează automat la dispozitive Bluetooth purtabile de la terți pentru HRV,
            EMG și SpO₂,
          </strong>{' '}
          apoi afișează, integrează și înregistrează semnalele acestora împreună cu datele de
          respirație CapnoGO™ live și înregistrate.
        </p>
        <p>
          <strong className="text-gray-900">AJUTOR:</strong> Citiți cartea{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), vizionați
          numeroasele tutoriale video disponibile în software, studiați manualul detaliat,
          adresați întrebări AI-ului nostru despre funcționarea și caracteristicile
          software-ului și abonați-vă la serviciul nostru de consultanță live pentru suport
          software.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong> constă din două sisteme
        cuprinzătoare de bază de date bazate pe cloud, conforme HIPAA (care se exclud
        reciproc):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Modulul <span className="text-[rgb(77,0,77)]">Report</span> de bază, pentru:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• vizualizarea rapoartelor de date;</li>
            <li>• editarea rapoartelor de date;</li>
            <li>• descărcarea rapoartelor; și</li>
            <li>• tipărirea rapoartelor de date.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Modulul <span className="text-[rgb(77,0,77)]">Management</span> cuprinzător, pentru:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• crearea, vizualizarea, descărcarea, compilarea și tipărirea rapoartelor;</li>
            <li>• gestionarea și urmărirea mai multor Trainer și a Client-ilor acestora;</li>
            <li>• urmărirea mai multor instrumente și a detaliilor de închiriere;</li>
            <li>• rapoarte de date pentru lucrul în grup;</li>
            <li>• completarea, salvarea, încărcarea, descărcarea și tipărirea formularelor de sesiune;</li>
            <li>• autentificare CLIENT independentă pentru accesul la date, rapoarte și formulare;</li>
            <li>• autentificare TRAINER independentă pentru accesul la date, rapoarte și formulare;</li>
            <li>• instrumente pentru analiza offline a datelor și crearea de rapoarte; și</li>
            <li>• numeroase funcții de editare a rapoartelor de date.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Opțiuni CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Configurații de bază</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              pentru oricine este interesat de propria respirație — conștientizarea de sine
              respiratorie, autoexplorare și autoreglare
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sport</p>
            <p className="text-sm">
              pentru jucători profesioniști și serioși — îmbunătățirea performanței: fizică,
              cognitivă și emoțională
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">CapnoSystem recomandate</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">Sistemul CapnoGO™ Advanced</p>
            <p className="text-sm">pentru practicieni independenți care oferă servicii de învățare a respirației clienților lor</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Sistemul CapnoGO™ Professional</p>
            <p className="text-sm">
              pentru afaceri care oferă servicii de învățare a respirației, gestionând în
              același timp oameni, activități și tehnologie
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Sistemul CapnoGO™ Group (2 până la 6 instrumente)</p>
            <p className="text-sm">
              pentru observarea simultană a fiziologiei respiratorii la mai mulți jucători în
              timpul interacțiunii de grup
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Notă:</strong> Puteți adăuga Module la oricare dintre aceste sisteme oricând, de
        ex. Modulul muscular (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced sau Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional este pentru practicieni, antrenori și consultanți care oferă
        servicii de respirație ca parte integrantă a afacerii lor, de ex. consultanță de
        performanță. Dacă oricâte dintre următoarele caracteristici/funcții sunt adevărate
        pentru dvs., vă recomandăm CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <div key={item} className="flex items-start">
            <span className="text-black font-bold mr-3">→</span>
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  ),

  instruments: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Instrumente suplimentare</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Modulele de aplicație sunt componente ale unor instrumente specifice. La achiziționare,
        sunt atribuite unor CapnoHeadsets™ specifice. Fiecare instrument necesită propria sa
        configurație de module.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Dacă decideți să achiziționați instrumente suplimentare</strong>,
        puteți alege să configurați conturi <strong>INDEPENDENTE</strong> pentru fiecare dintre
        ele <strong>SAU</strong> să le includeți în <strong>ACELAȘI</strong> cont. Dacă se află
        în același cont, datele tuturor sunt gestionate împreună cu aceleași date de conectare.
        Pentru a configura mai multe sisteme în același cont, configurați fiecare instrument
        CapnoGO cu cel puțin aceste trei module:{' '}
        <strong className="italic">Caracteristici avansate, Clients și Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Dacă adăugați modulul HRV la un sistem CapnoGO, de exemplu, dar nu la altul, munca HRV
        va fi posibilă numai atunci când se utilizează acel instrument. De exemplu, conectarea a
        două instrumente CapnoGO™ configurate ca sisteme Advanced necesită achiziționarea a două
        module Management, câte unul pentru fiecare sistem Advanced.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Produse</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sport:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>

      <p className="font-bold italic mt-6">CapnoSystem™ preconfigurate recomandate:</p>
      <p>Achiziționarea unui System include gratuit Modulul de caracteristici avansate.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Sistem Advanced:{' '}
          <strong className="text-black">1.745,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Sistem Professional:{' '}
          <strong className="text-black">2.495,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Sistem Group (2 până la 6 instrumente):{' '}
          <strong className="text-black">1.745 $ fiecare</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Module individuale:</span>{' '}
          <strong className="text-black">250,00 $ fiecare</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> pentru un pachet de
          cinci
        </p>
      </div>

      <div className="mt-6">
        <p>
          Garanție extinsă: <strong className="text-black">145,00 $</strong>
        </p>
        <p>Trebuie achiziționată împreună cu CapnoGO™</p>
        <p>Doi ani, deteriorare accidentală</p>
        <p>Nu include CapnoSensor™ de unică folosință</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Abonamente anuale</h2>

      <p className="font-bold">
        Abonament software și cloud: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Include următoarele servicii:</p>
      <p>Suport AI</p>
      <p>Actualizări software</p>
      <p>Revizuiri software</p>
      <p>Cont bază de date cloud</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Suport software și aplicație live, programat</p>
      <p>Include patru programări</p>
      <p>Acest serviciu NU include consultanță respiratorie.</p>
    </div>
  ),

  'system-detail': {
    price: 'Preț',
    includes: 'Include',
  },

  'products-label': 'Produse',
  'annual-subscriptions-label': 'Abonamente anuale',
}

export default ro
