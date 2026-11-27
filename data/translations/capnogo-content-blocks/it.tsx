import type { ContentBlocksData } from './types'

// Italian translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/it.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const it: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">Il CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Brevetto in corso di registrazione</p>
      </div>
      <p>
        <strong className="text-gray-900">Il CapnoGO™</strong> è un dispositivo di benessere
        per insegnare, apprendere, guidare ed esplorare il comportamento respiratorio da
        prospettive respiratorie e comportamentali.
      </p>
      <p>
        Il CapnoGO unisce fisiologia respiratoria, tecnologia del CO₂ e scienze
        comportamentali per aiutare gli utenti ad apprendere comportamenti e abitudini
        respiratorie che ottimizzano la respirazione e le prestazioni.
      </p>
      <p>
        <strong className="text-gray-900">Il CapnoGO</strong> è una tecnologia per identificare,
        modificare, disattivare e apprendere abitudini respiratorie che influiscono direttamente
        sulla regolazione dell&apos;anidride carbonica (CO₂); ossia il{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">Il CapnoGO</strong> è un auricolare elettronico per il
        benessere che, insieme al CapnoSensor™, al CapnoSoftware™ e al CapnoDatabase™, fornisce
        feedback in tempo reale per imparare ad autoregolare il CO₂ e ottimizzare la
        respirazione.
      </p>
      <p>
        Il <strong className="italic text-gray-900">CapnoGO™</strong> fa molto di più che
        fornire informazioni interessanti e importanti sulla tua respirazione; offre soluzioni
        comportamentali in tempo reale per ottimizzare la respirazione.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Applicazioni</h2>
      <p>
        <strong className="italic text-gray-900">Il CapnoGO può aiutare chiunque</strong> abbia
        un interesse serio nella scienza della respirazione da prospettive respiratorie e
        prestazionali, sia utenti professionali che personali. Il CapnoGO™ è progettato per
        aiutare le persone con carenze e sintomi derivanti da una respirazione compromessa a
        livello comportamentale ad apprendere abitudini respiratorie che migliorino la salute e
        ottimizzino le prestazioni.
      </p>
      <p>
        <strong className="italic text-gray-900">Le applicazioni professionali del CapnoGO</strong>,
        in cui i professionisti si confrontano con i propri client, sono rilevanti per allenatori
        sportivi, formatori aziendali, consulenti, soccorritori, personal trainer, educatori
        della salute, professionisti sanitari, fornitori di servizi umani, professionisti della
        salute mentale, consulenti delle prestazioni, personal trainer, specialisti
        dell&apos;auto-aiuto (ad es. yoga, meditazione) e insegnanti.
      </p>
      <p>
        <strong className="italic text-gray-900">Le applicazioni personali del CapnoGO</strong>,
        in cui gli utenti esplorano la propria respirazione, sono rilevanti per chiunque sia
        interessato a identificare e apprendere comportamenti, abitudini e schemi respiratori
        che influiscono sulla salute e sulle prestazioni personali, incluse carenze e sintomi
        specifici (ad es. deficit di attenzione durante gli esami).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystems™</h2>
      <p>
        I <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong> sono sistemi di
        apprendimento respiratorio. Sono costituiti da un CapnoHeadset™, un CapnoSensor™, il
        CapnoSoftware™ e il CapnoDatabase™, che insieme offrono agli utenti curricula completi
        di CapnoLearning per imparare ad autoregolare il CO₂ e ottimizzare la respirazione e le
        prestazioni.
      </p>
      <p>
        Il <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, insieme al{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong> elettronico,{' '}
        <span className="text-red-600">offre</span> una tecnologia innovativa e pionieristica
        (brevetto in corso di registrazione), indossabile ovunque e in qualsiasi momento, per
        apprendere l&apos;autoregolazione respiratoria, inclusa l&apos;osservazione del CO₂, il
        biofeedback e la registrazione dei dati (ad es. durante l&apos;attività fisica).
      </p>
      <p>
        Il <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> è modulare. È
        composto da 10 moduli applicativi specifici, i CapnoModules™, per l&apos;uso con
        computer PC e Apple, tablet e cellulari. Gli utenti possono configurare o personalizzare
        CapnoSystems unici in base alle proprie esigenze, oppure acquistare i System
        consigliati: <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (utenti
        personali), <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (giocatori),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (professionisti
        individuali), Professional (aziende) e{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (conduttori di workshop).
      </p>
      <p>
        Il <strong className="text-gray-900">CapnoDatabase™,</strong> con i suoi due moduli
        basati su Cloud, è costituito da due applicazioni di analisi dati conformi alla
        normativa HIPAA (i Moduli Reports e Management) per creare, modificare e gestire report
        di dati sulla respirazione e sulla fisiologia correlata.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        Il <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> ha un design
        accattivante. È un dispositivo di apprendimento delle prestazioni che appare e funziona
        come tale. È leggero (28 g) e comodo. Si posiziona sulle orecchie e si avvolge intorno
        alla parte posteriore della testa.
      </p>
      <p>
        Si collega al suo pratico{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (un microsensore di
        CO₂ con microelettronica) che si aggancia comodamente al naso. Insieme, trasmettono dati
        in tempo reale per la visualizzazione e l&apos;analisi immediata su computer, tablet e
        cellulari, e raccolgono e salvano anche i dati indipendentemente da dispositivi esterni
        per il caricamento successivo. Questo CapnoSensor™ si collega al CapnoHeadset™ tramite
        un cavo piatto stretto, flessibile e traslucido con magnete ed è sostituibile, quando
        necessario o desiderato, in pochi secondi.
      </p>
      <p>
        Non ci sono materiali di consumo (ad es. cannule), sebbene sia possibile sostituire i
        CapnoSensors™ per qualsiasi motivo e in qualsiasi momento, ad es. assegnandoli a persone
        specifiche. Questi sensori non richiedono calibrazione manuale dello zero. Acqua e
        particelle non sono mai un problema. La calibrazione della CO₂ non è necessaria; in caso
        di dubbio, sostituire semplicemente il CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Il CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        Il CapnoSensor è un microsensore monouso. Se lo strumento è fuori calibrazione o il
        segnale di CO₂ non legge correttamente, gettare il sensore e sostituirlo con un altro.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Uso personale</h4>
          <p className="text-sm text-gray-700">
            È possibile utilizzare un singolo sensore indefinitamente per uso personale. È
            possibile pulire il sensore con alcol isopropilico al 70%. Utilizzare un flacone
            spray per farlo. Seguire le istruzioni fornite con il CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Uso professionale</h4>
          <p className="text-sm text-gray-700">
            Assegnare un CapnoSensor™ a un client. Assicurarsi che comprenda che è destinato al
            suo uso esclusivo. Includere il costo nella propria tariffa, oppure addebitarlo
            separatamente. Consegnarlo o venderlo al proprio client. Scrivere il suo nome sulla
            busta fornita con il CapnoSensor™. È possibile utilizzarlo indefinitamente con lo
            stesso client. NON utilizzare lo stesso CapnoSensor™ con più client.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        È possibile acquistare confezioni da cinque CapnoSensors™ a $295.00.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> funziona su computer PC e
          Apple. Il suo Modulo App funziona su cellulari (Android e iPhone) e tablet (inclusi
          gli iPad).
        </p>
        <p>
          Come descritto altrove, il CapnoSoftware è modulare. È composto da{' '}
          <strong className="italic text-[rgb(77,0,77)]">Moduli</strong> applicativi software
          che compongono sistemi di apprendimento respiratorio, i{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystems</strong>, che gli utenti
          possono personalizzare o acquistare in configurazioni consigliate in base alle proprie
          preferenze.
        </p>
        <p>
          Include numerose schermate di feedback immediato e in tempo reale sulla fisiologia
          respiratoria, inclusi PCO₂ grezzo, grafico del capnogramma, CO₂ di fine espirazione
          (PetCO₂), frequenza respiratoria, indice di capnia (indice di deficit di CO₂), affanno,
          apnea volontaria e respiri interrotti.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Gestisce fino a sei CapnoHeadsets™ e dispositivi HRV indipendenti contemporaneamente
          </strong>{' '}
          per il lavoro di gruppo (con il Modulo Groupwork).{' '}
          <strong className="italic text-gray-900">
            Si connette automaticamente a dispositivi Bluetooth indossabili di terze parti per
            HRV, EMG e SpO₂,
          </strong>{' '}
          quindi visualizza, integra e registra i loro segnali insieme ai dati respiratori
          CapnoGO™ live e registrati.
        </p>
        <p>
          <strong className="text-gray-900">AIUTO:</strong> Leggi{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), guarda i
          numerosi video tutorial disponibili nel software, studia il manuale dettagliato,
          richiedi alla nostra IA risposte sul funzionamento e sulle funzionalità del software, e
          abbonati ai nostri servizi di supporto software con consulenza dal vivo.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        Il <strong className="text-gray-900">CapnoDatabase™</strong> è costituito da due sistemi
        di database completi, conformi alla normativa HIPAA e basati su Cloud (reciprocamente
        esclusivi):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Il Modulo <span className="text-[rgb(77,0,77)]">Report</span> di base, per:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• visualizzare i report dei dati;</li>
            <li>• modificare i report dei dati;</li>
            <li>• scaricare i report; e</li>
            <li>• stampare i report dei dati.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Il Modulo <span className="text-[rgb(77,0,77)]">Management</span> completo, per:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• creare, visualizzare, scaricare, assemblare e stampare report;</li>
            <li>• gestire e monitorare più Trainer e i loro Client;</li>
            <li>• monitorare più strumenti e dettagli dell&apos;attività di noleggio;</li>
            <li>• report dei dati di lavoro di gruppo;</li>
            <li>• compilare, salvare, caricare, scaricare e stampare i moduli di sessione;</li>
            <li>• login CLIENT indipendente per accedere a dati, report e moduli;</li>
            <li>• login TRAINER indipendente per accedere a dati, report e moduli;</li>
            <li>• strumenti offline di analisi dati e creazione report; e</li>
            <li>• numerose funzionalità di modifica dei report dei dati.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Opzioni CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Configurazioni di base</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              per chiunque sia interessato alla propria respirazione — consapevolezza,
              auto-esplorazione e autoregolazione respiratoria
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              per giocatori professionisti e seri — migliorare le prestazioni: fisiche,
              cognitive ed emotive
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">CapnoSystems consigliati</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistema Avanzato</p>
            <p className="text-sm">per professionisti individuali che offrono servizi di apprendimento respiratorio ai client</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistema Professionale</p>
            <p className="text-sm">
              per aziende che offrono servizi di apprendimento respiratorio, gestendo persone,
              attività e tecnologia
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Sistema di Gruppo (da 2 a 6 strumenti)</p>
            <p className="text-sm">
              per l&apos;osservazione simultanea della fisiologia respiratoria in più giocatori
              durante interazioni di gruppo
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Nota:</strong> È possibile aggiungere Moduli a uno qualsiasi di questi sistemi
        in qualsiasi momento, ad es. il Modulo Muscoli (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Avanzato o Professionale</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        Il CapnoSystem™ Professional è destinato a professionisti, trainer e consulenti che
        forniscono servizi respiratori come parte integrante della propria attività, ad es.
        consulenza sulle prestazioni. Se un numero qualsiasi delle seguenti
        caratteristiche/funzioni ti sembra vero, ti consigliamo un CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Un sistema completo per gestire i servizi respiratori ci sembra l’ideale.',
          'Prevediamo di utilizzare più strumenti nella nostra attività, ad es. in un centro fitness.',
          'Più di un professionista utilizzerà il CapnoGO™.',
          'Prevediamo di raccogliere dati sul campo, non solo in sede.',
          'I client avranno bisogno di un proprio login per vedere i propri dati e report.',
          'Prevediamo di noleggiare strumenti CapnoGO™ ai client.',
          'Personalizzare e automatizzare i report dei dati è importante per noi.',
          'È essenziale poter creare report dei dati offline, non solo nel Cloud.',
          'Moduli di intervista integrati per client e trainer ci sarebbero utili.',
          'Utilizzeremo il CapnoGO™ per scopi di ricerca.',
          'Il lavoro multimodale, cioè EMG e HRV, è basilare per i nostri servizi.',
          'Il lavoro di gruppo con più client e strumenti si adatta al nostro modello di servizio.',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Strumenti Multipli</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        I Moduli Applicativi sono componenti di strumenti specifici. Una volta acquistati, sono
        assegnati a specifici CapnoHeadsets™. Ogni strumento richiede la propria configurazione
        di Moduli.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Se decidi di acquistare strumenti aggiuntivi</strong>, puoi
        scegliere di impostare account <strong>INDIPENDENTI</strong> per ciascuno di essi{' '}
        <strong>OPPURE</strong> includerli nello <strong>STESSO</strong> account. Se li includi
        nello stesso account, i dati di tutti loro vengono gestiti insieme con le stesse
        credenziali di login. Per configurare più sistemi all&apos;interno dello stesso account,
        configura ogni strumento CapnoGO con almeno i seguenti tre Moduli:{' '}
        <strong className="italic">Funzionalità Avanzate, Client e Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Se aggiungi un Modulo HRV a un sistema CapnoGO, ad esempio, ma non agli altri, il lavoro
        HRV sarà possibile solo utilizzando quello strumento. Collegare due strumenti CapnoGO™
        configurati come Sistemi Avanzati, ad esempio, richiede l&apos;acquisto di due Moduli
        Management, uno per ogni Sistema Avanzato.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Prodotti</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>

      <p className="font-bold italic mt-6">CapnoSystems™ preconfigurati consigliati:</p>
      <p>L&apos;acquisto di un System include gratuitamente il Modulo Funzionalità Avanzate.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Sistema Avanzato:{' '}
          <strong className="text-black">$1,745.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Sistema Professionale:{' '}
          <strong className="text-black">$2,495.00</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Sistema di Gruppo (da 2 a 6 strumenti):{' '}
          <strong className="text-black">$1,745 ciascuno</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Moduli individuali:</span> <strong className="text-black">$250.00 ciascuno</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295.00</strong> per confezione da cinque
        </p>
      </div>

      <div className="mt-6">
        <p>
          Garanzia Estesa: <strong className="text-black">$145.00</strong>
        </p>
        <p>Deve essere acquistata insieme al CapnoGO™</p>
        <p>Due anni, danni accidentali</p>
        <p>Non include il CapnoSensor™ monouso</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Abbonamenti Annuali</h2>

      <p className="font-bold">
        Abbonamento Software e Cloud: <strong className="text-black">$60.00</strong>
      </p>
      <p className="italic mt-4">Include i seguenti servizi:</p>
      <p>Supporto IA</p>
      <p>Aggiornamenti software</p>
      <p>Revisioni software</p>
      <p>Account Cloud del Database</p>

      <p className="font-bold mt-6">
        Supporto Tecnico dal Vivo: <strong className="text-black">$195.00</strong>
      </p>
      <p className="mt-2">Supporto software e App dal vivo su appuntamento</p>
      <p>Include quattro appuntamenti</p>
      <p>Questo servizio NON include la consulenza respiratoria.</p>
    </div>
  ),

  'system-detail': {
    price: 'Prezzo',
    includes: 'Include',
  },

  'products-label': 'Prodotti',
  'annual-subscriptions-label': 'Abbonamenti Annuali',
}

export default it
