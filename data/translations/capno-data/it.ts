import type { CapnoDataTranslation } from '@/lib/capno-data'

// Italian translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const it: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Modulo Funzioni Avanzate',
      tagline: 'Include molte funzioni utili, incluso il tethering con altri utenti.',
      paragraphs: [
        'Oltre alle funzioni standard del Modulo Basic, il Modulo Funzioni Avanzate offre numerose funzioni software aggiuntive, tra cui l\'aggiunta di grafici storici agli schermi del segnale in tempo reale (ad es. respiri al minuto e indice di capnia), la sovrapposizione di più segnali sullo stesso grafico (ad es. PCO₂ con HRV), il biofeedback della PetCO₂ arteriosa stimata (PaCO₂), opzioni alternative di biofeedback visivo (cambi di colore del segnale e dello sfondo), la creazione/salvataggio di sequenze di attività automatizzate (ad es. baseline, stressor, recupero), display digitali di medie o mediane multiple sopra i grafici in tempo reale (la Barra del Nome), la presentazione digitale di valori di segnale correlati sopra i grafici in tempo reale, ad es. respiri al minuto (la Barra Corollaria), un\'opzione "cancella schermo", unità di misura del segnale alternative (mmHg, kPa, %), il posizionamento dell\'asse Y (a sinistra o a destra di un grafico), la visualizzazione delle linee griglia sui grafici (SÌ/NO), opzioni di visualizzazione del segnale (ad es. linee, barre), l\'assegnazione del colore al segnale, il controllo di occultamento del segnale (ON, OFF), opzioni di visualizzazione delle soglie (ad es. colori e sfondo), il salvataggio di opzioni alternative per lo schermo iniziale predefinito, e il tethering con altri proprietari di CapnoGO™, ovvero il salvataggio dei dati provenienti dagli strumenti dei clienti negli account Cloud del professionista.',
      ],
      requires: 'Il tethering significa collegare il tuo CapnoGO™ al CapnoGO™ di un\'altra persona. Richiede il Modulo Clients.',
    },
    cellphone: {
      name: 'Modulo Cellulare',
      tagline: 'Pratica il CapnoLearning sul campo.',
      paragraphs: [
        'Molti utenti preferiscono lavorare su tablet e cellulari piuttosto che su computer. Lavorare su un computer può inoltre risultare scomodo o addirittura impossibile. L\'app per cellulare funziona sia con Android che con iPhone e può essere scaricata dall\'Apple App Store o dal Play Store. I dati vengono archiviati nel Modulo Reports oppure nel Modulo Management.',
        'Il monitoraggio in tempo reale, il biofeedback e la registrazione dati del Modulo Cellulare includono PCO₂ grezza (capnogramma), PetCO₂, indice di capnia, respiri al minuto e fisiologia SpO₂ e HRV di terze parti (§solo con il Modulo HRV§).',
        'Le funzioni dell\'app includono l\'allenamento con modelli respiratori, protocolli di test (ad es. frequenze respiratorie), opzioni di sfida sui compiti, la presa di note testuali e audio, la cattura dello schermo (snapshot), i controlli di segnale e soglia (ad es. funzione di blocco), le impostazioni di feedback verbale, le letture digitali (ad es. SpO₂), la selezione di Client e Trainer (solo con i Moduli Clients e Trainers) e la funzione di caricamento dati dal CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Modulo Clients',
      tagline: 'Raccogli dati dei clienti, note testuali, note audio e snapshot. Crea report.',
      paragraphs: [
        'I professionisti che offrono servizi di valutazione e apprendimento respiratorio vorranno necessariamente raccogliere dati di sessione e generare report di sessione per clienti specifici, o nel caso di altri utenti — familiari, amici e colleghi. Questo Modulo offre questa capacità. Senza di esso, puoi registrare dati e salvare informazioni solo sotto un unico nome (Self). Puoi creare e modificare Profili Client e salvare dati grezzi, note di sessione, snapshot dello schermo e note audio nel tuo Modulo Reports di CapnoDatabase™. Puoi selezionare un Client esistente o crearne uno nuovo prima o dopo l\'accesso agli schermi in tempo reale. Puoi anche fornire al tuo Client un accesso al database unico per visualizzare i propri dati e report.',
      ],
    },
    basic: {
      name: 'Modulo Computer',
      tagline: 'Include software per PC e Apple ed è incluso in tutti i CapnoSystem.',
      paragraphs: [
        'Il Modulo Basic include protocolli di test respiratorio, sfide sui compiti, display di segnale e storico in tempo reale, strumenti di gestione del display, strumenti di gestione dello schermo, strumenti di gestione del segnale, allenamento con modelli respiratori, schermate di allenamento al biofeedback, cattura di immagini di schermo e grafico (snapshot), presa di note testuali durante la sessione dal vivo, presa di note audio durante la sessione dal vivo, salvataggio di note e snapshot in una cartella del desktop (indipendentemente dalla registrazione dei dati), feedback uditivo, feedback verbale, monitoraggio in background (ad es. mentre lavori al computer), gestione delle soglie del segnale, annotazione di grafici in tempo reale, integrazione con sensori SpO₂ Bluetooth di terze parti, creazione di più record di dati all\'interno di sessioni registrate, e numerose funzioni di schermo e display come blocco del segnale, asse X in tempo assoluto vs. tempo dell\'orologio, regolazione della dimensione del font, e commutazione PetCO₂ - PaCO₂ stimata.',
      ],
    },
    esports: {
      name: 'Modulo E-sports',
      tagline: 'Monitora la respirazione (CO₂) nei momenti di fallimento e successo durante il gioco.\nRegistra il tempo di reazione, il tempo di attenzione e la precisione.',
      paragraphs: [
        'Il Modulo integra CapnoLearning® con i giochi professionali di E-sports, tra cui League of Legends, Counter-Strike 2 e Dota 2. Il Modulo monitora la CO₂ in tempo reale durante il gioco e identifica le abitudini respiratorie innescate da eventi specifici (ad es. la perdita di punti) che compromettono seriamente la respirazione — cioè l\'iperventilazione che porta a ipocapnia.',
        'Nello specifico, misura gli effetti dell\'ipocapnia sul tempo di reazione, il tempo di attenzione e la precisione nei punti critici delle partite. Fornisce poi ai giocatori strumenti ed esercitazioni automatizzate per imparare a disinnescare abitudini disfunzionali, disattivare i fattori scatenanti e stabilire nuove abitudini che ottimizzano la respirazione e migliorano le prestazioni.',
        'Oltre alle misurazioni delle prestazioni sopra elencate, può anche migliorare la memoria a breve termine e il processo decisionale strategico, oltre a ridurre l\'ansia da prestazione e altre emozioni compromettenti, ad es. la rabbia innescata dall\'ipocapnia.',
      ],
      requires: 'NOTA: il Sistema CapnoGO™ E-sports include anche una versione bloccata del Modulo Basic; l\'uso di Moduli aggiuntivi richiede l\'acquisto della versione sbloccata del Modulo Basic ($250,00).',
    },
    groupwork: {
      name: 'Modulo Groupwork',
      tagline: 'Lavora simultaneamente con fino a sei strumenti CapnoGO,\nincluso HRV, in ambienti di workshop.',
      paragraphs: [
        'Molti professionisti lavorano con i clienti in contesti di gruppo. In alcuni gruppi, i membri condividono la propria fisiologia respiratoria personale tra loro e imparano gli uni dagli altri sotto la guida di un professionista, ad es. donne in gravidanza. In altri gruppi, i professionisti monitorano la fisiologia dei membri mentre affrontano la stessa sfida o svolgono la stessa attività, ad es. soccorritori e atleti. Questo modulo supporta l\'osservazione in tempo reale del comportamento respiratorio e dell\'HRV per un massimo di sei soggetti alla volta. Report unici di lavoro di gruppo, inclusi report digitali e grafici, sono quindi disponibili in CapnoDatabase™ (Modulo Management).',
      ],
      requires: 'Questo Modulo richiede i Moduli Clients e Management.',
    },
    hrv: {
      name: 'Modulo HRV',
      tagline: 'Collega il tuo CapnoSoftware e il Modulo Cellulare a dispositivi HRV di terze parti.\nIntegra l\'HRV in tempo reale con la fisiologia respiratoria dal vivo e i report dati.',
      paragraphs: [
        'Persone in tutto il mondo praticano l\'allenamento HRV, di cui l\'allenamento respiratorio è una componente importante, per la gestione dello stress e delle emozioni. Il Modulo HRV importa dati ECG o PPG da produttori di sensori Bluetooth di terze parti, ad es. la fascia Polar (disponibile su Amazon), ed espande le capacità di CapnoSoftware™ per includere un allenamento completo di biofeedback HRV in combinazione con CapnoLearning®.',
        'Integra le applicazioni personali e professionali dell\'allenamento HRV con il monitoraggio PCO₂ su computer, tablet e cellulari. I grafici includono la frequenza cardiaca battito per battito in tempo reale, l\'ampiezza dell\'aritmia sinusale respiratoria (RSA), gli storici del segnale (streaming in tempo reale di medie o mediane), i tempi degli intervalli R-R (tacogramma), grafici FFT (analisi spettrale), bande di frequenza individuali (VLF, LF e HF), e indici di attivazione, tono parasimpatico e riserva parasimpatica.',
        'Gli schermi includono più grafici di questi stessi segnali insieme alla fisiologia respiratoria, ad es. PCO₂ grezza e PetCO₂. L\'app del Modulo Cellulare fornisce una versione semplificata di quanto sopra.',
      ],
      requires: 'Questo Modulo richiede dispositivi HRV Bluetooth di terze parti, ad es. la fascia Polar (H9 e H10).',
    },
    management: {
      name: 'Modulo Management',
      tagline: 'Fornisce funzioni complete di gestione dello studio\nper l\'offerta di servizi respiratori.',
      paragraphs: [
        'Il Modulo Management sostituisce il Modulo Reports e, se combinato con i Moduli Clients, Trainers e Groupwork, fornisce una gestione completa di persone, attività e dati, inclusi clienti, sessioni, più trainer, più strumenti, lavoro di gruppo, tracciamento sul campo, noleggio strumenti, tethering verso strumenti indipendenti, moduli e la loro compilazione, assemblaggio automatizzato di report e assegnazione di compiti.',
        'I trainer colleghi hanno i propri accessi e possono monitorare i propri clienti, che possono anche accedere per visualizzare i propri dati di sessione, i report del professionista e i moduli compilati. ADMIN (proprietario) può monitorare tutti i trainer, gli strumenti, i clienti e le sessioni. Questo Modulo è accessibile sia dal CapnoSoftware™ da computer che dall\'App per Cellulare.',
        'Sono disponibili numerosi report di sessione preconfigurati tra cui scegliere, sia individuali che di gruppo, che possono essere riconfigurati e salvati. I professionisti possono scegliere record specifici e assemblarli automaticamente in un unico report completo, ad es. note di sessione e di report, snapshot di sessione e di report, moduli compilati, dati numerici, grafici e annotazioni. Gli strumenti di creazione report di CapnoDatabase™ nel Cloud possono ANCHE essere utilizzati per creare gli stessi report con dati situati offline su un computer anziché nell\'account Cloud.',
      ],
    },
    muscles: {
      name: 'Modulo Muscoli (EMG)',
      tagline: 'Integra il CapnoSoftware con sensori EMG Bluetooth di terze parti.\nOsserva l\'attività muscolare in tempo reale durante il CapnoLearning.',
      paragraphs: [
        'La maggior parte dei professionisti del biofeedback include l\'allenamento di biofeedback muscolare (EMG, elettromiografico) mentre svolge il biofeedback respiratorio con i propri clienti. Questo Modulo importa fino a quattro segnali EMG simultaneamente da produttori di sensori EMG Bluetooth di terze parti.',
        'Questo Modulo espande le capacità di CapnoSoftware™ per includere l\'allenamento di biofeedback EMG multicanale, combinato con la fisiologia respiratoria di CapnoGO™ e la fisiologia HRV del Modulo HRV (se presente). Fornisce schermate di feedback EMG multi-grafico, grafici storici EMG e grafici di allenamento EMG sinistra-destra. Il Modulo espande inoltre CapnoDatabase™ per includere report di dati EMG in combinazione con la fisiologia respiratoria (e HRV, se presente).',
      ],
      requires: 'I sensori EMG devono essere acquistati direttamente dal produttore, ad es. ANR su www.anrcorp.com.',
    },
    practicums: {
      name: 'Modulo Practicums',
      tagline: 'Le esercitazioni pratiche presentate nel libro CapnoLearning sono automatizzate\nper l\'apprendimento personale e i compiti assegnati ai clienti.',
      paragraphs: [
        'Il libro CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) descrive 14 esercitazioni pratiche sia per la valutazione delle abitudini respiratorie personali sia dei clienti, e per il CapnoLearning®. Il Modulo Practicums porta versioni automatizzate di tutte le 14 esercitazioni pratiche a CapnoSoftware™, insieme a istruzioni passo-passo automatizzate e questionari post-esercitazione. Poiché i dati sia dell\'esercitazione che del questionario vengono raccolti nel corso di sessioni ripetute, i progressi (o la loro assenza) vengono presentati in formati sia digitali che grafici.',
        'I report sono accessibili sia all\'interno del software del computer stesso sia nei Moduli Reports e Management di CapnoDatabase™.',
      ],
    },
    reports: {
      name: 'Modulo Reports',
      tagline: 'Fornisce report PDF per tutti i CapnoSystem.\nSe presente, il Modulo Management sostituisce il Modulo Reports.',
      paragraphs: [
        'Il Modulo Reports include report preconfigurati che possono essere personalizzati, salvati come file PDF e stampati; l\'accesso a note di sessione, note audio, snapshot e registrazioni Zoom; numerosi controlli del grafico (ad es. annotazione, scorrimento, zoom), visualizzazione e stampa di tabelle di dati numerici, collegamento dei grafici, visualizzazione di più record di dati all\'interno di sessioni specifiche e riproduzione del segnale in tempo reale; e la presa di note di report e snapshot di dati registrati da includere nei report PDF. Questo Modulo è accessibile sia dal CapnoSoftware™ da computer che dall\'app per cellulare.',
      ],
    },
    trainers: {
      name: 'Modulo Trainers',
      tagline: 'Associa i professionisti e i loro clienti,\nche diventano parte del tuo CapnoSystem.',
      paragraphs: [
        'Molti professionisti lavorano con colleghi della stessa organizzazione che potrebbero utilizzare lo stesso strumento CapnoGO™ o strumenti aggiuntivi di proprietà della stessa organizzazione.',
        'Questo Modulo fornisce a più professionisti (Trainer) il proprio accesso allo stesso account ADMIN (proprietario) per lavorare con i propri clienti. Ciò consente di monitorare e revisionare il lavoro dei professionisti colleghi (trainer) con i loro clienti, come richiesto/desiderato da ADMIN.',
      ],
      requires: 'Il Modulo Trainers richiede sia il Modulo Clients che il Modulo Management.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Per chiunque sia interessato alla propria respirazione\nconsapevolezza, esplorazione e autoregolazione respiratoria.',
      includes: [
        'CapnoHeadset™ con un CapnoSensor™',
        'CapnoSoftware™, Modulo Computer (software Apple e/o PC)',
        'CapnoDatabase™, Modulo Reports (con account Cloud)',
        'Un anno gratuito di Abbonamento Software e Cloud ($60,00 in seguito)',
      ],
      subscriptions: ['Abbonamento annuale Software e Cloud: $60,00 (primo anno gratuito)'],
    },
    esports: {
      subtitle: 'Per giocatori professionisti e seri\nMiglioramento delle prestazioni - fisiche, cognitive ed emotive.',
      includes: [
        'CapnoHeadset™ con un CapnoSensor™',
        'CapnoSoftware™, Modulo Applicazione E-sports (software Apple e/o PC)',
        'CapnoDatabase™, Modulo Reports (Account Cloud)',
        'Un anno gratuito di Abbonamento Software e Cloud ($60,00 in seguito)',
      ],
      subscriptions: ['Abbonamento annuale Software e Cloud: $60,00 (primo anno gratuito)'],
      note: 'NOTA: i clienti E-sports che acquistano moduli aggiuntivi devono anche acquistare il Modulo Basic sbloccato.',
    },
    advanced: {
      name: 'CapnoGO™ Sistema Avanzato',
      subtitle: 'Per professionisti indipendenti che offrono \nservizi di apprendimento respiratorio ai clienti.',
      includes: [
        'CapnoGO Basic con quattro Moduli aggiuntivi:',
        '— Modulo Funzioni Avanzate (gratuito)',
        '— Modulo Cellulare',
        '— Modulo Clients',
        '— Modulo Practicums',
      ],
      subscriptions: ['Abbonamento annuale Software e Cloud: $60,00 (primo anno gratuito)'],
    },
    professional: {
      name: 'CapnoGO™ Sistema Professionale',
      subtitle: 'Per aziende che offrono servizi di apprendimento respiratorio, \ngestendo al contempo persone, attività e tecnologia.',
      includes: [
        'CapnoGO Basic con sette Moduli e servizi aggiuntivi:',
        '— Modulo Funzioni Avanzate (gratuito)',
        '— Modulo Cellulare',
        '— Modulo Clients',
        '— Modulo HRV',
        '— Modulo Practicums',
        '— Modulo Management (Database)',
        '— Modulo Trainers',
        '— Garanzia Estesa (due anni e danni accidentali)',
      ],
      subscriptions: [
        'Abbonamento annuale Software e Cloud: $60,00 (primo anno gratuito)',
        'Un anno gratuito di Supporto Tecnico dal Vivo — quattro appuntamenti ($195,00 in seguito)',
      ],
    },
    group: {
      name: 'CapnoGO™ Sistema di Gruppo',
      subtitle: 'Per l\'osservazione simultanea della fisiologia respiratoria\nin più giocatori durante le interazioni di gruppo.',
      includes: [
        'Ogni strumento include:',
        'CapnoHeadset™ con un CapnoSensor™',
        'CapnoSoftware™, Modulo Computer + CapnoDatabase™ Modulo Reports',
        'Quattro Moduli aggiuntivi, uno gratuito:',
        '— Modulo Funzioni Avanzate (gratuito)',
        '— Modulo Clients',
        '— Modulo Group',
        '— Modulo Management',
      ],
      subscriptions: [
        'Abbonamento annuale Software e Cloud: $60,00 per strumento (primo anno gratuito)',
        'Da 2 a 6 strumenti CapnoGO',
        'Da 2 a 6 sensori Bluetooth HRV (con il Modulo HRV)',
      ],
    },
  },
  professionalCriteria: [
    'Un sistema completo per gestire i servizi respiratori ci sembra ideale.',
    'Prevediamo di utilizzare più strumenti nella nostra attività, ad es. in un centro fitness.',
    'Più di un professionista utilizzerà il CapnoGO™.',
    'Prevediamo di raccogliere dati sul campo, non solo in sede.',
    'I clienti avranno bisogno di propri accessi per visualizzare i loro dati e report.',
    'Prevediamo di noleggiare strumenti CapnoGO™ ai clienti.',
    'Personalizzare e automatizzare i report di dati è importante per noi.',
    'È essenziale poter creare report di dati offline, non solo nel Cloud.',
    'Moduli di intervista integrati per clienti e trainer ci sarebbero utili.',
    'Utilizzeremo il CapnoGO™ per scopi di ricerca.',
    'Il lavoro multimodale, ovvero EMG e HRV, è alla base dei nostri servizi.',
    'Il lavoro di gruppo con più clienti e strumenti si adatta al nostro modello di servizio.',
  ],
}

export default it
