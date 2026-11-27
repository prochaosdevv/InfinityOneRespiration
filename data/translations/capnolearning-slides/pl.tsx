import { TextSlide, JournalCitation, type CapnoLearningSlideOverrides } from './_shared'

const hypocapniaEffects: [string, string][] = [
  ['Dolegliwości brzuszne', 'nudności, wymioty, skurcze, wzdęcia'],
  ['Stres autonomiczny', 'ostre zmęczenie, przewlekłe zmęczenie, ból głowy, ból mięśni, osłabienie'],
  ['Sercowo-naczyniowe', 'kołatanie serca, tachykardia, zaburzenia rytmu, objawy dławicowe, nieprawidłowości w zapisie EKG'],
  ['Poznawcze', 'deficyt uwagi, trudności w uczeniu się, osłabiona pamięć, „mgła mózgowa”, niezdolność do myślenia'],
  ['Świadomość', 'dysocjacja, zmiana stanu świadomości, zawroty głowy, omdlenia, dezorientacja, halucynacje'],
  ['Emocjonalne', 'lęk, złość, strach, panika, fobia, obawa, zamartwianie się, płacz, obniżony nastrój'],
  ['Ruchowe', 'pogorszona koordynacja, czas reakcji, równowaga, ocena percepcyjna'],
  ['Wydajność', 'bezdech senny, bezsenność, lęk, próby w myślach, koncentracja, wytrzymałość, funkcja mięśni, zmęczenie, ból'],
  ['Obwodowe', 'mrowienie, drętwienie, drżenie, drganie, dreszcze, uczucie zimna, pocenie się'],
  ['Psychologiczne', 'zmiany osobowości, poczucia własnej wartości, pamięci, emocji, myślenia'],
  ['Oddechowe', 'duszność, opór dróg oddechowych, skurcz oskrzeli, objawy astmy'],
  ['Zmysłowe', 'niewyraźne widzenie, wrażenie oddalonych dźwięków, obniżony próg bólu, dehabituacja, suchość w ustach'],
  ['Mięśnie szkieletowe', 'tężyczka, hiperrefleksja, skurcze, osłabienie, zmęczenie, ból, trudności w połykaniu'],
  ['Mięśnie gładkie', 'skurcz naczyń mózgowych, wieńcowych, oskrzelowych, jelitowych, ocznych, trzewnych i łożyskowych'],
]

const pl: CapnoLearningSlideOverrides = {
  'breathing-behavior': {
    label: 'Zachowanie Oddechowe',
    body: (
      <TextSlide
        title="Zachowanie Oddechowe"
        paragraphs={[
          'Oddychanie to temat znacznie szerszy, niż mogłoby się wydawać. To znacznie więcej niż sama mechanika, która może być dobra lub niezbyt dobra, np. oddychanie przeponą lub jego brak. To znacznie więcej niż pobieranie tlenu i wydalanie dwutlenku węgla. Skupianie się wyłącznie na technikach oddechowych mających poprawić samopoczucie, np. wolnym oddychaniu dla relaksu, pomija ogromną rolę oddychania jako zachowania dla zdrowia i wydajności.',
        ]}
      />
    ),
  },
  'breathing-habits': {
    label: 'Nawyki Oddechowe',
    body: (
      <TextSlide
        title="Nawyki Oddechowe"
        italicBody
        citation="journal"
        paragraphs={[
          'Wszyscy mamy nawyki oddechowe, z których niektóre mogą zaburzać oddychanie, gdy mechanika oddychania przestaje być zgodna z chemią oddechową. Ich wpływ na fizjologię może być głęboki, prowadząc do wyniszczających objawów fizycznych, zmian psychologicznych i deficytów wydajności. Niestety nawyki zaburzające oddychanie rzadko są rozpoznawane, ich skutki błędnie przypisuje się innym przyczynom, a stosowane rozwiązania mają charakter nakazowy, skupiony na objawach, a nie na przyczynach, np. techniki relaksacyjne. Zrozumienie oddychania jako zachowania rządzonego zarówno zasadami fizjologicznymi, jak i behawioralnymi, pozwala spojrzeć na te braki we właściwej perspektywie i oferuje rozwiązania oparte na analizie zachowań oddechowych.',
        ]}
      />
    ),
  },
  'good-bad-habits': {
    label: 'Dobre, Złe Nawyki',
    body: (
      <TextSlide
        title="Dobre, Złe Nawyki"
        italicBody
        citation="book"
        paragraphs={[
          'Oddychanie jest zachowaniem i jest napędzane psychologicznie, nie tylko fizycznie. Oznacza to, że wszyscy uczymy się nawyków oddechowych, złych i dobrych. Dobre oddychanie optymalizuje oddychanie i równoważy fizjologię kwasowo-zasadową. Wymaga precyzyjnego, odruchowego zarządzania poziomem CO₂ we krwi (i nie tylko), które reguluje pH organizmu z chwili na chwilę. Złe nawyki oddechowe zaburzają tę fizjologię i mogą podstępnie wywoływać wyniszczające skutki, np. atak paniki. Dobre nawyki oddechowe mogą optymalizować tę fizjologię oraz poprawiać zdrowie i wydajność zarówno natychmiast, jak i długoterminowo, np. podczas udanego wystąpienia publicznego.',
        ]}
      />
    ),
  },
  'compromised-respiration': {
    label: 'Zaburzone Oddychanie',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Zaburzone Oddychanie</h2>
        <div className="space-y-4">
          <p>
            Statystyki sugerują, że dziesiątki milionów ludzi na całym świecie cierpią z powodu
            głębokich i niezrozumianych objawów oraz deficytów wynikających z nawyków oddechowych
            zaburzających oddychanie.
          </p>
          <p>
            To zaburzenie jest przede wszystkim wynikiem{' '}
            <strong className="italic text-[rgb(77,0,77)]">hipokapnii behawioralnej</strong> —
            niedoboru dwutlenku węgla (CO₂) wywołanego nawykami oddechowymi działającymi na zasadzie
            błędnego koła.
          </p>
          <p>
            Dane z badań ankietowych sugerują, że odpowiada ona za 60% wyjazdów karetek pogotowia w
            największych miastach USA oraz za niewyjaśnione objawy i deficyty nawet u 25% populacji
            USA.
          </p>
          <p>
            Niestety te nawyki rzadko są rozpoznawane przez specjalistów, ich skutki błędnie
            przypisuje się innym przyczynom, a stosowane rozwiązania mają w większości charakter
            nakazowy, skupiony na objawach, a nie na przyczynach.
          </p>
        </div>
      </div>
    ),
  },
  'behavioral-hypocapnia': {
    label: 'Hipokapnia Behawioralna',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Hipokapnia Behawioralna</h2>
        <p className="font-bold text-gray-900 mb-3">Wpływ na Zdrowie i Wydajność</p>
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
    label: 'Psychofizjologia Oddychania',
    body: (
      <TextSlide
        title="Psychofizjologia Oddychania"
        italicBody
        citation="journal"
        paragraphs={[
          'Związku między oddychaniem dowolnym a oddychaniem odruchowym, między mechaniką a chemią, nie można w pełni zrozumieć bez uwzględnienia psychologicznej natury samej fizjologii. Oddychanie, jak każde inne zachowanie, jest motywowane i zmienia się w zależności od swoich skutków. Oddychanie nie jest po prostu bezmyślną automatyzacją fizjologii, którą można świadomie manipulować w imię samopomocy. W rzeczywistości jest czymś znacznie więcej. Samo manipulowanie fizjologią oddychania w dobrych intencjach, bez uwzględnienia jego psychologicznej natury, nie oddaje sprawiedliwości bogactwu i złożoności oddychania.',
        ]}
      />
    ),
  },
  'breathing-respiration': {
    label: 'Oddychanie Dowolne i Odruchowe',
    body: (
      <TextSlide
        title="Oddychanie Dowolne i Odruchowe"
        italicBody
        citation="book"
        paragraphs={[
          'Oddychanie dowolne i oddychanie odruchowe to nie to samo. Oddychanie dowolne jest zachowaniem. Oddychanie odruchowe jest mimowolne. Nawyki oddechowe działają w zależności od swoich wyzwalaczy, motywacji i skutków psychologicznych. Gdy te nawyki nie są zgodne z chemią oddechową, pojawiają się problemy — i to niemałe. Czy Twoje nawyki działają na Twoją korzyść, czy przeciwko Tobie? Jak na Ciebie wpływają? Co możesz z tym zrobić? Niestety istnieje wiele nieporozumień dotyczących związku między oddychaniem dowolnym a odruchowym, co prowadzi do błędnie ukierunkowanych technik samopomocy praktykowanych wszędzie.',
        ]}
      />
    ),
  },
  'breathing-behavior-analysis': {
    label: 'Analiza Zachowań Oddechowych',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Analiza Zachowań Oddechowych</h2>
        <p>
          <strong className="italic text-gray-900">Analiza zachowań oddechowych</strong> łączy
          fizjologię, psychologię i technologię, tworząc potężne narzędzia pozwalające rozpoznawać
          dobre i złe nawyki oddechowe, uczyć się wyłączania nawyków zaburzających sprawność
          fizyczną i umysłową oraz uczyć się nowych nawyków oddechowych sprzyjających zdrowiu i
          wydajności. Rozumienie oddychania jako zachowania umożliwia to wszystko.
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
          <strong className="italic text-gray-900">CapnoLearning</strong> integruje zasady analizy
          zachowań oddechowych z biofeedbackiem CO₂, aby identyfikować, modyfikować, zarządzać,
          oduczać się i uczyć nowych nawyków oddechowych, które{' '}
          <strong className="italic text-gray-900">wpływają na oddychanie</strong>. Oferuje
          behawioralne rozwiązania pozwalające uczyć się samoregulujących nawyków oddechowych, które
          odnoszą się do oddychania, hipokapnii behawioralnej oraz ich wpływu na optymalizację
          oddychania i wydajności.
        </p>
      </div>
    ),
  },
  education: {
    label: 'Edukacja',
    body: (
      <div className="text-gray-700 leading-relaxed">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Edukacja</h2>

        <h4 className="font-bold text-gray-900 mb-3">Zastosowania Osobiste</h4>
        <div className="space-y-3 mb-8 text-sm">
          <p>
            <strong className="italic text-gray-900">Książka:</strong> Litchfield, P. M. &amp; Reamer, S.{' '}
            <em>CapnoLearning: An Introductory Guide</em>. Breathing Science, Inc., 2023. Cheyenne.{' '}
            <strong className="text-gray-900">Wersja PDF jest dołączona do CapnoGO™.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Oprogramowanie:</strong> Moduł CapnoGO™:{' '}
            <strong className="text-gray-900">Practicums</strong>, jeden z 10 modułów dostępnych do
            zakupu w Better Physiology Ltd.{' '}
            <strong className="text-gray-900">Korzystaj z Modułu razem z książką.</strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Kurs akademicki:</strong>{' '}
            <em>CapnoLearning®</em>, zautomatyzowany kurs online oferowany przez Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Wejdź na{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              , aby się zarejestrować.
            </strong>
          </p>
        </div>

        <h4 className="font-bold text-gray-900 mb-3">Zastosowania Profesjonalne</h4>
        <div className="space-y-3 text-sm">
          <p>
            <strong className="italic text-gray-900">Certyfikacja:</strong>{' '}
            <em>Certified CapnoLearning® Breathing Practitioner</em>, oferowana przez Professional
            School of Behavioral Health Sciences.{' '}
            <strong className="text-gray-900">
              Wejdź na{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              , aby się zarejestrować.
            </strong>
          </p>
          <p>
            <strong className="italic text-gray-900">Dyplom zawodowy:</strong>{' '}
            <em>Breathing Behavior Analysis</em>, oferowany przez Professional School of Behavioral
            Health Sciences.{' '}
            <strong className="text-gray-900">
              Wejdź na{' '}
              <a href="https://www.bp.edu" target="_blank" rel="noopener noreferrer" className="underline hover:text-black">
                www.bp.edu
              </a>
              , aby dowiedzieć się więcej.
            </strong>
          </p>
        </div>
      </div>
    ),
  },
}

export default pl
