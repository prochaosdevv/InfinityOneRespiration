import type { CapnoDataTranslation } from '@/lib/capno-data'

// Filipino translations for lib/capno-data.ts (modules, systems, professionalCriteria).
const fil: CapnoDataTranslation = {
  modules: {
    'advanced-features': {
      name: 'Advanced Features Module',
      tagline: 'May kasamang maraming kapaki-pakinabang na feature, kasama na ang tethering sa ibang user.',
      paragraphs: [
        'Bukod pa sa mga karaniwang feature ng Computer Module, nag-aalok ang Advanced Features Module ng maraming karagdagang software feature, kasama na ang pagdaragdag ng kasamang history graph sa mga live signal screen (hal., paghinga bawat minuto at capnia index), pagsasapawan ng maraming signal sa parehong graph (hal., PCO₂ na kasama ang HRV), estimated arterial PetCO₂ (PaCO₂) biofeedback, alternatibong opsyon sa visual biofeedback (pagbabago ng kulay ng signal at background), paggawa/pag-save ng automated task sequence (hal., baseline, stressor, recovery), maraming digital display ng average o median sa itaas ng live graph (ang Name Bar), digital na presentasyon ng may kaugnayang signal value sa itaas ng live graph, hal., paghinga bawat minuto (ang Corollary Bar), opsyon na "i-clear ang screen", alternatibong unit ng pagsukat ng signal (mmHg, kPa, %), pag-position ng Y-axis (kaliwa o kanan ng graph), pagpapakita ng grid line sa mga graph (OO/HINDI), opsyon sa pagpapakita ng signal (hal., linya, bar), pag-assign ng kulay sa signal, kontrol sa pagtatago ng signal (ON, OFF), opsyon sa pagpapakita ng threshold (hal., kulay at background), pag-save ng alternatibong default na initial screen option, at tethering sa ibang may-ari ng CapnoGO™, ibig sabihin, pag-save ng data mula sa mga instrumento ng kliyente sa Cloud account ng practitioner.',
      ],
      requires: 'Ang tethering ay nangangahulugang pagkonekta ng iyong CapnoGO™ sa CapnoGO™ ng ibang tao. Kailangan nito ang Clients Module.',
    },
    cellphone: {
      name: 'Cellphone Module',
      tagline: 'I-practice ang CapnoLearning kahit saan.',
      paragraphs: [
        'Mas gusto ng maraming user na gumamit ng tablet at cellphone kaysa sa computer. Maaaring hindi rin madali o hindi posible ang paggamit ng computer sa ilang sitwasyon. Gumagana ang cellphone app sa Android at iPhone, at maaari itong i-download mula sa Apple App Store o Play Store. Naka-store ang data sa Reports Module o sa Management Module.',
        'Kabilang sa real-time monitoring, biofeedback, at pag-record ng data ng Cellphone Module ang raw PCO₂ (capnogram), PetCO₂, capnia index, paghinga bawat minuto, at SpO₂ at HRV physiology mula sa third party (§sa Modyul HRV lamang§).',
        'Kabilang sa mga feature ng app ang breathing template training, testing protocol (hal., breathing rate), opsyon sa task challenge, pagkuha ng text at audio notes, screen capturing (snapshot), signal at threshold control (hal., freeze function), verbal feedback setting, digital readout (hal., SpO₂), pagpili ng Client at Trainer (sa Clients at Trainers Module lamang), at data upload function mula sa CapnoHeadset™.',
      ],
    },
    clients: {
      name: 'Clients Module',
      tagline: 'Mangalap ng data ng kliyente, text notes, audio notes, at snapshot. Gumawa ng report.',
      paragraphs: [
        'Kailangang mangalap ng session data at gumawa ng session report para sa partikular na kliyente ang mga practitioner na nagbibigay ng serbisyong assessment at pag-aaral ng paghinga, o para sa ibang user — pamilya, kaibigan, at kasamahan. Ibinibigay ng Module na ito ang kakayahang ito. Kung wala ito, isang pangalan lang (Self) ang magagamit mo sa pag-record ng data at pag-save ng impormasyon. Maaari kang gumawa at mag-edit ng Client Profile at i-save ang raw data, session notes, screen snapshot, at audio notes sa iyong CapnoDatabase™ Reports Module. Maaari kang pumili ng existing na Client o gumawa ng bagong Client bago o pagkatapos pumasok sa live screen. Maaari mo ring bigyan ang iyong Client ng sarili nilang database login para makita nila ang sarili nilang data at report.',
      ],
    },
    basic: {
      name: 'Computer Module',
      tagline: 'May kasamang software para sa PC at Apple at kasama ito sa lahat ng CapnoSystem.',
      paragraphs: [
        'Kabilang sa Computer Module ang breathing testing protocol, task challenge, live signal at history display, display management tool, screen management tool, signal management tool, breathing template training, biofeedback training screen, screen at graph image capturing (snapshot), pagkuha ng text notes habang live session, pagkuha ng audio notes habang live session, pag-save ng notes at snapshot sa desktop folder (hiwalay sa pag-record ng data), auditory feedback, verbal feedback, background monitoring (hal., habang gumagamit ka ng computer), signal threshold management, live graph annotation, third-party Bluetooth SpO₂ sensor integration, paggawa ng maraming data record sa loob ng na-record na session, at maraming screen at display feature tulad ng pag-freeze ng signal, X-axis absolute vs. clock time, pagsasaayos ng font size, at PetCO₂ - estimated PaCO₂ toggling.',
      ],
    },
    esports: {
      name: 'E-sports Module',
      tagline: 'Subaybayan ang paghinga (CO₂) sa mga sandali ng pagkatalo at tagumpay habang naglalaro.\nItala ang reaction time, attention time, at accuracy.',
      paragraphs: [
        'Isinasama ng Module ang CapnoLearning® sa professional na E-sports gaming, kasama na ang League of Legends, Counter-Strike 2, at Dota 2. Sinusubaybayan ng Module ang CO₂ sa real time habang naglalaro at kinikilala ang mga breathing habit na na-trigger ng partikular na event (hal., pagkawala ng puntos) na seryosong nakakaapekto sa paghinga — ibig sabihin, ang overbreathing na nagreresulta sa hypocapnia.',
        'Partikular na sinusukat nito ang epekto ng hypocapnia sa reaction time, attention time, at accuracy sa mga kritikal na sandali ng laro. Pagkatapos, binibigyan nito ang mga gamer ng mga tool at automated na practicum para matuto silang mag-disengage sa dysfunctional na habit, i-disable ang mga trigger nito, at magtatag ng bagong habit na nag-o-optimize ng paghinga at nagpapabuti ng performance.',
        'Bukod sa mga performance measurement na nakalista sa itaas, maaari rin nitong mapabuti ang short-term memory at strategic decision-making, gayundin ang pagbawas ng performance anxiety at iba pang negatibong emosyon, hal., galit na na-trigger ng hypocapnia.',
      ],
      requires: 'PAALALA: Kasama rin sa CapnoGO™ E-sports System ang naka-lock na bersyon ng Computer Module; kailangan bilhin ang naka-unlock na bersyon ng Computer Module ($250.00) para magamit ang mga karagdagang Module.',
    },
    groupwork: {
      name: 'Groupwork Module',
      tagline: 'Sabay-sabay na gumamit ng hanggang anim na instrumentong CapnoGO,\nkasama ang HRV, sa mga workshop setting.',
      paragraphs: [
        'Maraming practitioner ang nagtatrabaho kasama ng mga kliyente sa grupong setting. Sa ilang grupo, ibinabahagi ng mga miyembro ang kani-kanilang personal na breathing physiology sa isa\'t isa at natututo sila sa isa\'t isa sa ilalim ng gabay ng isang practitioner, hal., mga buntis. Sa ibang grupo, sinusubaybayan ng mga practitioner ang physiology ng mga miyembro habang hinaharap nila ang parehong hamon o ginagawa ang parehong aktibidad, hal., mga first responder at atleta. Sinusuportahan ng module na ito ang live observation ng breathing behavior at HRV para sa hanggang anim na subject nang sabay-sabay. Ang natatanging groupwork report, kasama ang digital at graphic na report, ay available sa CapnoDatabase™ (Management Module).',
      ],
      requires: 'Kailangan nito ang Clients at Management Module.',
    },
    hrv: {
      name: 'HRV Module',
      tagline: 'Ikonekta ang iyong CapnoSoftware at Cellphone Module sa third-party HRV device.\nPagsamahin ang live HRV sa live breathing physiology at data report.',
      paragraphs: [
        'Sa buong mundo, marami ang gumagawa ng HRV training, kung saan mahalagang bahagi ang breathing training, para sa stress at emotional management. Nag-i-import ang HRV Module ng ECG o PPG data mula sa third-party Bluetooth sensor manufacturer, hal., ang Polar Belt (available sa Amazon), at pinapalawak nito ang kakayahan ng CapnoSoftware™ para isama ang comprehensive na HRV biofeedback training kasabay ng CapnoLearning®.',
        'Isinasama nito ang personal at professional na aplikasyon ng HRV training sa PCO₂ monitoring sa computer, tablet, at cellphone. Kasama sa mga graph ang real-time beat-to-beat heart rate, respiratory sinus arrhythmia (RSA) amplitude, signal history (live streaming ng average o median), R-R interval time (tachograph), FFT graphics (spectral analysis), indibidwal na bandwidth (VLF, LF, at HF), at indices ng activation, parasympathetic tone, at parasympathetic reserve.',
        'Kasama sa mga screen ang maraming graph ng parehong signal kasama ang breathing physiology, hal., raw PCO₂ at PetCO₂. Nagbibigay ang Cellphone Module App ng simplified na bersyon ng nabanggit sa itaas.',
      ],
      requires: 'Kailangan nito ang third-party Bluetooth HRV device, hal., ang Polar Belt (H9 at H10).',
    },
    management: {
      name: 'Management Module',
      tagline: 'Nagbibigay ng comprehensive na practice management function\npara sa pag-aalok ng breathing service.',
      paragraphs: [
        'Pinapalitan ng Management Module ang Reports Module at, kapag pinagsama sa Clients, Trainers, at Groupwork Module, nagbibigay ito ng comprehensive na pamamahala ng tao, aktibidad, at data, kasama na ang mga kliyente, session, maraming trainer, maraming instrumento, groupwork, field tracking, pagpapaupa ng instrumento, tethering sa independent na instrumento, forms at pagpuno nito, automated report assembly, at homework assignment.',
        'May sariling login ang mga kasamahang trainer at masusubaybayan nila ang sarili nilang mga kliyente, na maaari ring mag-login para makita ang kanilang session data, report ng practitioner, at nakumpletong forms. Masusubaybayan ng ADMIN (may-ari) ang lahat ng trainer, instrumento, kliyente, at session. Ang Module na ito ay ma-a-access mula sa computer CapnoSoftware™ at sa Cellphone App.',
        'Maraming preconfigured na session report ang mapipili, indibidwal man o pang-grupo, na maaaring i-reconfigure at i-save. Maaaring pumili ang mga practitioner ng partikular na record at awtomatikong pagsamahin ito sa isang comprehensive na report, hal., session at report notes, session at report snapshot, nakumpletong forms, numerical data, graph, at annotation. Maaari ring gamitin ang report-making tool ng CapnoDatabase™ sa Cloud para gumawa ng parehong report gamit ang data na naka-offline sa isang computer sa halip na nasa Cloud account.',
      ],
    },
    muscles: {
      name: 'Muscles (EMG) Module',
      tagline: 'Isamahin ang CapnoSoftware sa third-party Bluetooth EMG sensor.\nObserbahan ang live muscle activity habang CapnoLearning.',
      paragraphs: [
        'Karamihan sa mga biofeedback practitioner ay nagsasama ng muscle (EMG, electromyographic) biofeedback training habang ginagawa ang breathing biofeedback kasama ng kanilang mga kliyente. Ang Module na ito ay nag-i-import ng hanggang apat na EMG signal nang sabay-sabay mula sa third-party Bluetooth EMG sensor manufacturer.',
        'Pinapalawak ng Module na ito ang kakayahan ng CapnoSoftware™ para isama ang multi-channel EMG biofeedback training, na pinagsama sa breathing physiology mula sa CapnoGO™ at HRV physiology mula sa HRV Module (kung mayroon). Nagbibigay ito ng multi-graph EMG feedback screen, EMG history graph, at left-right EMG training graph. Pinapalawak din ng Module ang CapnoDatabase™ para isama ang EMG data report kasabay ng breathing (at HRV, kung mayroon) physiology.',
      ],
      requires: 'Kailangang bilhin nang direkta mula sa manufacturer ang mga EMG sensor, hal., ANR sa www.anrcorp.com.',
    },
    practicums: {
      name: 'Practicums Module',
      tagline: 'Awtomatiko na ang mga practicum na nakalahad sa librong CapnoLearning\npara sa personal na pag-aaral at homework assignment ng kliyente.',
      paragraphs: [
        'Inilalarawan ng librong CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) ang 14 na practicum para sa self- at client-breathing habit assessment at para sa CapnoLearning®. Dinadala ng Practicums Module ang automated na bersyon ng lahat ng 14 na practicum sa CapnoSoftware™ kasama ang automated na step-by-step instructions at post-practicum questionnaire. Habang kinokolekta ang practicum at questionnaire data sa buong paulit-ulit na session, ipinapakita ang progreso (o kawalan nito) sa parehong digital at graphic na format.',
        'Maa-access ang mga report kapwa sa loob ng computer software mismo at sa CapnoDatabase™ Reports at Management Module.',
      ],
    },
    reports: {
      name: 'Reports Module',
      tagline: 'Nagbibigay ito ng PDF report para sa lahat ng CapnoSystem.\nKung mayroon, pinapalitan ng Management Module ang Reports Module.',
      paragraphs: [
        'Kabilang sa Reports Module ang preconfigured na report na maaaring i-customize, i-save bilang PDF file, at i-print; access sa session notes, audio notes, snapshot, at Zoom recording; maraming graph control (hal., pag-annotate, pag-scroll, pag-zoom), pagtingin at pag-print ng numerical data table, graph linking, pagtingin ng maraming data record sa loob ng partikular na session, at live-signal playback; at pagkuha ng report notes at snapshot ng na-record na data para isama sa PDF report. Ang Module na ito ay ma-a-access mula sa computer CapnoSoftware™ at sa cellphone App.',
      ],
    },
    trainers: {
      name: 'Trainers Module',
      tagline: 'Iugnay ang mga practitioner at ang kanilang mga kliyente,\nna magiging bahagi ng iyong CapnoSystem.',
      paragraphs: [
        'Maraming practitioner ang nakikipagtulungan sa kasamahang gumagamit ng parehong CapnoGO™ instrument o karagdagang instrumento na pag-aari ng parehong organisasyon.',
        'Nagbibigay ang Module na ito sa maraming practitioner (Trainer) ng sarili nilang login sa parehong ADMIN (may-ari) account para makapagtrabaho kasama ang kani-kanilang mga kliyente. Ginagawa nitong posible ang pagsubaybay at pagrepaso sa trabaho ng mga kasamahang practitioner (trainer) kasama ang kanilang mga kliyente ayon sa kinakailangan/ninanais ng ADMIN.',
      ],
      requires: 'Kailangan ng Trainers Module ang parehong Clients Module at Management Module.',
    },
  },
  systems: {
    basic: {
      subtitle: 'Para sa sinumang interesado sa sarili nilang paghinga\nrespiratory self-awareness, self-exploration, at self-regulation.',
      includes: [
        'CapnoHeadset™ na may isang CapnoSensor™',
        'CapnoSoftware™, Computer Module (Apple at/o PC software)',
        'CapnoDatabase™, Reports Module (may Cloud account)',
        'Isang taong libreng Software & Cloud Subscription ($60.00 pagkatapos)',
      ],
      subscriptions: ['Annual Software & Cloud Subscription: $60.00 (libre ang unang taon)'],
    },
    esports: {
      subtitle: 'Para sa professional at seryosong gamer\nPagpapabuti ng performance - pisikal, cognitive, at emosyonal.',
      includes: [
        'CapnoHeadset™ na may isang CapnoSensor™',
        'CapnoSoftware™, E-sports Application Module (Apple at/o PC software)',
        'CapnoDatabase™, Reports Module (Cloud Account)',
        'Isang taong libreng Software & Cloud Subscription ($60.00 pagkatapos)',
      ],
      subscriptions: ['Annual Software & Cloud Subscription: $60.00 (libre ang unang taon)'],
      note: 'PAALALA: kailangan ding bilhin ng mga customer ng E-sports na bumibili ng karagdagang module ang naka-unlock na Computer Module.',
    },
    advanced: {
      name: 'CapnoGO™ Advanced System',
      subtitle: 'Para sa mga solong practitioner na nagbibigay \nng breathing learning service sa mga kliyente.',
      includes: [
        'CapnoGO Basic na may apat na karagdagang Module:',
        '— Advanced Features Module (libre)',
        '— Cellphone Module',
        '— Clients Module',
        '— Practicums Module',
      ],
      subscriptions: ['Annual Software & Cloud Subscription: $60.00 (libre ang unang taon)'],
    },
    professional: {
      name: 'CapnoGO™ Professional System',
      subtitle: 'Para sa mga negosyong nag-aalok ng breathing learning service, \nhabang pinamamahalaan ang tao, aktibidad, at teknolohiya.',
      includes: [
        'CapnoGO Basic na may pitong karagdagang Module at serbisyo:',
        '— Advanced Features Module (libre)',
        '— Cellphone Module',
        '— Clients Module',
        '— HRV Module',
        '— Practicums Module',
        '— Management (Database) Module',
        '— Trainers Module',
        '— Extended Warranty (dalawang taon at accidental damage)',
      ],
      subscriptions: [
        'Annual Software & Cloud Subscription: $60.00 (libre ang unang taon)',
        'Isang taong libreng Live Tech Support — apat na appointment ($195.00 pagkatapos)',
      ],
    },
    group: {
      name: 'CapnoGO™ Group System',
      subtitle: 'Para sa sabay-sabay na pag-obserba ng breathing physiology\nng maraming manlalaro habang may group interaction.',
      includes: [
        'Kasama sa bawat instrumento ang:',
        'CapnoHeadset™ na may isang CapnoSensor™',
        'CapnoSoftware™, Computer Module + CapnoDatabase™ Reports Module',
        'Apat na karagdagang Module, isa ay libre:',
        '— Advanced Features Module (libre)',
        '— Clients Module',
        '— Group Module',
        '— Management Module',
      ],
      subscriptions: [
        'Annual Software & Cloud Subscription: $60.00 bawat instrumento (libre ang unang taon)',
        '2 hanggang 6 na instrumentong CapnoGO',
        '2 hanggang 6 na Bluetooth HRV sensor (may HRV Module)',
      ],
    },
  },
  professionalCriteria: [
    'Mukhang perpekto sa amin ang isang comprehensive na system para pamahalaan ang breathing service.',
    'Balak naming gumamit ng maraming instrumento sa aming negosyo, hal., sa isang fitness center.',
    'Higit sa isang practitioner ang gagamit ng CapnoGO™.',
    'Balak naming mangolekta ng data sa field, hindi lang sa onsite.',
    'Kakailanganin ng mga kliyente ang sarili nilang login para makita ang kanilang data at report.',
    'Balak naming paupahan ang mga instrumentong CapnoGO™ sa mga kliyente.',
    'Mahalaga sa amin ang pag-customize at pag-automate ng data report.',
    'Mahalaga sa amin na makagawa ng data report offline, hindi lang sa Cloud.',
    'Makakatulong sa amin ang built-in Interview Forms para sa mga kliyente at trainer.',
    'Gagamitin namin ang CapnoGO™ para sa layuning pananaliksik.',
    'Mahalaga sa aming mga serbisyo ang multimodality work, ibig sabihin, EMG at HRV.',
    'Bagay sa aming service model ang Group Work na may maraming kliyente at instrumento.',
  ],
}

export default fil
