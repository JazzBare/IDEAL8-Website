import { T } from "@/components/T";

const MILESTONES = [
  {
    year: "2556",
    th: "ก่อตั้ง บริษัท ไอเดียล อินโนเวชั่น ซัพพลาย แอนด์ เซอร์วิส จำกัด — ให้บริการงานติดตั้ง Network ให้ลูกค้าเอกชนและราชการ",
    en: "Founded as Ideal Innovation Supply & Co., Ltd. — providing network installation for private and government clients",
  },
  {
    year: "2560",
    th: "เปลี่ยนชื่อเป็น บริษัท ไอเดียล8 จำกัด ทุนจดทะเบียน 5,000,000 บาท เพิ่มส่วนงานระบบภาพและเสียง",
    en: "Renamed to IDEAL8 Co., Ltd. with 5M THB registered capital. Added AV systems division",
  },
  {
    year: "2561",
    th: "เพิ่ม Fiber Optic, MA CCTV กองทัพอากาศ, เป็น partner กับ NEC, เริ่มงาน Live Streaming",
    en: "Added Fiber Optic, CCTV MA for Royal Thai Air Force, partnered with NEC, launched Live Streaming services",
  },
  {
    year: "2562",
    th: "MA ระบบภาพเสียงให้โรงเรียนกำเนิดวิทย์, EECi วังจันทร์ ระยอง, เป็นตัวแทนจำหน่าย iSEMC, Engle Mount",
    en: "AV MA for Kanidwittaya School, EECi Wangchan Rayong. Became distributor for iSEMC and Engle Mount",
  },
  {
    year: "2563",
    th: "สร้างสตูดิโอ — NDI, Dante, Wowza Server, Acoustic Design, ให้เช่า Internet Bonding",
    en: "Built studio — NDI, Dante, Wowza Server, Acoustic Design. Launched Internet Bonding rental service",
  },
  {
    year: "2564",
    th: "เปิด บริษัท ลงแขก โปรดักชั่น จำกัด ทุนจดทะเบียน 5,000,000 บาท — Video Production, Music, Event",
    en: "Founded Longkaek Production Co., Ltd. with 5M THB capital — Video Production, Music, Event",
  },
] as const;

export function AboutSection() {
  return (
    <section id="about" className="section-band">
      <div className="section-head">
        <h2 className="section-head__title">
          <T th="เกี่ยวกับเรา" en="About Us" />
        </h2>
        <p className="section-head__lead">
          <T
            th="จุดเด่นร่วมของ IDEAL8 Group — เชื่อมโยงเทคโนโลยี งานระบบ และงานสร้างสรรค์"
            en="IDEAL8 Group — Combined Strengths bridging technology, engineering systems, and creative work"
          />
        </p>
      </div>
      <div className="content-block">
        <p>
          <T
            th="IDEAL8 Group มีจุดแข็งในการทำงานที่เชื่อมโยงกันระหว่าง เทคโนโลยี งานระบบ และงานสร้างสรรค์ ทำให้สามารถให้บริการได้ครบวงจร ตั้งแต่การออกแบบระบบ เทคนิคการผลิต การควบคุมคุณภาพ ไปจนถึงการสร้างเนื้อหาและการนำเสนอผลงาน"
            en="IDEAL8 Group excels at bridging technology, engineering systems, and creative work — delivering end-to-end solutions from system design and production techniques to quality control, content creation, and presentation."
          />
        </p>
        <p>
          <T
            th="จุดเด่นสำคัญคือสามารถเข้าใจทั้งฝั่งวิศวกรรมและฝั่งครีเอทีฟ จึงเหมาะกับโครงการที่ต้องการทั้งความถูกต้องทางเทคนิค ความสวยงามในการนำเสนอ และประสิทธิภาพในการใช้งานจริง"
            en="Our key advantage is understanding both engineering and creative sides — ideal for projects requiring technical precision, visual excellence, and real-world performance."
          />
        </p>
      </div>

      <div className="section-head section-head--compact section-head--sm">
        <h2 className="section-head__title">
          <T th="เส้นทางของเรา" en="Our Milestones" />
        </h2>
      </div>
      <div className="milestone-list">
        {MILESTONES.map((item) => (
          <div key={item.year} className="milestone__item">
            <span className="milestone__year">{item.year}</span>
            <span className="milestone__text">
              <T th={item.th} en={item.en} />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
