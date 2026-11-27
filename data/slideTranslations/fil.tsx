import type { SlideData } from '../slides'

// Filipino slide translations. Only slide ids present here override the
// English base — see getSlides() in data/slides.tsx.
const fil: Partial<Record<number, SlideData>> = {
  8: {
    title: 'CapnoHeadset™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Magandang tingnan ang <strong className="text-brand">CapnoHeadset™</strong>. Ito ay isang device para sa pag-aaral ng performance na ang itsura at gawain ay bagay sa layunin nito. Magaan (28 g) at komportable. Isinusuot ito sa mga tainga at pumapaikot sa likod ng ulo.</p>
        <p>Kumokonekta ito sa madaling matanggal na <strong className="text-brand">CapnoSensor™</strong> (isang micro-CO₂ sensor na may microelectronics) na komportableng nakakapit sa ilong. Hindi lamang ang dalawang ito magkasama ay nag-i-stream ng real-time na data para sa agarang pagpapakita at pagsusuri sa mga computer, tablet, at cellphone, kundi <em><strong>nangongolekta at nagse-save din ng data nang independyente sa mga panlabas na device para i-upload sa ibang pagkakataon.</strong></em> Ang CapnoSensor™ na ito ay kumokonekta sa CapnoHeadset™ sa pamamagitan ng makitid, flexible, at bahagyang transparent na patag na wire gamit ang magnet, at mapapalitan sa loob ng ilang segundo kung kailangan o gusto.</p>
        <p>Walang mga consumable (hal., cannulas), bagama't maaari mong palitan ang CapnoSensor™ anumang oras sa kahit anong dahilan, hal., para italaga ito sa isang partikular na tao. Ang sensor na ito ay hindi nangangailangan ng manual na zero calibration. Ang tubig at mga particle ay hindi kailanman naging problema. Hindi kinakailangan ang CO₂ calibration; kung may pagdududa, palitan lang ang CapnoSensor™.</p>
      </div>
    ),
  },
  9: {
    title: 'CapnoSoftware™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Gumagana ang CapnoSoftware™ sa PC at Apple computer. Ang App Module nito ay gumagana sa cellphone (Android at iPhone) at tablet (kasama ang iPad).</p>
        <p>Gaya ng inilarawan sa iba pang bahagi, modular ang CapnoSoftware. Binubuo ito ng Software Application <strong className="text-brand">MODULE</strong> na bumubuo sa breathing learning system, ang <strong className="text-brand">CapnoSystem</strong>, na maaaring i-customize o bilhin ng user sa mga inirerekomendang configuration ayon sa kanilang kagustuhan.</p>
        <p>Kasama dito ang maraming screen ng live, real-time na feedback ng respiratory physiology kabilang ang raw PCO₂, capnogram graphics, end tidal CO₂ (PetCO₂), breathing rate, capnia index (CO₂ deficit index), paghingal, pagpigil ng hininga, at mga naantalang paghinga.</p>
        <p><em><strong>Pinamamahalaan nito ang hanggang anim na independiyenteng CapnoHeadset™ at HRV device nang sabay-sabay</strong></em> para sa groupwork (gamit ang Groupwork Module).</p>
        <p><em><strong>Awtomatikong kumokonekta ito sa mga third-party na wearable Bluetooth device</strong></em> para sa HRV, EMG, at SpO₂, at pagkatapos ay ipinapakita, isinasama, at itinatala ang kanilang signal output kasama ang live at naka-record na CapnoGO™ breathing data.</p>
        <p><strong>TULONG:</strong> Basahin ang aklat na <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), panoorin ang maraming video tutorial na available sa loob ng software, pag-aralan ang detalyadong manual, humingi ng mga sagot mula sa aming AI tungkol sa pagpapatakbo at feature ng software, at mag-subscribe sa aming live consultation software support service.</p>
      </div>
    ),
  },
  10: {
    title: 'CapnoDatabase™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Ang CapnoDatabase™ ay binubuo ng dalawang komprehensibong HIPAA-compliant na Cloud-based na database system (isang beses lang, hindi pareho):</p>
        <p><strong>(1) ang basic na Report Module, para sa:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>pagtingin sa mga data report</li>
          <li>pag-edit ng mga data report</li>
          <li>pag-download ng mga report</li>
          <li>pag-print ng mga data report</li>
        </ul>
        <p><strong>(2) ang komprehensibong Management Module, para sa:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li>paggawa, pagtingin, pag-download, pagsasama-sama, at pag-print ng mga report</li>
          <li>pamamahala at pagsubaybay sa maraming Trainer at kanilang mga Client</li>
          <li>pagsubaybay sa maraming instrumento at detalye ng negosyong pang-upa</li>
          <li>mga data report ng groupwork</li>
          <li>pagsagot, pag-save, pag-upload, pag-download, at pag-print ng mga session form</li>
          <li>independiyenteng CLIENT login para sa pag-access sa data, mga report, at mga form</li>
          <li>independiyenteng TRAINER login para sa pag-access sa data, mga report, at mga form</li>
          <li>mga offline na data analysis at report-making na tool</li>
          <li>maraming feature para sa pag-edit ng mga data report</li>
        </ul>
      </div>
    ),
  },
  12: {
    title: 'Computer Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Kasama ang software para sa PC at Apple at naka-built-in na sa lahat ng CapnoSystem.</p>
        <p>Kasama sa Computer Module ang mga breathing testing protocol, task challenge, live signal at history display, mga tool sa pamamahala ng display, mga tool sa pamamahala ng screen, mga tool sa pamamahala ng signal, breathing template training, mga biofeedback training screen, screen at graph image capturing (snapshot), pagsulat ng text note sa live session, pag-record ng audio note sa live session, pag-save ng mga note at snapshot sa desktop folder (independiyente sa data recording), auditory feedback, verbal feedback, background monitoring (hal., habang nagtatrabaho sa iyong computer), pamamahala ng signal threshold, live graph annotation, third-party Bluetooth SpO₂ sensor integration, paglikha ng maraming data record sa loob ng mga naka-record na session, at maraming feature ng screen at display tulad ng pag-freeze ng signal, X-axis na absolute laban sa clock time, pag-adjust ng font size, at pag-toggle sa pagitan ng PetCO₂ at tinatayang PaCO₂.</p>
      </div>
    ),
  },
  13: {
    title: 'Advanced Features Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Kasama ang maraming kapaki-pakinabang na feature, kabilang ang tethering sa ibang user.</p>
        <p>Bukod sa mga karaniwang feature ng Computer Module, ang Advanced Features Module ay nagbibigay ng maraming karagdagang feature ng software, kabilang ang pagdaragdag ng kasamang history graph sa mga live signal screen (hal., breaths per minute at capnia index), pag-superimpose ng maraming signal sa parehong graph (hal., PCO₂ na may HRV), tinatayang arterial PetCO₂ (PaCO₂) biofeedback, alternatibong visual biofeedback option (mga pagbabago sa kulay ng signal at background), paglikha/pag-save ng mga automated task sequence (hal., baseline, stressor, recovery), maraming digital display ng mean o median sa itaas ng mga live graph (ang Name Bar), digital na presentasyon ng mga kaugnay na signal value sa itaas ng mga live graph (ang Corollary Bar), isang opsyong "i-clear ang screen", mga alternatibong yunit ng sukat ng signal (mmHg, kPa, %), Y-axis positioning, presentasyon ng grid line sa graph (OO/HINDI), mga opsyon sa pagpapakita ng signal (hal., mga linya, bar), pagtatalaga ng kulay ng signal, kontrol sa pagtatago ng signal (ON, OFF), mga opsyon sa pagpapakita ng threshold (hal., kulay at background), pag-save ng mga alternatibong default na opsyon sa unang screen, <strong>at tethering sa ibang mga may-ari ng CapnoGO™</strong>, ibig sabihin, pag-save ng data na nanggagaling sa mga instrumento ng kliyente sa mga Cloud account ng practitioner.</p>
        <p className="italic font-semibold">Ang tethering ay nangangahulugan ng pag-link ng iyong CapnoGO™ sa CapnoGO™ ng ibang tao. Nangangailangan ito ng Clients Module.</p>
      </div>
    ),
  },
  14: {
    title: 'Cellphone Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Isagawa ang CapnoLearning kahit saan.</p>
        <p>Maraming user ang mas gustong magtrabaho sa kanilang mga tablet at cellphone kaysa sa kanilang mga computer. Maaari ring hindi praktikal o hindi posible ang pagtatrabaho sa computer. Gumagana ang cellphone app kapwa sa Android at iPhone at maaaring i-download mula sa Apple App Store o Play Store. Naka-save ang data sa Report Module o Management Module.</p>
        <p>Kasama sa real-time monitoring, biofeedback, at data recording ng Cellphone Module ang raw PCO₂ (capnogram), PetCO₂, capnia index, breaths per minute, at third-party SpO₂ at HRV physiology <b>(sa HRV Module lamang)</b>.
        </p>
        <p>
           Kasama sa mga feature ng App ang breathing template training, mga testing protocol (hal., breathing rates), mga opsyon sa task challenge, pagsulat ng text at audio note, screen capturing (snapshot), mga kontrol sa signal at threshold (hal., freeze function), mga setting ng verbal feedback, digital readout (hal., SpO₂), pagpili ng Client at Trainer (sa Clients at Trainers Module lamang), at function ng data upload mula sa CapnoHeadset™.
        </p>
      </div>
    ),
  },
  15: {
    title: 'Clients Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Mangolekta ng client data, text note, audio note, at snapshot. Gumawa ng mga report.</p>
        <p>Ang mga practitioner na nagbibigay ng breathing assessment at learning service ay tiyak na gugustuhing mangolekta ng session data at gumawa ng session report para sa mga partikular na kliyente, o sa kaso ng ibang user — pamilya, kaibigan, at kasamahan. Ibinibigay ng Module na ito ang kakayahang ito. Kung wala ito, maaari ka lamang mag-record ng data at mag-save ng impormasyon sa ilalim ng isang pangalan (Self).</p>
        <p>Maaari kang lumikha at mag-edit ng mga Client Profile at mag-save ng raw data, session note, screen snapshot, at audio note sa iyong CapnoDatabase™ Report Module. Maaari kang pumili ng isang umiiral na Client o gumawa ng bago bago at pagkatapos pumasok sa mga live screen. Maaari mo ring piliing bigyan ang iyong Client ng kanilang sariling natatanging database login para tingnan ang kanilang sariling data at mga report.</p>
      </div>
    ),
  },
  16: {
    title: 'E-sports Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Subaybayan ang paghinga (CO₂) sa mga sandali ng pagkabigo at tagumpay habang naglalaro. Itala ang reaction time, attention time, at accuracy.</p>
        <p>Isinasama ng Module na ito ang CapnoLearning® sa propesyonal na E-sports gaming, kabilang ang <em>League of Legends</em>, <em>Counter-Strike 2</em>, at <em>Dota 2</em>. Sinusubaybayan ng Module ang CO₂ nang real-time habang naglalaro at kinikilala ang mga breathing habit na na-trigger ng mga partikular na kaganapan, hal., pagkawala ng puntos, na seryosong nakakaapekto sa paghinga — overbreathing na nagreresulta sa hypocapnia.</p>
        <p>Partikular, sinusukat nito ang epekto ng hypocapnia sa reaction time, attention time, at accuracy sa mga kritikal na punto sa mga laro. Pagkatapos ay binibigyan nito ang mga gamer ng mga tool at automated na practicum para matutong tanggalin ang mga dysfunctional na ugali, i-disable ang mga trigger ng ugali, at magtatag ng mga bagong ugali na nag-o-optimize ng paghinga at nagpapabuti ng performance.</p>
        <p>Bukod sa mga sukatan ng performance na nakalista sa itaas, maaari rin nitong mapabuti ang short-term memory at strategic decision making pati na rin bawasan ang performance anxiety at iba pang nakakaapektong emosyon, hal., galit na na-trigger ng hypocapnia.</p>
        <p className="font-semibold italic text-gray-600">TANDAAN: Kasama rin sa CapnoGO™ E-sports System ang naka-lock na bersyon ng Computer Module; ang paggamit ng mga karagdagang Module ay nangangailangan ng pagbili ng unlocked na bersyon ng Computer Module ($250.00).</p>
      </div>
    ),
  },
  17: {
    title: 'Groupwork Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Magtrabaho nang sabay-sabay sa hanggang anim na CapnoGO instrument, kabilang ang HRV, sa isang workshop setting.</p>
        <p>Maraming practitioner ang nagtatrabaho kasama ang mga kliyente sa grupong setting. Sa ilang grupo, ibinabahagi ng mga miyembro ang kanilang personal na breathing physiology sa isa't isa kung saan maaari silang matuto sa isa't isa sa ilalim ng gabay ng isang practitioner, hal., mga buntis na babae. Sa ibang grupo, sinusubaybayan ng mga practitioner ang physiology ng kanilang mga miyembro habang sila ay nahaharap sa parehong hamon o gumagawa ng parehong aktibidad, hal., mga first responder at atleta. Nagbibigay-daan ang module na ito para sa live na obserbasyon ng breathing behavior at HRV ng hanggang anim na subject nang sabay-sabay. Ang mga natatanging groupwork report, kabilang ang digital at graphic, ay magiging available sa CapnoDatabase™ (Management Module).</p>
        <p className="italic font-semibold">Nangangailangan ang Module na ito ng Clients at Management Module.</p>
      </div>
    ),
  },
  18: {
    title: 'HRV Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Ikonekta ang iyong CapnoSoftware at Cellphone Module sa third-party na HRV device. Isama ang live HRV sa live na breathing physiology at data report.</p>
        <p>Nagsasagawa ang mga tao sa buong mundo ng HRV training, kung saan ang breathing training ay isang mahalagang bahagi, para sa stress at emotional management. Nag-i-import ang HRV Module ng ECG o PPG data mula sa mga third-party na Bluetooth sensor manufacturer, hal., ang Polar Belt (available sa Amazon), at pinapalawak ang kakayahan ng CapnoSoftware™ upang isama ang komprehensibong HRV biofeedback training kasabay ng CapnoLearning®.</p>
        <p>Isinasama nito ang mga personal at propesyonal na aplikasyon ng HRV training sa PCO₂ monitoring sa mga computer, tablet, at cellphone. Kasama sa mga graph ang real-time na beat to beat heart rate, respiratory sinus arrhythmia (RSA) amplitude, signal history (live streaming ng mean o median), R-R interval time (tachogram), FFT graphics (spectral analysis), indibidwal na bandwidth (VLF, LF, at HF), at mga index ng activation, parasympathetic tone, at parasympathetic reserve.</p>
        <p>Kasama sa mga screen ang maraming graph ng mga parehong signal na ito kasama ang breathing physiology, hal., raw PCO₂ at PetCO₂. Nag-aalok ang Cellphone Module app ng pinasimpleng bersyon ng nasa itaas.</p>
        <p className="italic font-semibold">Nangangailangan ang Module na ito ng third-party na Bluetooth HRV device, hal., ang Polar Belt (H9 at H10).</p>
      </div>
    ),
  },
  19: {
    title: 'Management Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Nagbibigay ng komprehensibong function ng pamamahala ng practice para sa pagbibigay ng breathing service.</p>
        <p>Pinapalitan ng Management Module ang Reports Module at kapag pinagsama sa Client, Trainer, at Groupwork Module ay nagbibigay ng komprehensibong pamamahala ng mga tao, aktibidad, at data kabilang ang mga kliyente, session, maraming trainer, maraming instrumento, groupwork, in-the-field tracking, pag-upa ng instrumento, tethering sa mga independiyenteng instrumento, mga form at ang pagkumpleto ng mga ito, automated na report assembly, at mga takdang-aralin.</p>
        <p>May sariling login ang mga kasamahang trainer at maaaring subaybayan ang kanilang sariling mga kliyente na maaari ring mag-login at makita ang kanilang sariling session data, mga report ng practitioner, at mga nakumpletong form. Maaaring subaybayan ng ADMIN (may-ari) ang lahat ng trainer, instrumento, kliyente, at session. Ang Module na ito ay maaaring i-access mula sa computer CapnoSoftware™ at Cellphone App.</p>
        <p>Maraming preconfigured na session report ang mapipili, kapwa indibidwal at grupo, na maaaring i-reconfigure at i-save. Maaaring piliin ng mga practitioner ang mga partikular na record at awtomatikong isama ang mga ito sa isang komprehensibong report, hal., session note at report, session snapshot at report, mga nakumpletong form, numerical data, graph, at annotation.</p>
        <p>Ang mga tool sa paggawa ng report ng CapnoDatabase™ sa Cloud ay <strong>maaari ring gamitin upang gumawa ng parehong uri ng report gamit ang data na matatagpuan offline sa isang computer</strong> sa halip na sa iyong Cloud account.</p>
      </div>
    ),
  },
  20: {
    title: 'Muscles (EMG) Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Isama ang CapnoSoftware sa third-party na Bluetooth EMG sensor. Obserbahan ang live muscle activity habang nagsasagawa ng CapnoLearning.</p>
        <p>Karamihan sa mga biofeedback practitioner ay isinasama ang muscle (EMG, electromyographic) biofeedback training habang gumagawa ng breathing biofeedback kasama ang kanilang mga kliyente. Ang Module na ito ay nag-i-import ng hanggang apat na EMG signal nang sabay-sabay mula sa mga third-party na Bluetooth EMG sensor manufacturer.</p>
        <p>Pinapalawak ng Module ang kakayahan ng CapnoSoftware™ upang isama ang multi-channel EMG biofeedback training, na sinasabay ng breathing physiology ng CapnoGO™ at HRV physiology ng HRV Module (kung meron). Nagbibigay ito ng multigraph EMG feedback screen, EMG history graph, at left-right EMG training graph. Pinapalawak din ng Module ang CapnoDatabase™ upang isama ang mga EMG data report kasabay ng breathing physiology (at HRV, kung meron).</p>
        <p className="italic font-semibold">Dapat bilhin ang mga EMG sensor nang direkta mula sa manufacturer, hal., ANR sa <a href="https://www.anrcorp.com" target="_blank">
  www.anrcorp.com
</a></p>
      </div>
    ),
  },
  21: {
    title: 'Practicums Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Ang mga hands-on na exercise mula sa aklat na CapnoLearning ay awtomatiko na para sa personal na pag-aaral at takdang-aralin ng kliyente.</p>
        <p>Inilalarawan ng aklat na <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023) ang 14 na practicum para sa parehong self at client breathing habit assessment, at para sa CapnoLearning®. Dinadala ng Practicums Module ang mga automated na bersyon ng lahat ng 14 na practicum sa CapnoSoftware™ kasama ang automated na step by step na mga instruksyon at post practicum questionnaire. Habang nangongolekta ang data ng parehong practicum at questionnaire sa paulit-ulit na session, ang progreso (o kakulangan nito) ay ipinapakita sa parehong digital at graphic na format.</p>
        <p>Maaaring i-access ang mga report kapwa sa loob ng computer software mismo at gayundin sa Report at Management Module ng CapnoDatabase™.</p>
      </div>
    ),
  },
  22: {
    title: 'Reports Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Nagbibigay ng PDF report para sa lahat ng CapnoSystem. Kung meron, ang Management Module ang papalit sa Reports Module.</p>
        <p>Kasama sa Reports Module ang mga preconfigured na report na maaaring i-customize, i-save bilang mga PDF file, at i-print; access sa mga session note, audio note, snapshot, at Zoom recording; maraming kontrol ng graph (hal., pag-annotate, pag-scroll, pag-zoom), pagtingin at pag-print ng numerical data table, pag-link ng graph, pagtingin sa maraming data record sa loob ng mga partikular na session, at live-signal playback; at pagkuha ng mga report note at snapshot ng naka-record na data para isama sa mga PDF report. Ang Module na ito ay maaaring i-access mula sa computer CapnoSoftware™ at Cellphone App.</p>
      </div>
    ),
  },
  23: {
    title: 'Trainers Module',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p className="font-bold text-gray-700 text-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">Iniuugnay ang mga practitioner at ang kanilang mga kliyente, na bahagi ng iyong CapnoSystem.</p>
        <p>Maraming practitioner ang nagtatrabaho kasama ang mga kasamahan sa parehong organisasyon na maaaring gumagamit ng parehong CapnoGO™ instrument o karagdagang mga instrumento na pag-aari ng parehong organisasyon.</p>
        <p>Ibinibigay ng Module na ito sa maraming practitioner (Trainer) ang kanilang sariling login sa parehong ADMIN (may-ari) account para makapagtrabaho kasama ang kanilang sariling mga kliyente. Ginagawa nitong posible na subaybayan at suriin ang trabaho ng mga kasamahang practitioner (trainer) kasama ang kanilang mga kliyente, gaya ng maaaring kailanganin/nais ng ADMIN.</p>
        <p className="italic font-semibold">Kailangan ng Trainers Module ang parehong Clients Module at Management Module.</p>
      </div>
    ),
  },
  25: {
    title: 'CapnoGO™ Basic',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para sa sinumang interesado sa kanilang sariling paghinga<br />breathing self-awareness, self-exploration, at self-regulation</p>
        <div>
          <p className="font-bold underline mb-2">KASAMA:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ na may isang CapnoSensor™</li>
            <li>CapnoSoftware™, Computer Module (Apple at/o PC software)</li>
            <li>CapnoDatabase™, Report Module (may Cloud account)</li>
            <li>Isang taong libreng Software &amp; Cloud Subscription</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Presyo: $995.00</p> */}
          <p className="text-gray-500 text-xs">Taunang Software &amp; Cloud Subscription: $60.00 (libre ang unang taon)</p>
          <p className="text-gray-500 text-xs">(mga rebisyon, update, Cloud account)</p>
        </div>
      </div>
    ),
  },
  26: {
    title: 'CapnoGO™ E-sports',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para sa mga propesyonal at seryosong gamer<br />Pagpapabuti ng performance — pisikal, cognitive, at emosyonal</p>
        <div>
          <p className="font-bold underline mb-2">KASAMA:</p>
          <ul className="space-y-1">
            <li>CapnoHeadset™ na may isang CapnoSensor™</li>
            <li>CapnoSoftware™, E-sports Application Module (Apple at/o PC software)</li>
            <li>CapnoDatabase™, Report Module (Cloud Account)</li>
            <li>Isang taong libreng Software &amp; Cloud Subscription</li>
          </ul>
          <p className="italic text-xs mt-2 font-semibold">TANDAAN: ang mga customer ng CapnoGO™ E-sports na bumibili ng karagdagang module ay dapat ding bumili ng unlocked na Computer Module.</p>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Presyo: $995.00</p> */}
          <p className="text-gray-500 text-xs">Taunang Software &amp; Cloud Subscription: $60.00 (libre ang unang taon)</p>
          <p className="text-gray-500 text-xs">(mga rebisyon, update, Cloud account)</p>
        </div>
      </div>
    ),
  },
  27: {
    title: 'CapnoGO™ Advanced System',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para sa mga independiyenteng practitioner na nagbibigay<br />ng breathing learning service sa kanilang mga kliyente</p>
        <div>
          <p className="font-bold underline mb-2">KASAMA:</p>
          <p>CapnoGO Basic na may</p>
          <p className="font-bold italic mt-1">Apat na karagdagang Module</p>
          <ul className="space-y-1 mt-1">
            <li>Advanced Features Module (libre)</li>
            <li>Cellphone Module</li>
            <li>Clients Module</li>
            <li>Practicums Module</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Presyo: $1,745.00</p> */}
        </div>
      </div>
    ),
  },
  28: {
    title: 'CapnoGO™ Professional System',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <p className="italic font-semibold text-center">para sa mga negosyong nag-aalok ng breathing learning service,<br />habang pinamamahalaan ang mga tao, aktibidad, at teknolohiya</p>
        <div>
          <p className="font-bold underline mb-2">KASAMA:</p>
          <p>CapnoGO Basic na may</p>
          <p className="font-bold italic mt-1">PITONG karagdagang Module na may karagdagang serbisyo</p>
          <ul className="space-y-1 mt-1">
            <li>Advanced Features Module (libre)</li>
            <li>Cellphone Module</li>
            <li>Clients Module</li>
            <li>HRV Module</li>
            <li>Practicums Module</li>
            <li>Management (Database) Module</li>
            <li>Trainers Module</li>
          </ul>
          <ul className="space-y-1 mt-2">
            <li>Extended Warranty (dalawang taon, kasama ang aksidenteng pinsala)</li>
            <li>Isang taong libreng Live Tech Support - apat na appointment ($195.00 pagkatapos)</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Presyo: $2,495.00</p> */}
        </div>
      </div>
    ),
  },
  29: {
    title: 'Aling CapnoSystem™ — Advanced o Professional?',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Ang CapnoSystem™ Professional ay para sa mga practitioner, trainer, at consultant na nagbibigay ng breathing service bilang mahalagang bahagi ng kanilang negosyo, hal., performance consulting. Kung <strong>kahit ilan</strong> sa mga sumusunod na katangian/function ang totoo sa iyo, irerekomenda namin ang CapnoSystem™ Professional.</p>
        <ul className="space-y-2">
          {[
            'Ang isang komprehensibong system para pamahalaan ang breathing service ay tunog perpekto sa amin.',
            'Nagpaplano kaming gumamit ng maraming instrumento sa aming negosyo, hal., sa isang fitness center.',
            'Higit sa isang practitioner ang gagamit ng CapnoGO™.',
            'Nagpaplano kaming mangolekta ng data sa field, hindi lang sa lugar mismo.',
            'Kakailanganin ng mga kliyente ang kanilang sariling login para makita ang kanilang data at mga report.',
            'Nagpaplano kaming paupahan ang mga instrumentong CapnoGO™ sa mga kliyente.',
            'Mahalaga sa amin ang pag-customize at pag-automate ng mga data report.',
            'Mahalaga sa amin na makagawa ng data report offline, hindi lang sa Cloud.',
            'Magiging kapaki-pakinabang sa amin ang built-in na Interview Form para sa mga kliyente at trainer.',
            'Gagamitin namin ang CapnoGO™ para sa mga layuning pananaliksik.',
            'Ang multimodal na trabaho, ibig sabihin, EMG at HRV, ay pundasyon ng aming serbisyo.',
            'Ang groupwork na may maraming kliyente at instrumento ay bagay sa aming service model.',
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
        <p className="italic font-semibold text-center">para sa sabay-sabay na obserbasyon ng breathing physiology<br />ng maraming manlalaro habang nagtatrabaho bilang grupo</p>
        <div>
          <p className="font-bold underline mb-2">KASAMA:</p>
          <p>CapnoGO Basic na may</p>
          <p className="font-bold italic mt-1">Apat na karagdagang Module</p>
          <ul className="space-y-1 mt-1">
            <li>Advanced Features Module (libre)</li>
            <li>Clients Module</li>
            <li>Group Module</li>
            <li>Management Module</li>
          </ul>
        </div>
        <div className="pt-2 border-t border-gray-200">
          {/* <p className="font-bold text-base text-brand">Presyo: $1,745.00, bawat CapnoGO™</p> */}
          <p className="font-bold text-base text-brand">bawat CapnoGO™</p>
          <p className="text-gray-500 text-xs">2 hanggang 6 na instrumento ng CapnoGO</p>
          <p className="text-gray-500 text-xs">2 hanggang 6 na Bluetooth HRV sensor (sa HRV Module)</p>
        </div>
      </div>
    ),
  },
  31: {
    title: 'Tungkol sa CapnoSensor™',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Ang CapnoSensor ay isang disposable na microsensor. Kung ang iyong instrumento ay hindi na naka-calibrate o hindi tama ang pagbasa ng CO₂ signal, itapon ang sensor at palitan ito ng iba.</p>
        <p><strong>Personal na paggamit:</strong> Maaari mong gamitin ang isang sensor nang walang hanggan para sa personal na paggamit. Maaari mong linisin ang sensor gamit ang 70% isopropyl alcohol. Gumamit ng spray bottle para dito. Sundin ang mga instruksyon na kasama ng CapnoSensor™.</p>
        <p><strong>Propesyonal na paggamit:</strong> Magtalaga ng CapnoSensor™ sa isang kliyente. Siguraduhing nauunawaan nila na ito ay para lamang sa kanilang paggamit. Isama ang gastos sa iyong bayad, o singilin ito nang hiwalay. Ibigay o ibenta ito sa iyong kliyente. Isulat ang kanilang pangalan sa bag na kasama ng CapnoSensor™. Maaari mong gamitin ito nang walang hanggan kasama ang parehong kliyente. HUWAG gamitin ang parehong CapnoSensor™ sa maraming kliyente.</p>
        {/* <p className="font-semibold text-brand">Maaari kang bumili ng mga pack ng limang CapnoSensor™ sa halagang $295.00.</p> */}
      </div>
    ),
  },
  32: {
    title: 'Maramihang Instrumento',
    body: (
      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
        <p>Ang mga Application Module ay mga bahagi ng partikular na instrumento. Kapag binili, itinatalaga ang mga ito sa mga partikular na CapnoHeadset™. Kailangan ng bawat instrumento ang sarili nitong Module configuration.</p>
        <p><em><strong>Kung magpasya kang bumili ng karagdagang instrumento</strong></em>, maaari kang pumili na mag-set up ng <strong>INDEPENDIYENTENG</strong> account para sa bawat isa <strong>O</strong> isama ang mga ito sa <strong>PAREHONG</strong> account. Kung nasa parehong account, ang data ng lahat ng ito ay pinamamahalaan nang magkasama gamit ang parehong login credential. Upang i-configure ang maraming system sa parehong account, i-configure ang bawat instrumentong CapnoGO nang may kahit man lang tatlong sumusunod na Module: Advanced Features, Clients, at Management.</p>
        <p>Kung nagdagdag ka ng HRV Module sa isang CapnoGO system, halimbawa, ngunit hindi sa iba, magiging posible lamang ang HRV work kapag ginagamit ang instrumentong iyon. Halimbawa, ang pag-link ng dalawang instrumento ng CapnoGO™ na na-configure bilang Advanced System ay nangangailangan ng pagbili ng dalawang Management Module, isa para sa bawat Advanced System.</p>
      </div>
    ),
  },
  33: {
    title: 'Taunang Subscription',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Software &amp; Cloud Subscription: $60.00</p>
          <p className="italic mb-2">Kasama ang mga sumusunod na serbisyo:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>AI support</li>
            <li>Software update</li>
            <li>Software revision</li>
            <li>Database Cloud Account</li>
          </ul>
        </div>
        <div className="p-4 bg-brand/5 rounded-xl border border-brand/10">
          <p className="font-bold text-base text-brand mb-2">Live Tech Support: $195.00</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Live software at app support sa pamamagitan ng appointment</li>
            <li>Kasama ang apat na appointment</li>
            <li className="text-red-600 font-medium">Ang serbisyong ito ay HINDI kasama ang breathing consultation.</li>
          </ul>
        </div>
      </div>
    ),
  },
  34: {
    title: 'Pinalawig na Warranty',
    body: (
      <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
        {/* <div>
          <p className="font-bold text-brand mb-2">MGA UPGRADE</p>
          <ul className="space-y-1">
            <li>Basic to Advanced Upgrade: $750.00</li>
            <li>Basic to Professional Upgrade: $1,500</li>
            <li>Advanced to Professional Upgrade: $750.00</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-brand mb-2">CapnoSensor™</p>
          <ul className="space-y-1">
            <li>Pack of Five: $295.00 ($59.00 bawat isa)</li>
          </ul>
        </div> */}
        <div>
          {/* <p className="font-bold text-brand mb-2">EXTENDED WARRANTY</p> */}
          <ul className="space-y-1">
            <li>Dapat bilhin kasama ang CapnoGO™</li>
            <li>Dalawang taon, $145.00</li>
            <li>Aksidenteng pinsala</li>
            <li>Hindi kasama ang disposable na CapnoSensor™</li>
          </ul>
        </div>
      </div>
    ),
  },
}

export default fil
