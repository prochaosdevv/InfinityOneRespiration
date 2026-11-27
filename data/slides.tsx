import type { Language } from '@/context/language-context'
import it from './slideTranslations/it'
import es from './slideTranslations/es'
import fr from './slideTranslations/fr'
import de from './slideTranslations/de'
import pt from './slideTranslations/pt'
import ptBR from './slideTranslations/pt-BR'
import nl from './slideTranslations/nl'
import pl from './slideTranslations/pl'
import ru from './slideTranslations/ru'
import ja from './slideTranslations/ja'
import zhHans from './slideTranslations/zh-Hans'
import zhHant from './slideTranslations/zh-Hant'
import ko from './slideTranslations/ko'
import ar from './slideTranslations/ar'
import he from './slideTranslations/he'
import tr from './slideTranslations/tr'
import th from './slideTranslations/th'
import vi from './slideTranslations/vi'
import id from './slideTranslations/id'
import fil from './slideTranslations/fil'
import sv from './slideTranslations/sv'
import no from './slideTranslations/no'
import da from './slideTranslations/da'
import fi from './slideTranslations/fi'
import cs from './slideTranslations/cs'
import hu from './slideTranslations/hu'
import ro from './slideTranslations/ro'
import bg from './slideTranslations/bg'
import hr from './slideTranslations/hr'
import el from './slideTranslations/el'
import sk from './slideTranslations/sk'
import sl from './slideTranslations/sl'

export interface SlideData {
  title: string
  body: React.ReactNode
}

// English is the base/fallback content for every language. Per-language
// overrides go in TRANSLATED_SLIDES below — a language only needs to supply
// the slide ids it has translated; anything missing falls back to English
// automatically via getSlides().
const EN_SLIDES: Record<number, SlideData> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>The <strong className="text-brand">CapnoHeadset™</strong> looks cool. It's a performance learning device that looks like it and acts like it. It's light (1 oz) and comfortable. It sits on your ears and wraps around the back of your head.</p>
        <p>It connects to its no-hassle attachable <strong className="text-brand">CapnoSensor™</strong> (a micro-CO₂ sensor with microelectronics) that comfortably clips to your nose. Together, they stream real-time data for immediate display and analysis on computers, tablets, and cellphones, and <em><strong>they also collect and save data independently of external devices for later upload.</strong></em> This CapnoSensor™ connects to the CapnoHeadset™ with a narrow, flexible, translucent flat wire by magnet and is replaceable, when necessary or desired, in seconds.</p>
        <p>There are no consumables (e.g., cannulas), although you can replace CapnoSensors™ for whatever reason at any time, e.g., assigning sensors to specific individuals. These sensors do not require manual zero calibration. Water and particles are never an issue. CO₂ calibration is not necessary; if in doubt, simply replace the CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>CapnoSoftware™ operates on PC and Apple computers. Its App Module operates on cellphones (Android and iPhones) and tablets (including iPads).</p>
        <p>As described elsewhere, CapnoSoftware is modular. It consists of software application <strong className="text-brand">MODULES</strong> that comprise breathing learning systems, <strong className="text-brand">CapnoSystems</strong>, that users can customize or purchase in recommended configurations based on user-defined preferences.</p>
        <p>It includes numerous feedback screens of immediate, real-time breathing physiology, including raw PCO₂, capnogram graphic, end-tidal CO₂ (PetCO₂), breathing rate, capnia index (CO₂ deficit index), gasping, breathholding, and aborted breaths.</p>
        <p><em><strong>It manages up to six independent CapnoHeadsets™ and HRV devices simultaneously</strong></em> for doing group work (with the Groupwork Module).</p>
        <p><em><strong>It auto-connects to third-party wearable HRV, EMG, and SpO₂ Bluetooth devices</strong></em>, then displays, integrates, and records their signal outputs with live and recorded CapnoGO™ breathing data.</p>
        <p><strong>HELP:</strong> Read <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), watch the numerous video tutorials available within the software, study the detailed manual, request answers from our AI about software operations and features, and subscribe to our live consultation software support services.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>The CapnoDatabase™ consists of two (mutually exclusive) comprehensive HIPAA-compliant Cloud-based database systems:</p>
        <p><strong>(1) the basic <span className="text-brand">Report Module</span> for:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>viewing data reports</li>
          <li>editing data reports</li>
          <li>downloading reports</li>
          <li>printing data reports</li>
        </ul>
        <p><strong>(2) the comprehensive <span className="text-brand">Management Module</span> for:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>creating, viewing, downloading, assembling, and printing reports</li>
          <li>managing and tracking multiple Trainers and their Clients</li>
          <li>tracking multiple instruments and rental business details</li>
          <li>groupwork data reports</li>
          <li>filling out, saving, uploading, downloading, and printing session forms</li>
          <li>independent CLIENT login for accessing data, reports, and forms</li>
          <li>independent TRAINER login for accessing data, reports, and forms</li>
          <li>offline data analysis and report-making tools</li>
          <li>numerous data report editing features</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Computer Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">It includes PC and Apple software and comes with all CapnoSystems.</p>
        <p>The Computer Module includes breathing testing protocols, task challenges, live signal and history displays, display management tools, screen management tools, signal management tools, breathing template training, biofeedback training screens, screen and graph image capturing (snapshots), live-session text-note taking, live-session audio-note taking, saving notes and snapshots to a desktop folder (independently of data recording), auditory feedback, verbal feedback, background monitoring (e.g., while working on your computer), signal threshold management, live graph annotation, third-party Bluetooth SpO₂ sensor integration, creating multiple data records within recorded sessions, and numerous screen and display features such as freeze signal, X-axis absolute vs. clock time, font size adjustment, and PetCO₂ - estimated PaCO₂ toggling.</p>
      </div>
    ),
  },
  13: {
    title: 'Advanced Features Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Includes many useful features, including tethering with other users.</p>
        <p>In addition to the standard features of the Computer Module, the Advanced Features Module provides numerous additional software features, including adding accompanying history graphs to live signal screens (e.g., breaths per minute and capnia index), superimposition of multiple signals on the same graph (e.g., PCO₂ with HRV), estimated arterial PetCO₂ (PaCO₂) biofeedback, alternative visual biofeedback options (signal and background color changes), creating/saving automated task sequences (e.g., baseline, stressor, recovery), multiple means or median digital displays above live graphs (the Name Bar), digital presentation of related signal values above live graphs, e.g., breaths per minute (the Corollary Bar), a "clear screen" option, signal measurement-unit alternatives (mmHg, kPa, %), Y-axis positioning (left or right side of a graph), grid line presentation on graphs (YES/NO), signal-display options (e.g., lines, bars), signal color assignment, signal-hiding control (ON, OFF), threshold display options (e.g., colors and background), saving alternate initial screen default options, <strong>and tethering with third-party CapnoGO™ owners</strong>, that is, saving data coming from client instruments in practitioner Cloud accounts.</p>
        <p className="italic font-semibold">Tethering means linking your CapnoGO™ to another person's CapnoGO™. It requires the Clients Module.</p>
      </div>
    ),
  },
  14: {
    title: 'Cellphone Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Practice CapnoLearning in the field.</p>
        <p>Many users prefer working on tablets and cell phones rather than computers. Working on a computer may also be inconvenient or even impossible. The cell phone app works with both Android and iPhones and can be downloaded from the Apple App Store or the Play Store. Data is stored in either the Report Module or the Management Module.</p>
        <p>Cellphone Module real-time monitoring, biofeedback, and data recording include raw PCO₂ (capnogram), PetCO₂, capnia index, breaths per minute, and third-party SpO₂ and HRV physiology <b>(with HRV Module only)</b>.
        </p>
        <p>
           App features include breathing template training, testing protocols (e.g., breathing rates), task challenge options, text and audio note taking, screen capturing (snapshots), signal and threshold controls (e.g., freeze function), verbal feedback settings, digital readouts (e.g., SpO₂), Client and Trainer selection (with Client and Trainer Modules only), and data upload function from CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Collect client data, text notes, audio notes, and snapshots. Make reports.</p>
        <p>Practitioners providing breathing assessment and learning services will necessarily want to collect session data and generate session reports for specific clients, or in the case of other users — family, friends, and colleagues. This Module provides this capability. Without it, you can only record data and save information under one name (Self).</p>
        <p>You can create and edit Client Profiles and save raw data, session notes, screen snapshots, and audio notes in your CapnoDatabase™ Report Module. You can select an existing Client or create a new Client before or after entering live screens. You may also provide your Client with a unique database login to view their own data and reports.</p>
      </div>
    ),
  },
  16: {
    title: 'E-sports Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Track respiration (CO₂) at times of failure and success while gaming. Record reaction time, attention time, and accuracy.</p>
        <p>The Module integrates CapnoLearning® with professional E-sports gaming, including <em>League of Legends</em>, <em>Counter-Strike 2</em>, and <em>Dota 2</em>. The Module tracks CO₂ in real time while playing games and identifies breathing habits triggered by specific events (e.g., loss of points) that seriously compromise respiration — that is, overbreathing that results in hypocapnia.</p>
        <p>Specifically, it measures the effects of hypocapnia on reaction time, attention time, and accuracy at critical points in the games. It then provides gamers with tools and automated practicums for learning to disengage dysfunctional habits, disable the habit triggers, and establish new habits that optimize respiration and improve performance.</p>
        <p>Besides the performance measurements listed above, it may also improve short-term memory and strategic decision-making, as well as reduce performance anxiety and other compromising emotions, e.g., anger triggered by hypocapnia.</p>
        <p className="font-semibold italic text-gray-600">NOTE: The CapnoGO™ E-sports System also includes a locked version of the Computer Module; using additional Modules requires buying the unlocked version of the Computer Module ($250.00).</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Work simultaneously with up to six CapnoGO instruments, including HRV, in workshop environments.</p>
        <p>Many practitioners work with clients in group settings. In some groups, members share their personal breathing physiology with each other and learn from one another under the guidance of a practitioner, e.g., pregnant women. In other groups, practitioners monitor members' physiology as they encounter the same challenge or perform the same activity, e.g., first responders and athletes. This module supports live observation of breathing behavior and HRV for up to six subjects at a time. Unique group work reports, including digital and graphic reports, are then available in the CapnoDatabase™ (Management Module).</p>
        <p className="italic font-semibold">This Module requires the Client and Management Modules.</p>
      </div>
    ),
  },
  18: {
    title: 'HRV Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Link your CapnoSoftware and Cellphone Module with third-party HRV devices. Integrate live HRV with live breathing physiology and data reports.</p>
        <p>People worldwide are doing HRV training, of which breathing training is an important part, for stress and emotional management. The HRV Module imports ECG or PPG data from third-party Bluetooth sensor manufacturers, e.g., the Polar Belt (available on Amazon), and expands CapnoSoftware™ capability to include comprehensive HRV biofeedback training in combination with CapnoLearning®.</p>
        <p>It integrates personal and professional applications of HRV training with PCO₂ monitoring on computers, tablets, and cell phones. Graphs include real-time beat-to-beat heart rate, respiratory sinus arrhythmia (RSA) amplitude, signal histories (live streaming of means or medians), R-R interval times (tachograph), FFT graphics (spectral analysis), individual bandwidths (VLF, LF, and HF), and indices of activation, parasympathetic tone, and parasympathetic reserve.</p>
        <p>Screens include multiple graphs of these same signals with breathing physiology, e.g., raw PCO₂ and PetCO₂. The Cellphone Module App provides a simplified version of the above.</p>
        <p className="italic font-semibold">This Module requires third-party Bluetooth HRV devices, e.g., the Polar Belt (H9 and H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Management Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Provides comprehensive practice management functions for offering breathing services.</p>
        <p>The Management Module replaces the Reports Module and, when combined with Client, Trainer, and Groupwork Modules, provides for comprehensive management of people, activities, and data, including clients, sessions, multiple trainers, multiple instruments, groupwork, in-the-field tracking, instrument rentals, tethering to independent instruments, forms and their completion, automated report assembly, and homework assignments.</p>
        <p>Colleague trainers have their own logins and can track their own clients, who can also log in to view their session data, practitioner reports, and completed forms. ADMIN (owner) can track all trainers, instruments, clients, and sessions. This Module is accessible from within both the computer CapnoSoftware™ and the Cellphone App.</p>
        <p>There are numerous preconfigured session reports to choose from, both individual and group, that can be reconfigured and saved. Practitioners can choose specific records and auto-assemble them into a single comprehensive report, e.g., session and report notes, session and report snapshots, completed forms, numerical data, graphs, and annotations.</p>
        <p>CapnoDatabase™ report-making <strong>tools in the Cloud may ALSO be used to create the same reports with data located offline on a computer</strong> rather than in the Cloud account.</p>
      </div>
    ),
  },
  20: {
    title: 'Muscles (EMG) Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Integrate the CapnoSoftware with Bluetooth third-party EMG sensors. Observe live muscle activity during CapnoLearning.</p>
        <p>Most biofeedback practitioners include muscle (EMG, electromyographic) biofeedback training while doing breathing biofeedback with their clients. This Module imports up to four EMG signals simultaneously from third-party Bluetooth EMG sensor manufacturers.</p>
        <p>This Module expands CapnoSoftware™ capability to include multi-channel EMG biofeedback training, combined with breathing physiology from CapnoGO™ and HRV physiology from the HRV Module (if present). It provides multi-graph EMG feedback screens, EMG history graphs, and left-right EMG training graphs. The Module also expands the CapnoDatabase™ to include EMG data reports in combination with breathing (and HRV, if present) physiology.</p>
        <p className="italic font-semibold">The EMG sensors must be purchased directly from the manufacturer, e.g., ANR at <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Practicums Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Practicums presented in the CapnoLearning book are automated for personal learning and client homework assignments.</p>
        <p>The book <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) describes 14 practicums for both self- and client-breathing habit assessment and CapnoLearning®. The Practicums Module brings automated versions of all 14 practicums to the CapnoSoftware™ along with automated step-by-step instructions and post-practicum questionnaires. As both practicum and questionnaire data are collected over repeated sessions, progress (or lack thereof) is presented in both digital and graphic formats.</p>
        <p>Reports can be accessed both in the computer software itself and in the CapnoDatabase™ Report and Management Modules.</p>
      </div>
    ),
  },
  22: {
    title: 'Reports Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">It provides PDF reports for all CapnoSystems. If present, the Management Module replaces the Reports Module.</p>
        <p>The Reports Module includes preconfigured reports that can be customized, saved as PDF files, and printed; access to session notes, audio notes, snapshots, and Zoom recordings; numerous graph controls (e.g., annotating, scrolling, zooming), numerical data table viewing and printing, graph linking, viewing multiple data records within specific sessions, and live-signal playback; and taking report notes and snapshots of recorded data to be included in PDF reports. This Module is accessible from within both the computer CapnoSoftware™ and the cellphone App.</p>
      </div>
    ),
  },
  23: {
    title: 'Trainers Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Associate practitioners and their clients become part of your CapnoSystem.</p>
        <p>Many practitioners work with colleagues in the same organization who may be using the same CapnoGO™ instrument or additional instruments owned by the same organization.</p>
        <p>This Module provides multiple practitioners (Trainers) with their own login to the same ADMIN (owner) account for working with their own clients. This makes it possible to track and review the work of colleague practitioners (trainers) with their clients as may be required/desired by ADMIN.</p>
        <p className="italic font-semibold">The Trainer Module requires both the Clients Module and the Management Module.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">for anyone interested in their own breathing<br />respiratory self-awareness, self-exploration, and self-regulation</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDES:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ with one CapnoSensor™</li>
            <li>CapnoSoftware™, Computer Module (Apple and/or PC software)</li>
            <li>CapnoDatabase™, Report Module (with Cloud account)</li>
            <li>One-year free Software &amp; Cloud Subscription</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Price: $995.00</p> */}
          <p className="text-gray-500 text-xs">Annual Software &amp; Cloud Subscription: $60.00 (first year free)</p>
          <p className="text-gray-500 text-xs">(revisions, updates, Cloud account)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">for professional and serious gamers<br />Improving performance - physical, cognitive, and emotional</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDES:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ with one CapnoSensor™</li>
            <li>CapnoSoftware™, E-sports Application Module (Apple and/or PC software)</li>
            <li>CapnoDatabase™, Report Module (Cloud Account)</li>
            <li>One-year free Software &amp; Cloud Subscription</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">NOTE: E-sports customers purchasing additional modules must also purchase the unlocked Computer Module.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Price: $995.00</p> */}
          <p className="text-gray-500 text-xs">Annual Software &amp; Cloud Subscription: $60.00 (first year free)</p>
          <p className="text-gray-500 text-xs">(revisions, updates, Cloud account)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Advanced System',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">for solo practitioners providing<br />breathing learning services for clients</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDES:</p>
          <p>CapnoGO Basic with</p>
          <p className="font-bold italic mt-1">Four additional Modules</p>
          <ul className="space-y-1 mt-1">
            <li>Advanced Features Module (free)</li>
            <li>Cellphone Module</li>
            <li>Clients Module</li>
            <li>Practicums Module</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Price: $1,745.00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Professional System',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">for businesses offering breathing learning services,<br />while managing people, activities, and technology</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDES:</p>
          <p>CapnoGO Basic with</p>
          <p className="font-bold italic mt-1">SEVEN additional Modules with additional services</p>
          <ul className="space-y-1 mt-1">
            <li>Advanced Features Module (free)</li>
            <li>Cellphone Module</li>
            <li>Clients Module</li>
            <li>HRV Module</li>
            <li>Practicums Module</li>
            <li>Management (Database) Module</li>
            <li>Trainers Module</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Extended Warranty (two years and accidental damage)</li>
            <li>One-year free Live Tech Support - four appointments ($195.00 thereafter)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Price: $2,495.00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Which CapnoSystem™ — Advanced or Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>The CapnoSystem™ Professional is for practitioners, trainers, and consultants who provide breathing services as an integral part of their businesses, e.g., performance counseling. If <strong>any number</strong> of the following features/functions ring true for you, we recommend a CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'A comprehensive system for managing breathing services sounds ideal.',
            'We plan to use multiple instruments in our business, e.g., in a fitness center.',
            'More than one practitioner will be using the CapnoGO™.',
            'We plan to collect data in the field, not just onsite.',
            'Clients will need their own logins to see their data and reports.',
            'We plan to rent CapnoGO™ instruments to clients.',
            'Customizing and automating data reports is important to us.',
            'It is essential that we can create data reports offline, not just in the Cloud.',
            'Built-in Interview Forms for clients and trainers would be helpful to us.',
            'We will be using the CapnoGO™ for research purposes.',
            'Multimodality work, i.e., EMG and HRV, is basic to our services.',
            'Group Work with multiple clients and instruments fits our service model.',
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
    title: 'CapnoGO™ Group System',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">for simultaneous observation of breathing physiology<br />in multiple players during group interactions</p>
        <div>
          <p className="font-bold underline mb-2">INCLUDES:</p>
          <p>CapnoGO Basic with</p>
          <p className="font-bold italic mt-1">Four additional Modules</p>
          <ul className="space-y-1 mt-1">
            <li>Advanced Features Module (free)</li>
            <li>Clients Module</li>
            <li>Group Module</li>
            <li>Management Module</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Price: $1,745.00, each CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">each CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 to 6 CapnoGO instruments</p>
          <p className="text-gray-500 text-xs">2 to 6 HRV Bluetooth sensors (with HRV Module)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'The CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>The CapnoSensor is a disposable microsensor. If your instrument is out of calibration or the CO₂ signal does not read correctly, discard the sensor and replace it with another one.</p>
        <p><strong>Personal use:</strong> You may use a single sensor indefinitely for personal use. You may clean the sensor with 70% isopropyl alcohol. Use a spray bottle to do so. Follow instructions that come with the CapnoSensor™.</p>
        <p><strong>Professional use:</strong> Assign a CapnoSensor™ to a client. Make sure they understand that it is for their use only. Include the cost in your fee, or charge for it separately. Give or sell it to your client. Write their name on the bag that comes with the CapnoSensor™. You can use it indefinitely with the same client. Do NOT use the same CapnoSensor™ with multiple clients.</p>
        {/* <p className="font-semibold text-brand">You can buy packs of five CapnoSensors™ for $295.00.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Multiple Instruments',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Application Modules are components of specific instruments. When purchased, they are assigned to specific CapnoHeadsets™. Each instrument requires its own Module configuration.</p>
        <p><em><strong>If you decide to purchase additional instruments</strong></em>, you may elect to set up <strong>INDEPENDENT</strong> accounts for each of them <strong>OR</strong> include them in the <strong>SAME</strong> account. If you include them in the same account, the data for all of them is managed together under the same login credentials. To configure multiple systems within the same account, configure each CapnoGO instrument with at least the following three Modules: Advanced Features, Clients, and Management.</p>
        <p>If you add an HRV Module to one CapnoGO system, for example, but not to the others, HRV work will be possible only while using that instrument. Linking two CapnoGO™ instruments configured as Advanced Systems, for example, requires buying two Management Modules, one for each Advanced System.</p>
      </div>
    ),
  },
  33: {
    title: 'Annual Subscriptions',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Software &amp; Cloud Subscription: $60.00</p>
          <p className="italic mb-2">Includes the following services:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>AI support</li>
            <li>Software updates</li>
            <li>Software revisions</li>
            <li>Database Cloud Account</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Tech Support: $195.00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Live software and App support by appointment</li>
            <li>Includes four appointments</li>
            <li className="text-red-600 font-medium">This service does NOT include breathing consultation.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Extended Warranty',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">UPGRADES</p>
          <ul className="space-y-1">
            <li>Basic to Advanced Upgrade: $750.00</li>
            <li>Basic to Professional Upgrade: $1,500</li>
            <li>Advanced to Professional Upgrade: $750.00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensors™</p>
          <ul className="space-y-1">
            <li>Single: $69.00</li>
            <li>Pack of Five: $295.00 ($59.00 each)</li>
            <li>Ten: $550.00 ($55.00 each)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">EXTENDED WARRANTY</p> */}
          <ul className="space-y-1">
            <li>Must be purchased with CapnoGO™</li>
            <li>Two years, $145.00</li>
            <li>Accidental damage</li>
            <li>Not including disposable CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

// Per-language slide overrides. Populate a language's entry with only the
// slide ids that have been translated for it — anything not listed here
// (including entire languages) falls back to EN_SLIDES.
const TRANSLATED_SLIDES: Partial<Record<Language, Partial<Record<number, SlideData>>>> = {
  it,
  es,
  fr,
  de,
  pt,
  'pt-BR': ptBR,
  nl,
  pl,
  ru,
  ja,
  'zh-Hans': zhHans,
  'zh-Hant': zhHant,
  ko,
  ar,
  he,
  tr,
  th,
  vi,
  id,
  fil,
  sv,
  no,
  da,
  fi,
  cs,
  hu,
  ro,
  bg,
  hr,
  el,
  sk,
  sl,
}

export function getSlides(language: Language): Record<number, SlideData> {
  const overrides = TRANSLATED_SLIDES[language]
  if (!overrides) return EN_SLIDES
  return { ...EN_SLIDES, ...overrides } as Record<number, SlideData>
}
