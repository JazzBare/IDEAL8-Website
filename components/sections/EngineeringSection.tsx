import { T } from "@/components/T";

const SERVICES = [
  {
    badge: "AV",
    title: "AV System",
    items: [
      { th: "ระบบภาพและเสียง ห้องประชุม", en: "Conference room AV systems" },
      { th: "Video Wall / LED Full Color", en: "Video Wall / LED Full Color" },
      { th: "ระบบ Conference", en: "Conference systems" },
      { th: "Digital Signage", en: "Digital Signage" },
    ],
  },
  {
    badge: "Security",
    title: "CCTV & Security",
    items: [
      { th: "กล้อง IP Camera / NVR / PoE", en: "IP Camera / NVR / PoE" },
      { th: "ระบบรักษาความปลอดภัย", en: "Security systems" },
      { th: "ระบบ Access Control", en: "Access Control systems" },
      { th: "MA ระบบกล้องวงจรปิด", en: "CCTV maintenance" },
    ],
  },
  {
    badge: "Network",
    title: "Network",
    items: [
      { th: "LAN Cat6 / Cat6A", en: "LAN Cat6 / Cat6A" },
      { th: "Fiber Optic", en: "Fiber Optic" },
      { th: "Patch Panel / Network Rack", en: "Patch Panel / Network Rack" },
      { th: "Core Switch / Access Switch", en: "Core Switch / Access Switch" },
    ],
  },
  {
    badge: "Broadcast",
    title: "Live Broadcasting",
    items: [
      { th: "ระบบ Multicamera", en: "Multicamera systems" },
      { th: "Video Switcher & Recording", en: "Video Switcher & Recording" },
      { th: "Streaming Server (Wowza)", en: "Streaming Server (Wowza)" },
      { th: "Internet Bonding", en: "Internet Bonding" },
    ],
  },
  {
    badge: "Studio",
    title: "Studio System",
    items: [
      { th: "Acoustic Design", en: "Acoustic Design" },
      { th: "Recording Studio", en: "Recording Studio" },
      { th: "ระบบ NDI / Dante", en: "NDI / Dante systems" },
      { th: "ระบบกันเสียง", en: "Sound isolation" },
    ],
  },
  {
    badge: "Integration",
    title: "IoT & Solar",
    items: [
      { th: "ระบบ IoT", en: "IoT systems" },
      { th: "Solar Cell", en: "Solar Cell" },
      { th: "System Integration", en: "System Integration" },
      { th: "M&E Cabling", en: "M&E Cabling" },
    ],
  },
] as const;

export function EngineeringSection() {
  return (
    <section id="engineering" className="section-band section-band--soft">
      <div className="section-head">
        <h2 className="section-head__title">
          <T th="วิศวกรรม" en="Engineering" />
        </h2>
        <p className="section-head__lead">
          <T
            th="บริษัท ไอเดียล8 จำกัด — ออกแบบ ติดตั้ง และให้บริการระบบเทคโนโลยีแบบครบวงจร"
            en="IDEAL8 Co., Ltd. — designs, installs, and provides technology systems end-to-end"
          />
        </p>
      </div>
      <div className="card-grid">
        {SERVICES.map((service) => (
          <article key={service.title} className="product-mockup-card">
            <div className="feature-card__tag">
              <span className="badge-pill badge-pill--elevated">{service.badge}</span>
            </div>
            <h3 className="product-mockup-card__title">{service.title}</h3>
            <ul className="service-list">
              {service.items.map((item) => (
                <li key={item.en}>
                  <T th={item.th} en={item.en} />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="partners-band partners-band--dark">
        <h3 className="mb-md">
          <T th="พาร์ทเนอร์ด้านวิศวกรรม" en="Engineering Partners" />
        </h3>
        <p>NEC · iSEMC · Engle Mount · Kiloview Thailand</p>
        <p className="mt-sm">
          <T th="ตัวแทนจำหน่าย Kiloview Thailand — " en="Authorized Distributor Kiloview Thailand — " />
          <a href="https://www.kiloviewthailand.com" target="_blank" rel="noopener noreferrer">
            kiloviewthailand.com
          </a>
        </p>
      </div>
    </section>
  );
}
