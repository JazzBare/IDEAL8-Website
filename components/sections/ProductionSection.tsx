import { T } from "@/components/T";

const CATEGORIES = [
  {
    badge: "Video",
    title: { th: "วิดีโอ โปรดักชั่น", en: "Video Production" },
    items: [
      { th: "ผลิตรายการและวิดีโอคอนเทนต์", en: "TV shows and video content" },
      { th: "Multicamera Production", en: "Multicamera Production" },
      { th: "สารคดี ดนตรี วัฒนธรรม", en: "Music & cultural documentaries" },
      { th: "Content สำหรับ YouTube, FB, TikTok", en: "Content for YouTube, FB, TikTok" },
    ],
  },
  {
    badge: "Music",
    title: { th: "ดนตรี โปรดักชั่น", en: "Music Production" },
    items: [
      { th: "Live Session", en: "Live Session" },
      { th: "บันทึกเสียง Mixing & Mastering", en: "Recording, Mixing & Mastering" },
      { th: "เพลง Tribute / Cover / Special", en: "Tribute / Cover / Special songs" },
      { th: "โปรโมตศิลปินและผลงานเพลง", en: "Artist and music promotion" },
    ],
  },
  {
    badge: "Events",
    title: { th: "อีเวนต์ & คอนเสิร์ต", en: "Events & Concerts" },
    items: [
      { th: "คอนเสิร์ต ขนาดเล็ก–กลาง", en: "Small–medium concerts" },
      { th: "Event & Party Planner", en: "Event & Party Planner" },
      { th: "ระบบเสียง แสง เวที", en: "Sound, lighting, stage systems" },
      { th: "Press Conference", en: "Press Conference" },
    ],
  },
  {
    badge: "Travel",
    title: null,
    titleText: "Trip Organizer",
    items: [
      { th: "Incentive Group (In/Out bound)", en: "Incentive Group (In/Out bound)" },
      { th: "Corporate Outing", en: "Corporate Outing" },
      { th: "CSR & Sustainability", en: "CSR & Sustainability" },
      { th: "Team Building & Activity", en: "Team Building & Activity" },
    ],
  },
] as const;

const WORKS = [
  {
    badge: "Show",
    title: { th: "เชิญมาลงแขก", en: "Chern Ma Longkaek" },
    desc: {
      th: "รายการสัมภาษณ์ดนตรี ศิลปะ และวงการบันเทิง — Multicamera, บันทึกเสียง, ตัดต่อ",
      en: "Music & arts interview show — Multicamera, recording, editing",
    },
  },
  {
    badge: "Show",
    title: { th: "คนละเพลงเดียวกัน", en: "Khon La Pleng Diao Kan" },
    desc: {
      th: "รายการเรื่องราวของบทเพลง เชื่อมโยงประวัติ ความทรงจำ ศิลปิน",
      en: "A show about songs — connecting history, memories, and artists",
    },
  },
  {
    badge: "Live Session",
    title: null,
    titleText: "Mint Passakorn Group",
    desc: {
      th: "Jazz & Tribute To American Songwriters — Live Session คุณภาพสูง",
      en: "Jazz & Tribute To American Songwriters — High-quality Live Session",
    },
  },
] as const;

export function ProductionSection() {
  return (
    <section id="production" className="section-band section-band--soft">
      <div className="section-head">
        <h2 className="section-head__title">
          <T th="โปรดักชั่น" en="Production" />
        </h2>
        <p className="section-head__lead">
          <T
            th="บริษัท ลงแขก โปรดักชั่น จำกัด — ผลิตสื่อสร้างสรรค์ อีเวนต์ ดนตรี คอนเสิร์ต"
            en="Longkaek Production Co., Ltd. — creative media production, events, music, concerts, interviews, and cultural content"
          />
        </p>
      </div>
      <div className="card-grid card-grid--2col">
        {CATEGORIES.map((cat) => (
          <article key={cat.badge} className="feature-card">
            <div className="feature-card__tag">
              <span className="badge-pill">{cat.badge}</span>
            </div>
            <h3 className="feature-card__title">
              {cat.title ? <T th={cat.title.th} en={cat.title.en} /> : "titleText" in cat ? cat.titleText : null}
            </h3>
            <ul className="service-list">
              {cat.items.map((item) => (
                <li key={item.en}>
                  <T th={item.th} en={item.en} />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="content-block text-center">
        <h3 className="mb-md">
          <T th="สนใจงานโปรดักชั่น?" en="Interested in Production Services?" />
        </h3>
        <p>
          <T
            th="Corporate Video · Live Streaming · Creator Content — ราคาขึ้นอยู่กับ scope ติดต่อเพื่อขอใบเสนอราคา · งานดนตรีล้วน → Muse [X] Studio"
            en="Corporate Video · Live Streaming · Creator Content — pricing depends on scope. Contact us for a quote · Pure music work → Muse [X] Studio"
          />
        </p>
        <a href="#contact" className="btn-primary">
          <T th="ขอใบเสนอราคา" en="Request a Quote" />
        </a>
      </div>

      <div className="section-head section-head--compact section-head--sm">
        <h2 className="section-head__title">
          <T th="ผลงานเด่น" en="Featured Works" />
        </h2>
      </div>
      <div className="card-grid">
        {WORKS.map((work, i) => (
          <article key={i} className="feature-card">
            <div className="feature-card__tag">
              <span className="badge-pill">{work.badge}</span>
            </div>
            <h3 className="feature-card__title">
              {"title" in work && work.title ? (
                <T th={work.title.th} en={work.title.en} />
              ) : (
                work.titleText
              )}
            </h3>
            <p className="feature-card__desc">
              <T th={work.desc.th} en={work.desc.en} />
            </p>
          </article>
        ))}
      </div>
      <div className="content-block text-center">
        <a href="https://www.youtube.com/@longkaek" target="_blank" rel="noopener noreferrer" className="text-link">
          YouTube
        </a>
        &nbsp;&nbsp;
        <a href="https://www.facebook.com/longkaekproduction" target="_blank" rel="noopener noreferrer" className="text-link">
          Facebook
        </a>
      </div>
    </section>
  );
}
