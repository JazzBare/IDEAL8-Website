import { T } from "@/components/T";

const STUDIOS = [
  {
    photo: true,
    photoTh: "ภาพ: Studio A",
    photoEn: "Photo: Studio A",
    badge: "8×10×7m",
    title: "Studio A",
    desc: {
      th: "สตูดิโอหลักขนาดใหญ่ สำหรับถ่ายทำ Multicamera, Live Session, Concert, Event",
      en: "Main large studio for Multicamera production, Live Sessions, Concerts, Events",
    },
  },
  {
    photo: true,
    photoTh: "ภาพ: Studio B",
    photoEn: "Photo: Studio B",
    badge: "8×8×4m",
    title: "Studio B",
    desc: {
      th: "สตูดิโอขนาดกลาง สำหรับงาน Interview, Podcast, Recording",
      en: "Medium studio for Interviews, Podcasts, Recording",
    },
  },
  {
    photo: false,
    badge: "Acoustic",
    title: { th: "ห้องบันทึกเสียง", en: "Recording Room" },
    desc: {
      th: "ห้องบันทึกเสียงมาตรฐาน สำหรับ Music Production, Mixing, Mastering",
      en: "Standard recording room for Music Production, Mixing, Mastering",
    },
  },
  {
    photo: false,
    badge: "Control",
    title: { th: "ห้องควบคุม", en: "Control Room" },
    desc: {
      th: "ห้องควบคุมการถ่ายทำ ระบบ Switcher, Streaming, Recording",
      en: "Production control room — Switcher, Streaming, Recording systems",
    },
  },
] as const;

export function StudioSection() {
  return (
    <section id="studio" className="section-band">
      <div className="section-head">
        <h2 className="section-head__title">IDEAL8 Studio</h2>
        <p className="section-head__lead">
          <T
            th="สตูดิโอถ่ายทำและบันทึกเสียง 3 ชั้น พร้อมอุปกรณ์ระดับมืออาชีพ"
            en="A 3-floor production and recording studio with professional equipment for Live Streaming, Video Production, Music Production, Conference, and Virtual Events"
          />
        </p>
      </div>
      <div className="card-grid card-grid--2col">
        {STUDIOS.map((studio) => (
          <article key={typeof studio.title === "string" ? studio.title : studio.title.en} className="feature-card">
            {"photo" in studio && studio.photo && (
              <div className="feature-card__photo">
                <T th={studio.photoTh} en={studio.photoEn} />
              </div>
            )}
            <div className="feature-card__tag">
              <span className="badge-pill">{studio.badge}</span>
            </div>
            <h3 className="feature-card__title">
              {typeof studio.title === "string" ? studio.title : <T th={studio.title.th} en={studio.title.en} />}
            </h3>
            <p className="feature-card__desc">
              <T th={studio.desc.th} en={studio.desc.en} />
            </p>
          </article>
        ))}
      </div>

      <div className="content-block text-center">
        <h3 className="mb-md">
          <T th="สนใจเช่าสตูดิโอ?" en="Interested in Studio Rental?" />
        </h3>
        <p>
          <T
            th="Dry Hire · LED Virtual Production · Private Buyout — ราคาขึ้นอยู่กับ scope และวันที่จอง ติดต่อเพื่อขอใบเสนอราคา"
            en="Dry Hire · LED Virtual Production · Private Buyout — pricing depends on scope and dates. Contact us for a quote."
          />
        </p>
        <a href="#contact" className="btn-primary">
          <T th="ขอใบเสนอราคา" en="Request a Quote" />
        </a>
      </div>

      <div className="content-block text-center">
        <h3 className="mb-md">
          <T th="ผังสตูดิโอ 3 ชั้น" en="Studio Floorplan — 3 Floors" />
        </h3>
        <div className="floorplan-frame">
          <p>
            <T
              th={
                <>
                  [ ใส่ภาพ Floorplan ที่นี่ ]
                  <br />
                  ชั้น 1: Garden, VIP Living, Kitchen, Recording Room
                  <br />
                  ชั้น 2: Studio A (8×10×7m), Living Zone
                  <br />
                  ชั้น 3: Control Room, Studio B (8×8×4m)
                </>
              }
              en={
                <>
                  [ Insert Floorplan Image Here ]
                  <br />
                  Floor 1: Garden, VIP Living, Kitchen, Recording Room
                  <br />
                  Floor 2: Studio A (8×10×7m), Living Zone
                  <br />
                  Floor 3: Control Room, Studio B (8×8×4m)
                </>
              }
            />
          </p>
        </div>
      </div>
    </section>
  );
}
