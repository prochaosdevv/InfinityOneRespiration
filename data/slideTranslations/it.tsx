import type { SlideData } from '../slides'

// Italian slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const it: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Il <strong className="text-brand">CapnoHeadset™</strong> ha un design accattivante. È un dispositivo di apprendimento delle prestazioni che appare e funziona come tale. È leggero (28 g) e comodo. Si posiziona sulle orecchie e si avvolge intorno alla parte posteriore della testa.</p>
        <p>Si collega al suo pratico <strong className="text-brand">CapnoSensor™</strong> (un microsensore di CO₂ con microelettronica) che si aggancia comodamente al naso. Insieme, trasmettono dati in tempo reale per la visualizzazione e l'analisi immediata su computer, tablet e cellulari, e <em><strong>raccolgono e salvano anche i dati indipendentemente da dispositivi esterni per il caricamento successivo.</strong></em> Questo CapnoSensor™ si collega al CapnoHeadset™ tramite un cavo piatto stretto, flessibile e traslucido con magnete ed è sostituibile, quando necessario o desiderato, in pochi secondi.</p>
        <p>Non ci sono materiali di consumo (ad es. cannule), sebbene sia possibile sostituire i CapnoSensor™ per qualsiasi motivo e in qualsiasi momento, ad es. assegnandoli a persone specifiche. Questi sensori non richiedono calibrazione manuale dello zero. Acqua e particelle non sono mai un problema. La calibrazione della CO₂ non è necessaria; in caso di dubbio, sostituire semplicemente il CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Il CapnoSoftware™ funziona su computer PC e Apple. Il suo Modulo App funziona su cellulari (Android e iPhone) e tablet (inclusi gli iPad).</p>
        <p>Come descritto altrove, il CapnoSoftware è modulare. È composto da <strong className="text-brand">MODULI</strong> applicativi software che compongono sistemi di apprendimento respiratorio, i <strong className="text-brand">CapnoSystem</strong>, che gli utenti possono personalizzare o acquistare in configurazioni consigliate in base alle proprie preferenze.</p>
        <p>Include numerose schermate di feedback immediato e in tempo reale sulla fisiologia respiratoria, inclusi PCO₂ grezzo, grafico del capnogramma, CO₂ di fine espirazione (PetCO₂), frequenza respiratoria, indice di capnia (indice di deficit di CO₂), affanno, apnea volontaria e respiri interrotti.</p>
        <p><em><strong>Gestisce fino a sei CapnoHeadset™ e dispositivi HRV indipendenti contemporaneamente</strong></em> per il lavoro di gruppo (con il Modulo Groupwork).</p>
        <p><em><strong>Si connette automaticamente a dispositivi Bluetooth indossabili di terze parti per HRV, EMG e SpO₂</strong></em>, quindi visualizza, integra e registra i loro segnali insieme ai dati respiratori CapnoGO™ live e registrati.</p>
        <p><strong>AIUTO:</strong> Leggi <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), guarda i numerosi video tutorial disponibili nel software, studia il manuale dettagliato, richiedi alla nostra IA risposte sul funzionamento e sulle funzionalità del software, e abbonati ai nostri servizi di supporto software con consulenza dal vivo.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Il CapnoDatabase™ è costituito da due sistemi di database completi, conformi alla normativa HIPAA e basati su Cloud (reciprocamente esclusivi):</p>
        <p><strong>(1) il Modulo Report di base, per:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>visualizzare i report dei dati</li>
          <li>modificare i report dei dati</li>
          <li>scaricare i report</li>
          <li>stampare i report dei dati</li>
        </ul>
        <p><strong>(2) il Modulo Management completo, per:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>creare, visualizzare, scaricare, assemblare e stampare report</li>
          <li>gestire e monitorare più Trainer e i loro Client</li>
          <li>monitorare più strumenti e dettagli dell'attività di noleggio</li>
          <li>report dei dati di lavoro di gruppo</li>
          <li>compilare, salvare, caricare, scaricare e stampare i moduli di sessione</li>
          <li>login CLIENT indipendente per accedere a dati, report e moduli</li>
          <li>login TRAINER indipendente per accedere a dati, report e moduli</li>
          <li>strumenti offline di analisi dati e creazione report</li>
          <li>numerose funzionalità di modifica dei report dei dati</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Modulo Base',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Include software per PC e Apple ed è incluso in tutti i CapnoSystem.</p>
        <p>Il Modulo Base include protocolli di test respiratorio, sfide di attività, visualizzazioni di segnale e cronologia dal vivo, strumenti di gestione della visualizzazione, strumenti di gestione dello schermo, strumenti di gestione del segnale, addestramento con modelli di respirazione, schermate di addestramento al biofeedback, cattura di immagini di schermate e grafici (istantanee), presa di note testuali durante la sessione dal vivo, presa di note audio durante la sessione dal vivo, salvataggio di note e istantanee in una cartella del desktop (indipendentemente dalla registrazione dei dati), feedback uditivo, feedback verbale, monitoraggio in background (ad es. mentre si lavora al computer), gestione delle soglie del segnale, annotazione grafica dal vivo, integrazione con sensori SpO₂ Bluetooth di terze parti, creazione di più record di dati all'interno delle sessioni registrate, e numerose funzionalità di schermo e visualizzazione come blocco del segnale, asse X in tempo assoluto vs. tempo dell'orologio, regolazione della dimensione del carattere e commutazione tra PetCO₂ e PaCO₂ stimata.</p>
      </div>
    ),
  },
  13: {
    title: 'Modulo Funzionalità Avanzate',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Include molte funzionalità utili, incluso il tethering con altri utenti.</p>
        <p>Oltre alle funzionalità standard del Modulo Base, il Modulo Funzionalità Avanzate offre numerose funzionalità software aggiuntive, tra cui l'aggiunta di grafici cronologici alle schermate di segnale dal vivo (ad es. respiri al minuto e indice di capnia), la sovrapposizione di più segnali sullo stesso grafico (ad es. PCO₂ con HRV), biofeedback della PetCO₂ arteriosa stimata (PaCO₂), opzioni alternative di biofeedback visivo (cambi di colore del segnale e dello sfondo), creazione/salvataggio di sequenze di attività automatizzate (ad es. baseline, stressor, recupero), display digitali di più medie o mediane sopra i grafici dal vivo (la Barra del Nome), presentazione digitale dei valori del segnale correlati sopra i grafici dal vivo, ad es. respiri al minuto (la Barra Corollario), un'opzione "svuota schermo", alternative di unità di misura del segnale (mmHg, kPa, %), posizionamento dell'asse Y (a sinistra o a destra del grafico), visualizzazione delle linee della griglia sui grafici (SÌ/NO), opzioni di visualizzazione del segnale (ad es. linee, barre), assegnazione del colore del segnale, controllo di occultamento del segnale (ON, OFF), opzioni di visualizzazione delle soglie (ad es. colori e sfondo), salvataggio di opzioni predefinite alternative per la schermata iniziale, <strong>e il collegamento (tethering) con altri proprietari di CapnoGO™</strong>, ossia il salvataggio dei dati provenienti dagli strumenti dei client negli account Cloud dei professionisti.</p>
        <p className="italic font-semibold">Il tethering consiste nel collegare il proprio CapnoGO™ al CapnoGO™ di un'altra persona. Richiede il Modulo Client.</p>
      </div>
    ),
  },
  14: {
    title: 'Modulo Cellulare',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Pratica il CapnoLearning sul campo.</p>
        <p>Molti utenti preferiscono lavorare su tablet e cellulari piuttosto che sui computer. Lavorare al computer può anche essere scomodo o addirittura impossibile. L'app per cellulare funziona sia con Android che con iPhone e può essere scaricata dall'Apple App Store o dal Play Store. I dati vengono memorizzati nel Modulo Report o nel Modulo Management.</p>
        <p>Il monitoraggio in tempo reale, il biofeedback e la registrazione dei dati del Modulo Cellulare includono PCO₂ grezzo (capnogramma), PetCO₂, indice di capnia, respiri al minuto e fisiologia SpO₂ e HRV di terze parti <b>(solo con il Modulo HRV)</b>.
        </p>
        <p>
           Le funzionalità dell'app includono addestramento con modelli di respirazione, protocolli di test (ad es. frequenze respiratorie), opzioni di sfida di attività, presa di note testuali e audio, cattura di schermate (istantanee), controlli di segnale e soglia (ad es. funzione di blocco), impostazioni di feedback verbale, letture digitali (ad es. SpO₂), selezione di Client e Trainer (solo con i Moduli Client e Trainer) e funzione di caricamento dati dal CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Modulo Client',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Raccogli dati dei client, note testuali, note audio e istantanee. Crea report.</p>
        <p>I professionisti che offrono servizi di valutazione e apprendimento respiratorio vorranno necessariamente raccogliere dati di sessione e generare report di sessione per client specifici, oppure, nel caso di altri utenti, per familiari, amici e colleghi. Questo Modulo fornisce questa capacità. Senza di esso, è possibile registrare dati e salvare informazioni solo sotto un unico nome (Self).</p>
        <p>È possibile creare e modificare Profili Client e salvare dati grezzi, note di sessione, istantanee dello schermo e note audio nel Modulo Report del CapnoDatabase™. È possibile selezionare un Client esistente o crearne uno nuovo prima o dopo l'accesso alle schermate dal vivo. È inoltre possibile fornire al proprio Client un login univoco del database per visualizzare i propri dati e report.</p>
      </div>
    ),
  },
  16: {
    title: 'Modulo E-sports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Monitora la respirazione (CO₂) nei momenti di insuccesso e successo durante il gioco. Registra il tempo di reazione, il tempo di attenzione e la precisione.</p>
        <p>Il Modulo integra CapnoLearning® con il gaming E-sports professionale, tra cui <em>League of Legends</em>, <em>Counter-Strike 2</em> e <em>Dota 2</em>. Il Modulo monitora la CO₂ in tempo reale durante il gioco e identifica le abitudini respiratorie innescate da eventi specifici (ad es. la perdita di punti) che compromettono seriamente la respirazione — ossia l'iperventilazione che provoca ipocapnia.</p>
        <p>Nello specifico, misura gli effetti dell'ipocapnia sul tempo di reazione, sul tempo di attenzione e sulla precisione nei momenti critici del gioco. Fornisce quindi ai giocatori strumenti e pratiche automatizzate per imparare a disinnescare abitudini disfunzionali, disabilitare i fattori scatenanti dell'abitudine e stabilire nuove abitudini che ottimizzano la respirazione e migliorano le prestazioni.</p>
        <p>Oltre alle misurazioni delle prestazioni elencate sopra, può anche migliorare la memoria a breve termine e la capacità decisionale strategica, oltre a ridurre l'ansia da prestazione e altre emozioni compromettenti, ad es. la rabbia innescata dall'ipocapnia.</p>
        <p className="font-semibold italic text-gray-600">NOTA: il Sistema CapnoGO™ E-sports include anche una versione bloccata del Modulo Base; l'utilizzo di Moduli aggiuntivi richiede l'acquisto della versione sbloccata del Modulo Base ($250,00).</p>
      </div>
    ),
  },
  17: {
    title: 'Modulo Groupwork',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Lavora simultaneamente con fino a sei strumenti CapnoGO, incluso l'HRV, in contesti di workshop.</p>
        <p>Molti professionisti lavorano con i client in contesti di gruppo. In alcuni gruppi, i membri condividono la propria fisiologia respiratoria personale reciprocamente, potendo imparare gli uni dagli altri sotto la guida di un professionista, ad es. donne in gravidanza. In altri gruppi, i professionisti monitorano la fisiologia dei propri membri mentre affrontano la stessa sfida o svolgono la stessa attività, ad es. soccorritori e atleti. Questo modulo consente l'osservazione dal vivo del comportamento respiratorio e dell'HRV fino a sei soggetti alla volta. Report unici di lavoro di gruppo, sia digitali che grafici, sono quindi disponibili nel CapnoDatabase™ (Modulo Management).</p>
        <p className="italic font-semibold">Questo Modulo richiede i Moduli Client e Management.</p>
      </div>
    ),
  },
  18: {
    title: 'Modulo HRV',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Collega il tuo CapnoSoftware e il Modulo Cellulare a dispositivi HRV di terze parti. Integra l'HRV dal vivo con la fisiologia respiratoria dal vivo e i report dei dati.</p>
        <p>In tutto il mondo le persone praticano l'allenamento HRV, di cui l'allenamento respiratorio è una parte importante, per la gestione dello stress e delle emozioni. Il Modulo HRV importa dati ECG o PPG da produttori di sensori Bluetooth di terze parti, ad es. la fascia Polar (disponibile su Amazon), ed espande le capacità del CapnoSoftware™ per includere un addestramento completo di biofeedback HRV in combinazione con CapnoLearning®.</p>
        <p>Integra applicazioni personali e professionali dell'allenamento HRV con il monitoraggio della PCO₂ su computer, tablet e cellulari. I grafici includono la frequenza cardiaca battito-battito in tempo reale, l'ampiezza dell'aritmia sinusale respiratoria (RSA), le cronologie dei segnali (streaming dal vivo di medie o mediane), i tempi degli intervalli R-R (tacogramma), grafici FFT (analisi spettrale), bande di frequenza individuali (VLF, LF e HF) e indici di attivazione, tono parasimpatico e riserva parasimpatica.</p>
        <p>Le schermate includono più grafici di questi stessi segnali insieme alla fisiologia respiratoria, ad es. PCO₂ grezzo e PetCO₂. L'app del Modulo Cellulare offre una versione semplificata di quanto sopra.</p>
        <p className="italic font-semibold">Questo Modulo richiede dispositivi HRV Bluetooth di terze parti, ad es. la fascia Polar (H9 e H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Modulo Management',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Offre funzioni complete di gestione dello studio per l'erogazione di servizi respiratori.</p>
        <p>Il Modulo Management sostituisce il Modulo Reports e, se combinato con i Moduli Client, Trainer e Groupwork, offre una gestione completa di persone, attività e dati, tra cui client, sessioni, più trainer, più strumenti, lavoro di gruppo, monitoraggio sul campo, noleggio di strumenti, tethering con strumenti indipendenti, moduli e il loro completamento, assemblaggio automatizzato dei report e assegnazione di compiti.</p>
        <p>I trainer colleghi dispongono di login propri e possono monitorare i propri client, che possono a loro volta accedere per visualizzare i propri dati di sessione, i report del professionista e i moduli completati. L'ADMIN (proprietario) può monitorare tutti i trainer, gli strumenti, i client e le sessioni. Questo Modulo è accessibile sia dal CapnoSoftware™ per computer che dall'App per Cellulare.</p>
        <p>Sono disponibili numerosi report di sessione preconfigurati tra cui scegliere, sia individuali che di gruppo, che possono essere riconfigurati e salvati. I professionisti possono scegliere record specifici e assemblarli automaticamente in un unico report completo, ad es. note di sessione e di report, istantanee di sessione e di report, moduli completati, dati numerici, grafici e annotazioni.</p>
        <p>Gli strumenti di creazione report del CapnoDatabase™ nel Cloud <strong>possono anche essere utilizzati per creare gli stessi report con dati situati offline su un computer</strong> anziché nell'account Cloud.</p>
      </div>
    ),
  },
  20: {
    title: 'Modulo Muscoli (EMG)',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integra il CapnoSoftware con sensori EMG Bluetooth di terze parti. Osserva l'attività muscolare dal vivo durante il CapnoLearning.</p>
        <p>La maggior parte dei professionisti del biofeedback include l'addestramento al biofeedback muscolare (EMG, elettromiografico) durante il biofeedback respiratorio con i propri client. Questo Modulo importa fino a quattro segnali EMG contemporaneamente da produttori di sensori EMG Bluetooth di terze parti.</p>
        <p>Questo Modulo espande le capacità del CapnoSoftware™ per includere l'addestramento al biofeedback EMG multicanale, combinato con la fisiologia respiratoria del CapnoGO™ e la fisiologia HRV del Modulo HRV (se presente). Offre schermate di feedback EMG multi-grafico, grafici cronologici EMG e grafici di addestramento EMG sinistra-destra. Il Modulo espande anche il CapnoDatabase™ per includere report dei dati EMG in combinazione con la fisiologia respiratoria (e HRV, se presente).</p>
        <p className="italic font-semibold">I sensori EMG devono essere acquistati direttamente dal produttore, ad es. ANR su <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Modulo Practicums',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Le esercitazioni presentate nel libro CapnoLearning sono automatizzate per l'apprendimento personale e i compiti assegnati ai client.</p>
        <p>Il libro <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) descrive 14 esercitazioni pratiche (practicum) per la valutazione delle abitudini respiratorie personali e dei client, e per il CapnoLearning®. Il Modulo Practicums porta versioni automatizzate di tutti i 14 practicum nel CapnoSoftware™, insieme a istruzioni automatizzate passo dopo passo e questionari post-practicum. Poiché i dati sia del practicum che del questionario vengono raccolti su sessioni ripetute, i progressi (o la loro assenza) vengono presentati sia in formato digitale che grafico.</p>
        <p>I report sono accessibili sia all'interno del software del computer stesso, sia nei Moduli Report e Management del CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Modulo Reports',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Fornisce report PDF per tutti i CapnoSystem. Se presente, il Modulo Management sostituisce il Modulo Reports.</p>
        <p>Il Modulo Reports include report preconfigurati che possono essere personalizzati, salvati come file PDF e stampati; accesso a note di sessione, note audio, istantanee e registrazioni Zoom; numerosi controlli grafici (ad es. annotazione, scorrimento, zoom), visualizzazione e stampa di tabelle di dati numerici, collegamento dei grafici, visualizzazione di più record di dati all'interno di sessioni specifiche e riproduzione del segnale dal vivo; e la presa di note nei report e istantanee dei dati registrati da includere nei report PDF. Questo Modulo è accessibile sia dal CapnoSoftware™ per computer che dall'App per cellulare.</p>
      </div>
    ),
  },
  23: {
    title: 'Modulo Trainer',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Associa professionisti e i loro client, che diventano parte del tuo CapnoSystem.</p>
        <p>Molti professionisti lavorano con colleghi della stessa organizzazione che potrebbero utilizzare lo stesso strumento CapnoGO™ o strumenti aggiuntivi di proprietà della stessa organizzazione.</p>
        <p>Questo Modulo offre a più professionisti (Trainer) un proprio login nello stesso account ADMIN (proprietario) per lavorare con i propri client. Ciò rende possibile monitorare e rivedere il lavoro dei professionisti colleghi (trainer) con i loro client, come può essere richiesto/desiderato dall'ADMIN.</p>
        <p className="italic font-semibold">Il Modulo Trainer richiede sia il Modulo Client che il Modulo Management.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Base',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">per chiunque sia interessato alla propria respirazione<br />consapevolezza, auto-esplorazione e autoregolazione respiratoria</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDE:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ con un CapnoSensor™</li>
            <li>CapnoSoftware™, Modulo Computer (software Apple e/o PC)</li>
            <li>CapnoDatabase™, Modulo Report (con account Cloud)</li>
            <li>Un anno gratuito di Abbonamento Software e Cloud</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prezzo: $995,00</p> */}
          <p className="text-gray-500 text-xs">Abbonamento annuale Software e Cloud: $60,00 (primo anno gratuito)</p>
          <p className="text-gray-500 text-xs">(revisioni, aggiornamenti, account Cloud)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">per giocatori professionisti e seri<br />Migliorare le prestazioni - fisiche, cognitive ed emotive</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDE:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ con un CapnoSensor™</li>
            <li>CapnoSoftware™, Modulo Applicativo E-sports (software Apple e/o PC)</li>
            <li>CapnoDatabase™, Modulo Report (account Cloud)</li>
            <li>Un anno gratuito di Abbonamento Software e Cloud</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">NOTA: i clienti E-sports che acquistano moduli aggiuntivi devono acquistare anche il Modulo Base sbloccato.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prezzo: $995,00</p> */}
          <p className="text-gray-500 text-xs">Abbonamento annuale Software e Cloud: $60,00 (primo anno gratuito)</p>
          <p className="text-gray-500 text-xs">(revisioni, aggiornamenti, account Cloud)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Sistema Avanzato',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">per professionisti individuali che offrono<br />servizi di apprendimento respiratorio ai client</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDE:</p>
          <p>CapnoGO Base con</p>
          <p className="font-bold italic mt-1">Quattro Moduli aggiuntivi</p>
          <ul className="space-y-1 mt-1">
            <li>Modulo Funzionalità Avanzate (gratuito)</li>
            <li>Modulo Cellulare</li>
            <li>Modulo Client</li>
            <li>Modulo Practicums</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prezzo: $1.745,00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Sistema Professionale',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">per aziende che offrono servizi di apprendimento respiratorio,<br />gestendo persone, attività e tecnologia</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDE:</p>
          <p>CapnoGO Base con</p>
          <p className="font-bold italic mt-1">SETTE Moduli aggiuntivi con servizi aggiuntivi</p>
          <ul className="space-y-1 mt-1">
            <li>Modulo Funzionalità Avanzate (gratuito)</li>
            <li>Modulo Cellulare</li>
            <li>Modulo Client</li>
            <li>Modulo HRV</li>
            <li>Modulo Practicums</li>
            <li>Modulo Management (Database)</li>
            <li>Modulo Trainer</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Garanzia Estesa (due anni e danni accidentali)</li>
            <li>Un anno gratuito di Supporto Tecnico dal Vivo - quattro appuntamenti ($195,00 successivamente)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prezzo: $2.495,00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Quale CapnoSystem™ — Avanzato o Professionale?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Il CapnoSystem™ Professionale è destinato a professionisti, trainer e consulenti che forniscono servizi respiratori come parte integrante della propria attività, ad es. consulenza sulle prestazioni. Se <strong>un numero qualsiasi</strong> delle seguenti caratteristiche/funzioni ti sembra vero, ti consigliamo un CapnoSystem™ Professionale.</p>
        <ul className="space-y-2">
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
    title: 'CapnoGO™ Sistema di Gruppo',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">per l'osservazione simultanea della fisiologia respiratoria<br />in più giocatori durante interazioni di gruppo</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDE:</p>
          <p>CapnoGO Base con</p>
          <p className="font-bold italic mt-1">Quattro Moduli aggiuntivi</p>
          <ul className="space-y-1 mt-1">
            <li>Modulo Funzionalità Avanzate (gratuito)</li>
            <li>Modulo Client</li>
            <li>Modulo Group</li>
            <li>Modulo Management</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Prezzo: $1.745,00, per ogni CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">per ogni CapnoGO™</p>
          <p className="text-gray-500 text-xs">Da 2 a 6 strumenti CapnoGO</p>
          <p className="text-gray-500 text-xs">Da 2 a 6 sensori Bluetooth HRV (con il Modulo HRV)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'Il CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Il CapnoSensor è un microsensore monouso. Se lo strumento è fuori calibrazione o il segnale di CO₂ non legge correttamente, gettare il sensore e sostituirlo con un altro.</p>
        <p><strong>Uso personale:</strong> è possibile utilizzare un singolo sensore indefinitamente per uso personale. È possibile pulire il sensore con alcol isopropilico al 70%. Utilizzare un flacone spray per farlo. Seguire le istruzioni fornite con il CapnoSensor™.</p>
        <p><strong>Uso professionale:</strong> assegnare un CapnoSensor™ a un client. Assicurarsi che comprendano che è destinato al loro uso esclusivo. Includere il costo nella propria tariffa, oppure addebitarlo separatamente. Consegnarlo o venderlo al proprio client. Scrivere il loro nome sulla busta fornita con il CapnoSensor™. È possibile utilizzarlo indefinitamente con lo stesso client. NON utilizzare lo stesso CapnoSensor™ con più client.</p>
        {/* <p className="font-semibold text-brand">È possibile acquistare confezioni da cinque CapnoSensor™ a $295,00.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Strumenti Multipli',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>I Moduli Applicativi sono componenti di strumenti specifici. Una volta acquistati, sono assegnati a specifici CapnoHeadset™. Ogni strumento richiede la propria configurazione di Moduli.</p>
        <p><em><strong>Se decidi di acquistare strumenti aggiuntivi</strong></em>, puoi scegliere di impostare account <strong>INDIPENDENTI</strong> per ciascuno di essi <strong>OPPURE</strong> includerli nello <strong>STESSO</strong> account. Se li includi nello stesso account, i dati di tutti loro vengono gestiti insieme con le stesse credenziali di login. Per configurare più sistemi all'interno dello stesso account, configura ogni strumento CapnoGO con almeno i seguenti tre Moduli: Funzionalità Avanzate, Client e Management.</p>
        <p>Se aggiungi un Modulo HRV a un sistema CapnoGO, ad esempio, ma non agli altri, il lavoro HRV sarà possibile solo utilizzando quello strumento. Collegare due strumenti CapnoGO™ configurati come Sistemi Avanzati, ad esempio, richiede l'acquisto di due Moduli Management, uno per ogni Sistema Avanzato.</p>
      </div>
    ),
  },
  33: {
    title: 'Abbonamenti Annuali',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Abbonamento Software e Cloud: $60,00</p>
          <p className="italic mb-2">Include i seguenti servizi:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Supporto IA</li>
            <li>Aggiornamenti software</li>
            <li>Revisioni software</li>
            <li>Account Cloud del Database</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Supporto Tecnico dal Vivo: $195,00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Supporto software e App dal vivo su appuntamento</li>
            <li>Include quattro appuntamenti</li>
            <li className="text-red-600 font-medium">Questo servizio NON include la consulenza respiratoria.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Garanzia Estesa',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">AGGIORNAMENTI</p>
          <ul className="space-y-1">
            <li>Aggiornamento da Base ad Avanzato: $750,00</li>
            <li>Aggiornamento da Base a Professionale: $1.500</li>
            <li>Aggiornamento da Avanzato a Professionale: $750,00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Confezione da cinque: $295,00 ($59,00 ciascuno)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">GARANZIA ESTESA</p> */}
          <ul className="space-y-1">
            <li>Deve essere acquistata insieme al CapnoGO™</li>
            <li>Due anni, $145,00</li>
            <li>Danni accidentali</li>
            <li>Non include il CapnoSensor™ monouso</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default it
