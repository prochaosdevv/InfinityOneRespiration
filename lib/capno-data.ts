import type { Language } from '@/context/language-context'
import es from '@/data/translations/capno-data/es'
import fr from '@/data/translations/capno-data/fr'
import de from '@/data/translations/capno-data/de'
import it from '@/data/translations/capno-data/it'
import pt from '@/data/translations/capno-data/pt'
import ptBR from '@/data/translations/capno-data/pt-BR'
import nl from '@/data/translations/capno-data/nl'
import pl from '@/data/translations/capno-data/pl'
import ru from '@/data/translations/capno-data/ru'
import ja from '@/data/translations/capno-data/ja'
import zhHans from '@/data/translations/capno-data/zh-Hans'
import zhHant from '@/data/translations/capno-data/zh-Hant'
import ko from '@/data/translations/capno-data/ko'
import ar from '@/data/translations/capno-data/ar'
import he from '@/data/translations/capno-data/he'
import tr from '@/data/translations/capno-data/tr'
import th from '@/data/translations/capno-data/th'
import vi from '@/data/translations/capno-data/vi'
import id from '@/data/translations/capno-data/id'
import fil from '@/data/translations/capno-data/fil'
import sv from '@/data/translations/capno-data/sv'
import no from '@/data/translations/capno-data/no'
import da from '@/data/translations/capno-data/da'
import fi from '@/data/translations/capno-data/fi'
import cs from '@/data/translations/capno-data/cs'
import hu from '@/data/translations/capno-data/hu'
import ro from '@/data/translations/capno-data/ro'
import bg from '@/data/translations/capno-data/bg'
import hr from '@/data/translations/capno-data/hr'
import el from '@/data/translations/capno-data/el'
import sk from '@/data/translations/capno-data/sk'
import sl from '@/data/translations/capno-data/sl'

export const DISTRIBUTOR_URL = 'https://distributor.capnolearning.com/login'

export interface CapnoModule {
  id: string
  name: string
  price: string
  tagline: string
  paragraphs: string[]
  requires?: string
  requiresColor?: 'red' | 'purple'
}

export const modules: CapnoModule[] = [
  {
    id: 'advanced-features',
    name: 'Advanced Features Module',
    price: '$250.00',
    tagline: 'Includes many useful features, including tethering with other users.',
    paragraphs: [
      'In addition to the standard features of the Computer Module, the Advanced Features Module provides numerous additional software features, including adding accompanying history graphs to live signal screens (e.g., breaths per minute and capnia index), superimposition of multiple signals on the same graph (e.g., PCO₂ with HRV), estimated arterial PetCO₂ (PaCO₂) biofeedback, alternative visual biofeedback options (signal and background color changes), creating/saving automated task sequences (e.g., baseline, stressor, recovery), multiple means or median digital displays above live graphs (the Name Bar), digital presentation of related signal values above live graphs, e.g., breaths per minute (the Corollary Bar), a "clear screen" option, signal measurement-unit alternatives (mmHg, kPa, %), Y-axis positioning (left or right side of a graph), grid line presentation on graphs (YES/NO), signal-display options (e.g., lines, bars), signal color assignment, signal-hiding control (ON, OFF), threshold display options (e.g., colors and background), saving alternate initial screen default options, and tethering with third-party CapnoGO™ owners, that is, saving data coming from client instruments in practitioner Cloud accounts.',
    ],
    requires: 'Tethering means linking your CapnoGO™ to another person’s CapnoGO™. It requires the Clients Module.',
    requiresColor: 'purple',
  },
  {
    id: 'cellphone',
    name: 'Cellphone Module',
    price: '$250.00',
    tagline: 'Practice CapnoLearning in the field.',
    paragraphs: [
      'Many users prefer working on tablets and cell phones rather than computers. Working on a computer may also be inconvenient or even impossible. The cell phone app works with both Android and iPhones and can be downloaded from the Apple App Store or the Play Store. Data is stored in either the Report Module or the Management Module.',
      'Cellphone Module real-time monitoring, biofeedback, and data recording include raw PCO₂ (capnogram), PetCO₂, capnia index, breaths per minute, and third-party SpO₂ and HRV physiology (§with HRV Module only§).',
      'App features include breathing template training, testing protocols (e.g., breathing rates), task challenge options, text and audio note taking, screen capturing (snapshots), signal and threshold controls (e.g., freeze function), verbal feedback settings, digital readouts (e.g., SpO₂), Client and Trainer selection (with Client and Trainer Modules only), and data upload function from CapnoHeadset™.',
    ],
  },
  {
    id: 'clients',
    name: 'Clients Module',
    price: '$250.00',
    tagline: 'Collect client data, text notes, audio notes, and snapshots. Make reports.',
    paragraphs: [
      'Practitioners providing breathing assessment and learning services will necessarily want to collect session data and generate session reports for specific clients, or in the case of other users - family, friends, and colleagues. This Module provides this capability. Without it, you can only record data and save information under one name (Self). You can create and edit Client Profiles and save raw data, session notes, screen snapshots, and audio notes in your CapnoDatabase™ Report Module. You can select an existing Client or create a new Client before or after entering live screens. You may also provide your Client with a unique database login to view their own data and reports.',
    ],
  },
  {
    id: 'basic',
    name: 'Computer Module',
    price: 'Included',
    tagline: 'It includes PC and Apple software and comes with all CapnoSystems.',
    paragraphs: [
      'The Computer Module includes breathing testing protocols, task challenges, live signal and history displays, display management tools, screen management tools, signal management tools, breathing template training, biofeedback training screens, screen and graph image capturing (snapshots), live-session text-note taking, live-session audio-note taking, saving notes and snapshots to a desktop folder (independently of data recording), auditory feedback, verbal feedback, background monitoring (e.g., while working on your computer), signal threshold management, live graph annotation, third-party Bluetooth SpO₂ sensor integration, creating multiple data records within recorded sessions, and numerous screen and display features such as freeze signal, X-axis absolute vs. clock time, font size adjustment, and PetCO₂ - estimated PaCO₂ toggling.',
    ],
  },
  {
    id: 'esports',
    name: 'E-sports Module',
    price: '$250.00',
    tagline: 'Track respiration (CO₂) at times of failure and success while gaming.\nRecord reaction time, attention time, and accuracy.',
    paragraphs: [
      'The Module integrates CapnoLearning® with professional E-sports gaming, including League of Legends, Counter-Strike 2, and Dota 2. The Module tracks CO₂ in real time while playing games and identifies breathing habits triggered by specific events (e.g., loss of points) that seriously compromise respiration - that is, overbreathing that results in hypocapnia.',
      'Specifically, it measures the effects of hypocapnia on reaction time, attention time, and accuracy at critical points in the games. It then provides gamers with tools and automated practicums for learning to disengage dysfunctional habits, disable the habit triggers, and establish new habits that optimize respiration and improve performance.',
      'Besides the performance measurements listed above, it may also improve short-term memory and strategic decision-making, as well as reduce performance anxiety and other compromising emotions, e.g., anger triggered by hypocapnia.',
    ],
    requires: 'NOTE: The CapnoGO™ E-sports System also includes a locked version of the Computer Module; using additional Modules requires buying the unlocked version of the Computer Module ($250.00).',
    requiresColor: 'red',
  },
  {
    id: 'groupwork',
    name: 'Groupwork Module',
    price: '$250.00',
    tagline: 'Work simultaneously with up to six CapnoGO instruments,\nincluding HRV, in workshop environments.',
    paragraphs: [
      'Many practitioners work with clients in group settings. In some groups, members share their personal breathing physiology with each other and learn from one another under the guidance of a practitioner, e.g., pregnant women. In other groups, practitioners monitor members’ physiology as they encounter the same challenge or perform the same activity, e.g., first responders and athletes. This module supports live observation of breathing behavior and HRV for up to six subjects at a time. Unique group work reports, including digital and graphic reports, are then available in the CapnoDatabase™ (Management Module).',
    ],
    requires: 'This Module requires the Client and Management Modules.',
    requiresColor: 'red',
  },
  {
    id: 'hrv',
    name: 'HRV Module',
    price: '$250.00',
    tagline: 'Link your CapnoSoftware and Cellphone Module with third-party HRV devices.\nIntegrate live HRV with live breathing physiology and data reports.',
    paragraphs: [
      'People worldwide are doing HRV training, of which breathing training is an important part, for stress and emotional management. The HRV Module imports ECG or PPG data from third-party Bluetooth sensor manufacturers, e.g., the Polar Belt (available on Amazon), and expands CapnoSoftware™ capability to include comprehensive HRV biofeedback training in combination with CapnoLearning®.',
      'It integrates personal and professional applications of HRV training with PCO₂ monitoring on computers, tablets, and cell phones. Graphs include real-time beat-to-beat heart rate, respiratory sinus arrhythmia (RSA) amplitude, signal histories (live streaming of means or medians), R-R interval times (tachograph), FFT graphics (spectral analysis), individual bandwidths (VLF, LF, and HF), and indices of activation, parasympathetic tone, and parasympathetic reserve.',
      'Screens include multiple graphs of these same signals with breathing physiology, e.g., raw PCO₂ and PetCO₂. The Cellphone Module App provides a simplified version of the above.',
    ],
    requires: 'This Module requires third-party Bluetooth HRV devices, e.g., the Polar Belt (H9 and H10).',
    requiresColor: 'red',
  },
  {
    id: 'management',
    name: 'Management Module',
    price: '$250.00',
    tagline: 'Provides comprehensive practice management functions\nfor offering breathing services.',
    paragraphs: [
      'The Management Module replaces the Reports Module and, when combined with Client, Trainer, and Groupwork Modules, provides for comprehensive management of people, activities, and data, including clients, sessions, multiple trainers, multiple instruments, groupwork, in-the-field tracking, instrument rentals, tethering to independent instruments, forms and their completion, automated report assembly, and homework assignments.',
      'Colleague trainers have their own logins and can track their own clients, who can also log in to view their session data, practitioner reports, and completed forms. ADMIN (owner) can track all trainers, instruments, clients, and sessions. This Module is accessible from within both the computer CapnoSoftware™ and the Cellphone App.',
      'Numerous preconfigured session reports are available for both individual and group sessions, which can be saved and reconfigured. Practitioners can choose specific records and auto-assemble them into a single comprehensive report, e.g., session and report notes, session and report snapshots, completed forms, numerical data, graphs, and annotations. CapnoDatabase™ report-making tools in the Cloud may ALSO be used to create the same reports with data located offline on a computer rather than in the Cloud account.',
    ],
  },
  {
    id: 'muscles',
    name: 'Muscles (EMG) Module',
    price: '$250.00',
    tagline: 'Integrate the CapnoSoftware with Bluetooth third-party EMG sensors.\nObserve live muscle activity during CapnoLearning,',
    paragraphs: [
      'Most biofeedback practitioners include muscle (EMG, electromyographic) biofeedback training while doing breathing biofeedback with their clients. This Module imports up to four EMG signals simultaneously from third-party Bluetooth EMG sensor manufacturers.',
      'This Module expands CapnoSoftware™ capability to include multi-channel EMG biofeedback training, combined with breathing physiology from CapnoGO™ and HRV physiology from the HRV Module (if present). It provides multi-graph EMG feedback screens, EMG history graphs, and left-right EMG training graphs. The Module also expands the CapnoDatabase™ to include EMG data reports in combination with breathing (and HRV, if present) physiology.',
    ],
    requires: 'The EMG sensors must be purchased directly from the manufacturer, e.g., ANR at www.anrcorp.com.',
    requiresColor: 'purple',
  },
  {
    id: 'practicums',
    name: 'Practicums Module',
    price: '$250.00',
    tagline: 'Practicums presented in the CapnoLearning book are automated\nfor personal learning and client homework assignments.',
    paragraphs: [
      'The book CapnoLearning: An Introductory Guide (Litchfield & Reamer 2023) describes 14 practicums for both self- and client-breathing habit assessment and CapnoLearning®. The Practicums Module brings automated versions of all 14 practicums to the CapnoSoftware™ along with automated step-by-step instructions and post-practicum questionnaires. As both practicum and questionnaire data are collected over repeated sessions, progress (or lack thereof) is presented in both digital and graphic formats.',
      'Reports can be accessed both in the computer software itself and in the CapnoDatabase™ Report and Management Modules.',
    ],
  },
  {
    id: 'reports',
    name: 'Reports Module',
    price: 'Included',
    tagline: 'It provides PDF reports for all CapnoSystems.\nIf present, the Management Module replaces the Reports Module.',
    paragraphs: [
      'The Reports Module includes preconfigured reports that can be customized, saved as PDF files, and printed; access to session notes, audio notes, snapshots, and Zoom recordings; numerous graph controls (e.g., annotating, scrolling, zooming), numerical data table viewing and printing, graph linking, viewing multiple data records within specific sessions, and live-signal playback; and taking report notes and snapshots of recorded data to be included in PDF reports. This Module is accessible from within both the computer CapnoSoftware™ and the cellphone App.',
    ],
  },
  {
    id: 'trainers',
    name: 'Trainers Module',
    price: '$250.00',
    tagline: 'Associate practitioners and their clients \nbecome part of your CapnoSystem.',
    paragraphs: [
      'Many practitioners work with colleagues in the same organization who may be using the same CapnoGO™ instrument or additional instruments owned by the same organization.',
      'This Module provides multiple practitioners (Trainers) with their own login to the same ADMIN (owner) account for working with their own clients. This makes it possible to track and review the work of colleague practitioners (trainers) with their clients as may be required/desired by ADMIN.',
    ],
    requires: 'The Trainer Module requires both the Clients Module and the Management Module.',
    requiresColor: 'red',
  },
]

export interface CapnoSystem {
  id: string
  name: string
  price: string
  subtitle: string
  includes: string[]
  subscriptions: string[]
  note?: string
}

export const systems: CapnoSystem[] = [
  {
    id: 'basic',
    name: 'CapnoGO™ Basic',
    price: '$995.00',
    subtitle: 'For anyone interested in their own breathing\nrespiratory self-awareness, self-exploration, and self-regulation.',
    includes: [
      'CapnoHeadset™ with one CapnoSensor™',
      'CapnoSoftware™, Computer Module (Apple and/or PC software)',
      'CapnoDatabase™, Report Module (with Cloud database account)',
      'One-year free Software & Cloud Subscription ($60.00 thereafter)',
    ],
    subscriptions: ['Annual Software & Cloud Subscription: $60.00 (first year free)'],
  },
  {
    id: 'esports',
    name: 'CapnoGO™ E-sports',
    price: '$995.00',
    subtitle: 'For professional and serious gamers\nImproving performance - physical, cognitive, and emotional.',
    includes: [
      'CapnoHeadset™ with one CapnoSensor™',
      'CapnoSoftware™, E-sports Application Module (Apple and/or PC software)',
      'CapnoDatabase™, Report Module (Cloud Account)',
      'One-year free Software & Cloud Subscription ($60.00 thereafter)',
    ],
    subscriptions: ['Annual Software & Cloud Subscription: $60.00 (first year free)'],
    note: 'NOTE: E-sports customers purchasing additional modules must also purchase the unlocked Computer Module.',
  },
  {
    id: 'advanced',
    name: 'CapnoGO™ Advanced System',
    price: '$1,745.00',
    subtitle: 'For solo practitioners providing \nbreathing learning services for clients.',
    includes: [
      'CapnoGO Basic with four additional Modules:',
      '— Advanced Features Module (free)',
      '— Cellphone Module',
      '— Clients Module',
      '— Practicums Module',
    ],
    subscriptions: ['Annual Software & Cloud Subscription: $60.00 (first year free)'],
  },
  {
    id: 'professional',
    name: 'CapnoGO™ Professional System',
    price: '$2,495.00',
    subtitle: 'For businesses offering breathing learning services, \nwhile managing people, activities, and technology.',
    includes: [
      'CapnoGO Basic with seven additional Modules and services:',
      '— Advanced Features Module (free)',
      '— Cellphone Module',
      '— Clients Module',
      '— HRV Module',
      '— Practicums Module',
      '— Management (Database) Module',
      '— Trainers Module',
      '— Extended Warranty (two years and accidental damage)',
    ],
    subscriptions: [
      'Annual Software & Cloud Subscription: $60.00 (first year free)',
      'One-year free Live Tech Support — four appointments ($195.00 thereafter)',
    ],
  },
  {
    id: 'group',
    name: 'CapnoGO™ Group System',
    price: '$1,745.00 each',
    subtitle: 'For simultaneous observation of breathing physiology\nin multiple players during group interactions.',
    includes: [
      'Each instrument includes:',
      'CapnoHeadset™ with one CapnoSensor™',
      'CapnoSoftware™, Computer Module + CapnoDatabase™ Report Module',
      'Four additional Modules, one for free:',
      '— Advanced Features Module (free)',
      '— Clients Module',
      '— Group Module',
      '— Management Module',
    ],
    subscriptions: [
      'Annual Software & Cloud Subscription: $60.00 per instrument (first year free)',
      '2 to 6 CapnoGO instruments',
      '2 to 6 HRV Bluetooth sensors (with HRV Module)',
    ],
  },
]

export const professionalCriteria = [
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
]

// --- Phase 2 i18n -----------------------------------------------------
//
// modules/systems/professionalCriteria above remain the English base/
// fallback (also still used directly by components not yet converted to
// the language-aware getters below). Per-language overrides live in
// data/translations/capno-data/*.ts — a language only needs to supply the
// module/system ids and fields it has translated; anything missing falls
// back to English automatically via getModules()/getSystems()/
// getProfessionalCriteria(), mirroring getSlides() in data/slides.tsx.

export interface CapnoModuleTranslation {
  name?: string
  tagline?: string
  paragraphs?: string[]
  requires?: string
}

export interface CapnoSystemTranslation {
  name?: string
  subtitle?: string
  includes?: string[]
  subscriptions?: string[]
  note?: string
}

export interface CapnoDataTranslation {
  modules?: Partial<Record<string, CapnoModuleTranslation>>
  systems?: Partial<Record<string, CapnoSystemTranslation>>
  professionalCriteria?: string[]
}

const CAPNO_DATA_TRANSLATIONS: Partial<Record<Language, CapnoDataTranslation>> = {
  es,
  fr,
  de,
  it,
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

export function getModules(language: Language): CapnoModule[] {
  const overrides = CAPNO_DATA_TRANSLATIONS[language]?.modules
  if (!overrides) return modules
  return modules.map((m) => ({ ...m, ...(overrides[m.id] ?? {}) }))
}

export function getSystems(language: Language): CapnoSystem[] {
  const overrides = CAPNO_DATA_TRANSLATIONS[language]?.systems
  if (!overrides) return systems
  return systems.map((s) => ({ ...s, ...(overrides[s.id] ?? {}) }))
}

export function getProfessionalCriteria(language: Language): string[] {
  return CAPNO_DATA_TRANSLATIONS[language]?.professionalCriteria ?? professionalCriteria
}
