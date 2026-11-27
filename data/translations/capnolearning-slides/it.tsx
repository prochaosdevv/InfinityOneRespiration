import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Addominali', 'nausea, vomito, crampi, gonfiore'],
  ['Stress autonomico', 'affaticamento acuto, affaticamento cronico, mal di testa, dolori muscolari, debolezza'],
  ['Cardiovascolari', "palpitazioni, tachicardia, aritmie, sintomi anginosi, anomalie all'ECG"],
  ['Cognitivi', 'deficit di attenzione, difficoltà di apprendimento, scarsa memoria, nebbia mentale, incapacità di pensare'],
  ['Coscienza', 'dissociazione, cambiamento di stato, vertigini, svenimento, confusione, allucinazioni'],
  ['Emotivi', 'ansia, rabbia, paura, panico, fobia, apprensione, preoccupazione, pianto, umore basso'],
  ['Movimento', 'coordinazione ridotta, tempo di reazione, equilibrio, giudizio percettivo'],
  ['Prestazioni', 'apnea notturna, insonnia, ansia, prove mentali, concentrazione, resistenza, funzione muscolare, affaticamento, dolore'],
  ['Periferici', 'formicolio, intorpidimento, tremori, spasmi, brividi, freddo, sudorazione'],
  ['Psicologici', "cambiamenti nella personalità, nell'autostima, nella memoria, nell'emozione, nel pensiero"],
  ['Respiratori', 'affanno, resistenza delle vie aeree, costrizione bronchiale, sintomi asmatici'],
  ['Sensoriali', 'vista offuscata, suoni che sembrano lontani, soglia del dolore ridotta, deabituazione, secchezza delle fauci'],
  ['Muscoli scheletrici', 'tetania, iperreflessia, spasmi, debolezza, affaticamento, dolore, difficoltà a deglutire'],
  ['Muscoli lisci', 'vasocostrizione cerebrale, coronarica, bronchiale, intestinale, oculare, splancnica e placentare'],
]

const it: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Comportamento Respiratorio',
    body: (
      <TextSlide
        title="Comportamento Respiratorio"
        paragraphs={[
          "Il respiro è un argomento molto più ampio di quanto abbiate mai immaginato. Va ben oltre la semplice meccanica, che può essere buona o meno buona, ad esempio respirare con il diaframma o meno. Va ben oltre l'ingresso di ossigeno e l'uscita di anidride carbonica. Concentrarsi solo su tecniche respiratorie per sentirsi meglio, ad esempio respirare lentamente per rilassarsi, trascura l'enorme ruolo del respiro come comportamento nella salute e nella performance.",
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Abitudini Respiratorie',
    body: (
      <TextSlide
        title="Abitudini Respiratorie"
        italicBody
        citation="journal"
        paragraphs={[
          "Tutti abbiamo abitudini respiratorie, alcune delle quali possono compromettere la respirazione, quando la meccanica respiratoria si disallinea dalla chimica respiratoria. I loro effetti sulla fisiologia possono essere profondi, causando sintomi fisici debilitanti, cambiamenti psicologici e deficit di prestazione. Purtroppo, le abitudini che compromettono la respirazione vengono raramente identificate, i loro effetti vengono erroneamente attribuiti ad altre cause e le loro soluzioni sono di natura prescrittiva, concentrate sui sintomi piuttosto che sulle cause, ad esempio le tecniche di rilassamento. Comprendere il respiro come comportamento governato sia da principi fisiologici sia comportamentali mette queste carenze in prospettiva e offre soluzioni basate sull'analisi del comportamento respiratorio.",
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Abitudini Buone, Cattive',
    body: (
      <TextSlide
        title="Abitudini Buone, Cattive"
        italicBody
        citation="book"
        paragraphs={[
          "Il respiro è comportamento ed è guidato psicologicamente, non solo fisicamente. Ciò significa che tutti impariamo abitudini respiratorie, cattive e buone. Una buona respirazione ottimizza la respirazione ed equilibra la fisiologia acido-base. Richiede una gestione riflessa di precisione della CO₂ nel sangue (e altrove) che regola il pH corporeo di momento in momento. Le cattive abitudini respiratorie compromettono questa fisiologia e possono innescare esiti insidiosamente debilitanti, ad esempio un attacco di panico. Le buone abitudini respiratorie possono ottimizzare questa fisiologia e migliorare la salute e la prestazione, sia immediatamente sia nel lungo termine, ad esempio una presentazione pubblica di successo.",
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Respirazione Compromessa',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Respirazione Compromessa</h2>
        <div className="space-y-4">
          <p>
            Le statistiche suggeriscono che decine di milioni di persone nel mondo soffrono dei
            sintomi e dei deficit profondi e fraintesi causati dalle abitudini respiratorie che
            compromettono la respirazione.
          </p>
          <p>
            Questo compromesso è principalmente il risultato dell&apos;
            <strong className="italic text-[rgb(77,0,77)]">ipocapnia comportamentale</strong>, un
            deficit di anidride carbonica (CO₂) provocato da abitudini respiratorie a circolo
            vizioso.
          </p>
          <p>
            I dati dei sondaggi suggeriscono che essa sia responsabile del 60% degli interventi di
            ambulanza nelle principali città degli Stati Uniti e di sintomi e deficit inspiegabili
            fino al 25% della popolazione statunitense.
          </p>
          <p>
            Purtroppo, queste abitudini vengono raramente identificate dai professionisti, i loro
            effetti vengono erroneamente attribuiti ad altre cause, e le loro soluzioni sono per lo
            più di natura prescrittiva, con un focus sui sintomi piuttosto che sulle cause.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Ipocapnia Comportamentale',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Ipocapnia Comportamentale</h2>
        <p className="font-bold text-gray-900 mb-3">Effetti sulla Salute e sulla Prestazione</p>
        <ul className="space-y-1.5 text-sm text-left">
          {hypocapniaEffects.map(([label, text]) => (
            <li key={label}>
              • {label}: {text}
            </li>
          ))}
        </ul>
        <JournalCitation />
      </div>
    ),
  },
  'breathing-psychophysiology': {
    label: 'Psicofisiologia Respiratoria',
    body: (
      <TextSlide
        title="Psicofisiologia Respiratoria"
        italicBody
        citation="journal"
        paragraphs={[
          "La relazione tra respirazione volontaria e respirazione riflessa, tra meccanica e chimica, non può essere pienamente compresa senza comprendere la natura psicologica della fisiologia stessa. Il respiro, come qualsiasi altro comportamento, è motivato e cambia in funzione dei suoi esiti. Il respiro non è semplicemente un'automazione irriflessiva della fisiologia da manipolare consapevolmente in nome dell'auto-aiuto. In realtà è molto più di questo. Manipolare la fisiologia respiratoria con buone intenzioni, senza considerare la sua natura psicologica, non rende giustizia alla ricchezza e alla complessità del respiro.",
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Respirazione Volontaria e Riflessa',
    body: (
      <TextSlide
        title="Respirazione Volontaria e Riflessa"
        italicBody
        citation="book"
        paragraphs={[
          "La respirazione volontaria e la respirazione riflessa non sono la stessa cosa. La respirazione volontaria è comportamento. La respirazione riflessa è involontaria. Le abitudini respiratorie operano in base ai loro fattori scatenanti, alla motivazione e agli esiti psicologici. Quando queste abitudini non sono allineate con la chimica respiratoria, sorgono problemi, e molti. Le vostre abitudini lavorano a vostro favore o contro di voi? Come vi influenzano? Cosa potete fare al riguardo? Purtroppo esistono molti equivoci su come si relazionano la respirazione volontaria e quella riflessa, che danno origine a tecniche di auto-aiuto respiratorio mal indirizzate, praticate ovunque.",
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Analisi del Comportamento Respiratorio',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Analisi del Comportamento Respiratorio</h2>
        <p>
          L&apos;<strong className="italic text-gray-900">analisi del comportamento respiratorio</strong>{' '}
          riunisce fisiologia, psicologia e tecnologia per creare strumenti potenti che permettono di
          identificare le abitudini respiratorie buone e cattive, di imparare a disattivare le
          abitudini che compromettono la competenza fisica e mentale, e di apprendere nuove abitudini
          respiratorie che promuovano la salute e la prestazione. Comprendere il respiro come
          comportamento rende tutto questo possibile.
        </p>
      </div>
    ),
  },
  capnolearning: {
    label: 'CapnoLearning®',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold italic text-[rgb(77,0,77)] mb-6 text-center">CapnoLearning®</h2>
        <p>
          <strong className="italic text-gray-900">CapnoLearning</strong> integra i principi
          dell&apos;analisi del comportamento respiratorio con il biofeedback della CO₂ per
          identificare, modificare, gestire, disimparare e apprendere abitudini respiratorie che{' '}
          <strong className="italic text-gray-900">influenzano la respirazione</strong>. Offre
          soluzioni comportamentali per apprendere abitudini respiratorie di autoregolazione che
          affrontano la respirazione, l&apos;ipocapnia comportamentale e i loro effetti
          sull&apos;ottimizzazione della respirazione e della prestazione.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Formazione',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Formazione</h2>

        <h4 className="font-bold text-gray-900 mb-3">Applicazioni Personali</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Libro:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">Una versione PDF è inclusa con il CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Software:</strong> Modulo CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>, uno dei 10 moduli disponibili
            all&apos;acquisto presso Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Utilizzate il Modulo insieme al libro.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Corso accademico:</strong>{' '}
            <em>CapnoLearning®</em>, un corso online automatizzato offerto dalla Professional School
            of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Andate su{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              per iscrivervi.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Applicazioni Professionali</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certificazione:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, offerta dalla Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Andate su{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              per iscrivervi.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Diploma professionale:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, offerto dalla Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Andate su{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>{' '}
              per saperne di più.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default it
