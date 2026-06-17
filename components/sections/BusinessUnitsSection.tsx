import { T } from "@/components/T";

const UNITS = [
  {
    photoTh: "ภาพ: ระบบ AV",
    photoEn: "Photo: AV System",
    badge: "Engineering",
    title: { th: "วิศวกรรม", en: "Engineering" },
    desc: {
      th: "ออกแบบ ติดตั้ง ระบบ M&E ครบวงจร — AV, CCTV, Network, Solar Cell, System Integration",
      en: "Design and install complete M&E systems — AV, CCTV, Network, Solar Cell, System Integration",
    },
    href: "#engineering",
  },
  {
    photoTh: "ภาพ: สตูดิโอ",
    photoEn: "Photo: Studio",
    badge: "Studio",
    title: null,
    titleText: "IDEAL8 Studio",
    desc: {
      th: "สตูดิโอถ่ายทำ บันทึกเสียง ควบคุม 3 ชั้น — Studio A, Studio B, Recording Room",
      en: "Production studio with recording, control — 3 floors — Studio A, Studio B, Recording Room",
    },
    href: "#studio",
  },
  {
    photoTh: "ภาพ: โปรดักชั่น",
    photoEn: "Photo: Production",
    badge: "Production",
    title: { th: "โปรดักชั่น", en: "Production" },
    desc: {
      th: "ผลิตสื่อ วิดีโอ ดนตรี อีเวนต์ คอนเสิร์ต รายการสัมภาษณ์ สารคดี",
      en: "Media production, video, music, events, concerts, interviews, documentaries",
    },
    href: "#production",
  },
] as const;

export function BusinessUnitsSection() {
  return (
    <section className="section-band section-band--soft">
      <div className="section-head">
        <h2 className="section-head__title">
          <T th="หน่วยธุรกิจหลัก" en="Core Business Units" />
        </h2>
      </div>
      <div className="card-grid">
        {UNITS.map((unit) => (
          <article key={unit.href} className="feature-card">
            <div className="feature-card__photo">
              <T th={unit.photoTh} en={unit.photoEn} />
            </div>
            <div className="feature-card__tag">
              <span className="badge-pill">{unit.badge}</span>
            </div>
            <h3 className="feature-card__title">
              {"title" in unit && unit.title ? (
                <T th={unit.title.th} en={unit.title.en} />
              ) : (
                "titleText" in unit ? unit.titleText : null
              )}
            </h3>
            <p className="feature-card__desc">
              <T th={unit.desc.th} en={unit.desc.en} />
            </p>
            <a href={unit.href} className="text-link">
              <T th="ดูรายละเอียด" en="Learn more" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
