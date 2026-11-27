import type { ContentBlocksData } from './types'

// Thai translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/th.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const th: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">อยู่ระหว่างขอจดสิทธิบัตร</p>
      </div>
      <p>
        <strong className="text-gray-900">CapnoGO™</strong> เป็นอุปกรณ์เพื่อสุขภาพสำหรับการสอน
        การเรียนรู้ การชี้แนะ และการสำรวจพฤติกรรมการหายใจจากมุมมองทางสรีรวิทยาการหายใจและพฤติกรรม
      </p>
      <p>
        CapnoGO นำสรีรวิทยาการหายใจ เทคโนโลยี CO₂ และวิทยาศาสตร์พฤติกรรมมารวมกัน
        เพื่อช่วยให้ผู้ใช้เรียนรู้พฤติกรรมและนิสัยการหายใจที่ช่วยปรับให้การหายใจและประสิทธิภาพเหมาะสมที่สุด
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong>{' '}
        เป็นเทคโนโลยีสำหรับการระบุ ปรับเปลี่ยน ปลดปล่อย
        และเรียนรู้นิสัยการหายใจที่ส่งผลโดยตรงต่อการควบคุมคาร์บอนไดออกไซด์ (CO₂) กล่าวคือ{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>
      </p>
      <p>
        <strong className="text-gray-900">CapnoGO</strong> คือหูฟังเพื่อสุขภาพแบบอิเล็กทรอนิกส์
        ที่ทำงานร่วมกับ CapnoSensor™, CapnoSoftware™ และ CapnoDatabase™
        เพื่อให้ข้อมูลป้อนกลับแบบเรียลไทม์สำหรับการเรียนรู้การควบคุม CO₂
        ด้วยตนเองและปรับการหายใจให้เหมาะสมที่สุด
      </p>
      <p>
        <strong className="italic text-gray-900">CapnoGO™</strong>{' '}
        ทำได้มากกว่าการให้ข้อมูลที่น่าสนใจและสำคัญเกี่ยวกับการหายใจของคุณเท่านั้น
        แต่ยังนำเสนอวิธีแก้ปัญหาด้านพฤติกรรมแบบเรียลไทม์เพื่อปรับการหายใจให้เหมาะสมที่สุด
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">การนำไปใช้งาน</h2>
      <p>
        <strong className="italic text-gray-900">CapnoGO สามารถช่วยเหลือทุกคน</strong>
        ที่สนใจอย่างจริงจังในวิทยาศาสตร์การหายใจจากมุมมองทางสรีรวิทยาการหายใจและประสิทธิภาพ
        ทั้งผู้ใช้มืออาชีพและผู้ใช้ส่วนบุคคล CapnoGO™
        ได้รับการออกแบบมาเพื่อช่วยเหลือผู้ที่มีความบกพร่องและอาการจากการหายใจที่บกพร่องด้านพฤติกรรม
        ให้เรียนรู้นิสัยการหายใจที่ช่วยปรับปรุงสุขภาพและเพิ่มประสิทธิภาพให้เหมาะสมที่สุด
      </p>
      <p>
        <strong className="italic text-gray-900">การนำ CapnoGO ไปใช้ในเชิงวิชาชีพ</strong>
        ซึ่งผู้เชี่ยวชาญให้คำปรึกษาแก่ลูกค้า เกี่ยวข้องกับโค้ชกีฬา วิทยากรฝึกอบรมองค์กร
        ที่ปรึกษา เจ้าหน้าที่กู้ภัยเบื้องต้น เทรนเนอร์ฟิตเนส นักการศึกษาด้านสุขภาพ
        ผู้ประกอบวิชาชีพด้านสุขภาพ ผู้ให้บริการด้านมนุษยธรรม ผู้เชี่ยวชาญด้านสุขภาพจิต
        ที่ปรึกษาด้านประสิทธิภาพ เทรนเนอร์ส่วนบุคคล
        ผู้เชี่ยวชาญด้านการช่วยเหลือตนเอง (เช่น โยคะ การทำสมาธิ) และครู
      </p>
      <p>
        <strong className="italic text-gray-900">การนำ CapnoGO ไปใช้ส่วนบุคคล</strong>
        ซึ่งผู้ใช้สำรวจการหายใจของตนเอง
        เกี่ยวข้องกับทุกคนที่สนใจในการระบุและเรียนรู้เกี่ยวกับพฤติกรรม นิสัย
        และรูปแบบการหายใจที่ส่งผลต่อสุขภาพและประสิทธิภาพส่วนบุคคล
        รวมถึงความบกพร่องและอาการที่เฉพาะเจาะจง (เช่น การขาดสมาธิระหว่างการทำข้อสอบ)
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>{' '}
        คือระบบการเรียนรู้การหายใจ ประกอบด้วย CapnoHeadset™, CapnoSensor™, CapnoSoftware™ และ
        CapnoDatabase™ ซึ่งร่วมกันมอบหลักสูตร CapnoLearning
        ที่ครอบคลุมให้แก่ผู้ใช้เพื่อเรียนรู้การควบคุม CO₂ ด้วยตนเอง
        เพื่อปรับการหายใจและประสิทธิภาพให้เหมาะสมที่สุด
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong> ร่วมกับ{' '}
        <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong> แบบอิเล็กทรอนิกส์{' '}
        <span className="text-red-600">มอบ</span>
        เทคโนโลยีที่ก้าวล้ำและสร้างสรรค์ (อยู่ระหว่างขอจดสิทธิบัตร)
        ที่สามารถสวมใส่ได้ทุกที่ทุกเวลา สำหรับการเรียนรู้การควบคุมการหายใจด้วยตนเอง
        รวมถึงการสังเกต CO₂ ไบโอฟีดแบ็ก และการบันทึกข้อมูล (เช่น ระหว่างกิจกรรมกีฬา)
      </p>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong>{' '}
        เป็นแบบโมดูลาร์ ประกอบด้วยโมดูลแอปพลิเคชันเฉพาะ 10 รายการ หรือ CapnoModules™
        สำหรับใช้งานบนคอมพิวเตอร์ PC และ Apple แท็บเล็ต และโทรศัพท์มือถือ ผู้ใช้สามารถกำหนดค่าหรือปรับแต่ง
        CapnoSystem เฉพาะตามความต้องการของตนเอง หรือซื้อ System ที่แนะนำ:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (ผู้ใช้ส่วนบุคคล){' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (นักเล่นเกม){' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (ผู้ประกอบวิชาชีพอิสระ)
        Professional (ธุรกิจ) และ <strong className="italic text-[rgb(77,0,77)]">Group</strong>{' '}
        (ผู้นำเวิร์กช็อป)
      </p>
      <p>
        <strong className="text-gray-900">CapnoDatabase™</strong>{' '}
        ที่มีสองโมดูลบนคลาวด์ ประกอบด้วยแอปพลิเคชันวิเคราะห์ข้อมูลที่สอดคล้องกับ HIPAA สองรายการ
        (โมดูล Reports และ Management) สำหรับการสร้าง แก้ไข
        และจัดการรายงานข้อมูลเกี่ยวกับการหายใจและสรีรวิทยาที่เกี่ยวข้อง
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong>{' '}
        มีดีไซน์ที่ดูดี เป็นอุปกรณ์การเรียนรู้เพื่อพัฒนาสมรรถนะที่ทั้งรูปลักษณ์และการทำงานสมกับเป็นอุปกรณ์ประเภทนี้
        มีน้ำหนักเบา (28 กรัม) และสวมใส่สบาย สวมคล้องหูและโอบรอบด้านหลังศีรษะ
      </p>
      <p>
        เชื่อมต่อกับ <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong>{' '}
        ที่ถอดเปลี่ยนได้ง่าย (ไมโครเซนเซอร์ CO₂ พร้อมไมโครอิเล็กทรอนิกส์)
        ซึ่งหนีบติดจมูกได้อย่างสบาย ทั้งสองอุปกรณ์นี้ส่งข้อมูลแบบเรียลไทม์เพื่อแสดงผลและวิเคราะห์ทันทีบนคอมพิวเตอร์
        แท็บเล็ต และโทรศัพท์มือถือ
        และยังเก็บและบันทึกข้อมูลได้อย่างอิสระจากอุปกรณ์ภายนอกเพื่ออัปโหลดในภายหลังได้ด้วย
        CapnoSensor™ นี้เชื่อมต่อกับ CapnoHeadset™ ด้วยสายแบนแคบ ยืดหยุ่น
        และโปร่งแสงผ่านแม่เหล็ก และสามารถเปลี่ยนได้ภายในไม่กี่วินาทีเมื่อจำเป็นหรือต้องการ
      </p>
      <p>
        ไม่มีวัสดุสิ้นเปลือง (เช่น แคนนูลา) แต่คุณสามารถเปลี่ยน CapnoSensor™
        ได้ทุกเมื่อไม่ว่าด้วยเหตุผลใด เช่น การมอบหมายให้กับบุคคลที่เฉพาะเจาะจง
        เซนเซอร์เหล่านี้ไม่จำเป็นต้องปรับเทียบศูนย์ด้วยมือ น้ำและอนุภาคต่าง ๆ ไม่เป็นปัญหาเลย
        ไม่จำเป็นต้องปรับเทียบ CO₂ หากมีข้อสงสัย เพียงเปลี่ยน CapnoSensor™ ก็เพียงพอ
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        CapnoSensor เป็นไมโครเซนเซอร์แบบใช้แล้วทิ้ง หากอุปกรณ์ของคุณไม่ได้รับการปรับเทียบหรือสัญญาณ
        CO₂ อ่านค่าไม่ถูกต้อง ให้ทิ้งเซนเซอร์และเปลี่ยนใหม่
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">การใช้งานส่วนบุคคล</h4>
          <p className="text-sm text-gray-700">
            คุณสามารถใช้เซนเซอร์เดียวได้ไม่จำกัดระยะเวลาสำหรับการใช้งานส่วนบุคคล
            คุณสามารถทำความสะอาดเซนเซอร์ด้วยไอโซโพรพิลแอลกอฮอล์ 70% โดยใช้ขวดสเปรย์ ทำตามคำแนะนำที่มาพร้อมกับ
            CapnoSensor™
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">การใช้งานเชิงวิชาชีพ</h4>
          <p className="text-sm text-gray-700">
            มอบหมาย CapnoSensor™ ให้กับลูกค้า ตรวจสอบให้แน่ใจว่าพวกเขาเข้าใจว่าเป็นการใช้งานเฉพาะบุคคลเท่านั้น
            รวมค่าใช้จ่ายไว้ในค่าธรรมเนียมของคุณ หรือเรียกเก็บแยกต่างหาก มอบให้หรือขายให้กับลูกค้าของคุณ
            เขียนชื่อของพวกเขาบนถุงที่มาพร้อมกับ CapnoSensor™ คุณสามารถใช้กับลูกค้ารายเดิมได้ไม่จำกัดระยะเวลา
            อย่าใช้ CapnoSensor™ เดียวกันกับลูกค้าหลายคน
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        คุณสามารถซื้อ CapnoSensor™ แบบแพ็ก 5 ชิ้นได้ในราคา $295.00
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-900">CapnoSoftware™</strong> ทำงานบนคอมพิวเตอร์ PC และ
          Apple โมดูล App ของ CapnoSoftware™ ทำงานบนโทรศัพท์มือถือ (Android และ iPhone) และแท็บเล็ต
          (รวมถึง iPad)
        </p>
        <p>
          ตามที่ได้อธิบายไว้ในที่อื่น CapnoSoftware เป็นแบบโมดูลาร์
          ประกอบด้วย<strong className="italic text-[rgb(77,0,77)]">โมดูล</strong>แอปพลิเคชันซอฟต์แวร์ที่ประกอบกันเป็นระบบการเรียนรู้การหายใจ
          หรือ<strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>{' '}
          ซึ่งผู้ใช้สามารถปรับแต่งเองหรือซื้อในรูปแบบที่แนะนำตามความต้องการของตน
        </p>
        <p>
          รวมถึงหน้าจอแสดงผลป้อนกลับทางสรีรวิทยาการหายใจแบบเรียลไทม์ทันทีมากมาย ได้แก่ PCO₂ ดิบ
          กราฟิกคาปโนแกรม CO₂ ปลายลมหายใจออก (PetCO₂) อัตราการหายใจ ดัชนีคาปเนีย (ดัชนีการขาด CO₂)
          การหอบ การกลั้นหายใจ และการหายใจที่ถูกขัดจังหวะ
        </p>
        <p>
          <strong className="italic text-gray-900">
            สามารถจัดการ CapnoHeadsets™ และอุปกรณ์ HRV อิสระได้พร้อมกันสูงสุด 6 เครื่อง
          </strong>{' '}
          สำหรับการทำงานเป็นกลุ่ม (ด้วยโมดูล Groupwork){' '}
          <strong className="italic text-gray-900">
            เชื่อมต่ออัตโนมัติกับอุปกรณ์ Bluetooth แบบสวมใส่ของบุคคลที่สามสำหรับ HRV, EMG และ SpO₂
          </strong>{' '}
          จากนั้นแสดงผล ผสานรวม และบันทึกสัญญาณเอาต์พุตของอุปกรณ์เหล่านั้นพร้อมกับข้อมูลการหายใจของ
          CapnoGO™ ทั้งแบบสดและที่บันทึกไว้
        </p>
        <p>
          <strong className="text-gray-900">ความช่วยเหลือ:</strong> อ่านหนังสือ{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023)
          ชมวิดีโอสอนการใช้งานจำนวนมากที่มีอยู่ในซอฟต์แวร์ ศึกษาคู่มือโดยละเอียด
          ขอคำตอบเกี่ยวกับการทำงานและฟีเจอร์ของซอฟต์แวร์จาก AI ของเรา
          และสมัครสมาชิกบริการสนับสนุนซอฟต์แวร์พร้อมคำปรึกษาแบบสดของเรา
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        <strong className="text-gray-900">CapnoDatabase™</strong>{' '}
        ประกอบด้วยระบบฐานข้อมูลบนคลาวด์ที่ครอบคลุมและสอดคล้องกับ HIPAA สองระบบ (แยกกันโดยเฉพาะ):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            <span className="text-[rgb(77,0,77)]">โมดูล Report</span> พื้นฐาน สำหรับ:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• ดูรายงานข้อมูล;</li>
            <li>• แก้ไขรายงานข้อมูล;</li>
            <li>• ดาวน์โหลดรายงาน; และ</li>
            <li>• พิมพ์รายงานข้อมูล</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            <span className="text-[rgb(77,0,77)]">โมดูล Management</span> ที่ครอบคลุม สำหรับ:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• สร้าง ดู ดาวน์โหลด รวบรวม และพิมพ์รายงาน;</li>
            <li>• จัดการและติดตาม Trainer หลายคนและ Client ของพวกเขา;</li>
            <li>• ติดตามอุปกรณ์หลายเครื่องและรายละเอียดธุรกิจการเช่า;</li>
            <li>• รายงานข้อมูลการทำงานเป็นกลุ่ม;</li>
            <li>• กรอก บันทึก อัปโหลด ดาวน์โหลด และพิมพ์แบบฟอร์มเซสชัน;</li>
            <li>• การเข้าสู่ระบบ CLIENT แบบอิสระเพื่อเข้าถึงข้อมูล รายงาน และแบบฟอร์ม;</li>
            <li>• การเข้าสู่ระบบ TRAINER แบบอิสระเพื่อเข้าถึงข้อมูล รายงาน และแบบฟอร์ม;</li>
            <li>• เครื่องมือวิเคราะห์ข้อมูลและสร้างรายงานแบบออฟไลน์; และ</li>
            <li>• ฟีเจอร์การแก้ไขรายงานข้อมูลมากมาย</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">ตัวเลือก CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">การกำหนดค่าพื้นฐาน</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              สำหรับทุกคนที่สนใจการหายใจของตนเอง — การรับรู้ตนเองด้านการหายใจ การสำรวจตนเอง
              และการควบคุมตนเอง
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sports</p>
            <p className="text-sm">
              สำหรับนักกีฬาอีสปอร์ตมืออาชีพและจริงจัง — การพัฒนาประสิทธิภาพ: ทางร่างกาย ความคิด และอารมณ์
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">CapnoSystem ที่แนะนำ</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ ระบบ Advanced</p>
            <p className="text-sm">สำหรับผู้เชี่ยวชาญอิสระที่ให้บริการเรียนรู้การหายใจแก่ลูกค้าของตน</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ ระบบ Professional</p>
            <p className="text-sm">
              สำหรับธุรกิจที่ให้บริการเรียนรู้การหายใจ พร้อมจัดการบุคคล กิจกรรม และเทคโนโลยี
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ ระบบ Group (2 ถึง 6 เครื่อง)</p>
            <p className="text-sm">
              สำหรับการสังเกตสรีรวิทยาการหายใจพร้อมกันของผู้เล่นหลายคนระหว่างการมีปฏิสัมพันธ์แบบกลุ่ม
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>หมายเหตุ:</strong> คุณสามารถเพิ่มโมดูลให้กับระบบเหล่านี้ได้ทุกเมื่อ เช่น โมดูลกล้ามเนื้อ (EMG)
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced หรือ Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        CapnoSystem™ Professional เหมาะสำหรับผู้เชี่ยวชาญ Trainer
        และที่ปรึกษาที่ให้บริการด้านการหายใจเป็นส่วนสำคัญของธุรกิจ เช่น การให้คำปรึกษาด้านประสิทธิภาพ
        หากคุณลักษณะ/ฟังก์ชันจำนวนเท่าใดก็ตามต่อไปนี้ตรงกับความต้องการของคุณ เราขอแนะนำ CapnoSystem™
        Professional
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'ระบบที่ครอบคลุมสำหรับจัดการบริการด้านการหายใจฟังดูเหมาะกับเรา',
          'เราวางแผนที่จะใช้อุปกรณ์หลายเครื่องในธุรกิจของเรา เช่น ในศูนย์ฟิตเนส',
          'ผู้เชี่ยวชาญมากกว่าหนึ่งคนจะใช้ CapnoGO™',
          'เราวางแผนที่จะเก็บข้อมูลในภาคสนาม ไม่ใช่แค่ในสถานที่เท่านั้น',
          'ลูกค้าจะต้องมีการเข้าสู่ระบบของตนเองเพื่อดูข้อมูลและรายงานของตน',
          'เราวางแผนที่จะให้เช่าเครื่องมือ CapnoGO™ แก่ลูกค้า',
          'การปรับแต่งและทำให้รายงานข้อมูลเป็นอัตโนมัติมีความสำคัญกับเรา',
          'จำเป็นอย่างยิ่งที่เราสามารถสร้างรายงานข้อมูลแบบออฟไลน์ ไม่ใช่แค่บนคลาวด์',
          'แบบฟอร์มสัมภาษณ์ในตัวสำหรับลูกค้าและ Trainer จะเป็นประโยชน์สำหรับเรา',
          'เราจะใช้ CapnoGO™ เพื่อวัตถุประสงค์การวิจัย',
          'การทำงานแบบหลายรูปแบบ กล่าวคือ EMG และ HRV เป็นพื้นฐานของบริการของเรา',
          'การทำงานเป็นกลุ่มกับลูกค้าและอุปกรณ์หลายรายเหมาะกับรูปแบบบริการของเรา',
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
      <h2 className="text-3xl font-bold text-black mb-6 text-center">อุปกรณ์หลายเครื่อง</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        โมดูลแอปพลิเคชันเป็นส่วนประกอบของอุปกรณ์ที่เฉพาะเจาะจง เมื่อซื้อแล้ว จะถูกกำหนดให้กับ
        CapnoHeadsets™ ที่เฉพาะเจาะจง อุปกรณ์แต่ละเครื่องต้องมีการกำหนดค่าโมดูลของตนเอง
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">หากคุณตัดสินใจซื้ออุปกรณ์เพิ่มเติม</strong>{' '}
        คุณสามารถเลือกตั้งค่าบัญชี<strong>อิสระ</strong>สำหรับแต่ละเครื่อง <strong>หรือ</strong>
        รวมไว้ในบัญชี<strong>เดียวกัน</strong> หากคุณรวมไว้ในบัญชีเดียวกัน
        ข้อมูลของทั้งหมดจะถูกจัดการร่วมกันด้วยข้อมูลรับรองการเข้าสู่ระบบเดียวกัน
        หากต้องการกำหนดค่าหลายระบบภายในบัญชีเดียวกัน ให้กำหนดค่าอุปกรณ์ CapnoGO
        แต่ละเครื่องด้วยอย่างน้อยสามโมดูลต่อไปนี้:{' '}
        <strong className="italic">ฟีเจอร์ขั้นสูง, Clients และ Management</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        ตัวอย่างเช่น หากคุณเพิ่มโมดูล HRV ให้กับระบบ CapnoGO หนึ่งระบบ แต่ไม่เพิ่มให้กับระบบอื่น
        การทำงาน HRV จะเป็นไปได้เฉพาะเมื่อใช้อุปกรณ์นั้นเท่านั้น
        ตัวอย่างเช่น การเชื่อมโยงอุปกรณ์ CapnoGO™ สองเครื่องที่กำหนดค่าเป็นระบบ Advanced
        ต้องซื้อโมดูล Management สองโมดูล โมดูลละหนึ่งอันสำหรับแต่ละระบบ Advanced
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">ผลิตภัณฑ์</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sports:</span>{' '}
        <strong className="text-black">$995.00</strong>
      </p>

      <p className="font-bold italic mt-6">CapnoSystem™ ที่กำหนดค่าไว้ล่วงหน้าที่แนะนำ:</p>
      <p>การซื้อ System จะรวมโมดูลฟีเจอร์ขั้นสูงฟรี</p>

      <div className="mt-6 space-y-0.5">
        <p>
          ระบบ Advanced ของ <span className="italic">CapnoGO™</span>:{' '}
          <strong className="text-black">$1,745.00</strong>
        </p>
        <p>
          ระบบ Professional ของ <span className="italic">CapnoGO™</span>:{' '}
          <strong className="text-black">$2,495.00</strong>
        </p>
        <p>
          ระบบ Group ของ <span className="italic">CapnoGO™</span> (2 ถึง 6 เครื่อง):{' '}
          <strong className="text-black">เครื่องละ $1,745</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>โมดูลแยก:</span> <strong className="text-black">$250.00 ต่อโมดูล</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">$295.00</strong> ต่อแพ็ก 5 ชิ้น
        </p>
      </div>

      <div className="mt-6">
        <p>
          การรับประกันขยาย: <strong className="text-black">$145.00</strong>
        </p>
        <p>ต้องซื้อพร้อมกับ CapnoGO™</p>
        <p>สองปี ความเสียหายจากอุบัติเหตุ</p>
        <p>ไม่รวม CapnoSensor™ แบบใช้แล้วทิ้ง</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">สมาชิกรายปี</h2>

      <p className="font-bold">
        สมาชิกซอฟต์แวร์และคลาวด์: <strong className="text-black">$60.00</strong>
      </p>
      <p className="italic mt-4">รวมบริการต่อไปนี้:</p>
      <p>การสนับสนุนด้าน AI</p>
      <p>การอัปเดตซอฟต์แวร์</p>
      <p>การแก้ไขซอฟต์แวร์</p>
      <p>บัญชีคลาวด์ฐานข้อมูล</p>

      <p className="font-bold mt-6">
        การสนับสนุนทางเทคนิคแบบสด: <strong className="text-black">$195.00</strong>
      </p>
      <p className="mt-2">การสนับสนุนซอฟต์แวร์และแอปแบบสดตามการนัดหมาย</p>
      <p>รวม 4 นัดหมาย</p>
      <p>บริการนี้ไม่รวมการให้คำปรึกษาด้านการหายใจ</p>
    </div>
  ),

  'system-detail': {
    price: 'ราคา',
    includes: 'รวม',
  },

  'products-label': 'ผลิตภัณฑ์',
  'annual-subscriptions-label': 'สมาชิกรายปี',
}

export default th
