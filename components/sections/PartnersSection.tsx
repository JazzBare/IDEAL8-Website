import { T } from "@/components/T";

const PARTNERS = [
  {
    photoTh: "ภาพ: Muse X",
    photoEn: "Photo: Muse X",
    badge: "Music Tech",
    title: "Muse X Academy",
    desc: {
      th: "IDEAL8 ลงทุนห้องอัดเสียง Network Infrastructure CCTV Access Point — เป็น partner ด้านเทคโนโลยีดนตรีและ Creative Production โดยใช้ IDEAL8 Studio ทำงานร่วมกัน",
      en: "IDEAL8 invested in recording studio, network infrastructure, CCTV, access points — partnering on music technology and creative production via IDEAL8 Studio",
    },
    href: "https://www.muse-x-academy.com",
    label: "muse-x-academy.com",
  },
  {
    photoTh: "ภาพ: Kiloview",
    photoEn: "Photo: Kiloview",
    badge: "NDI / Streaming",
    title: "Kiloview Thailand",
    desc: {
      th: "ตัวแทนจำหน่าย Kiloview — ผู้เชี่ยวชาญด้าน NDI, Video Encoder/Decoder, Streaming Solutions",
      en: "Authorized Kiloview distributor — NDI, Video Encoder/Decoder, Streaming Solutions specialist",
    },
    href: "https://www.kiloviewthailand.com",
    label: "kiloviewthailand.com",
  },
] as const;

export function PartnersSection() {
  return (
    <section id="partner" className="section-band">
      <div className="section-head">
        <h2 className="section-head__title">
          <T th="พาร์ทเนอร์" en="Partners" />
        </h2>
      </div>
      <div className="card-grid card-grid--2col">
        {PARTNERS.map((partner) => (
          <article key={partner.title} className="feature-card">
            <div className="feature-card__photo">
              <T th={partner.photoTh} en={partner.photoEn} />
            </div>
            <div className="feature-card__tag">
              <span className="badge-pill">{partner.badge}</span>
            </div>
            <h3 className="feature-card__title">{partner.title}</h3>
            <p className="feature-card__desc">
              <T th={partner.desc.th} en={partner.desc.en} />
            </p>
            <a href={partner.href} target="_blank" rel="noopener noreferrer" className="text-link">
              {partner.label}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
