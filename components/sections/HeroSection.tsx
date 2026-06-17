import { T } from "@/components/T";

export function HeroSection() {
  return (
    <section id="home" className="hero-band">
      <div className="hero-band__grid">
        <div>
          <h1 className="hero-band__title">
            <T
              th={
                <>
                  เทคโนโลยี × ความสร้างสรรค์
                  <br />
                  โซลูชันครบวงจร
                </>
              }
              en={
                <>
                  Technology × Creative
                  <br />
                  Complete Solutions
                </>
              }
            />
          </h1>
          <p className="hero-band__subtitle">
            <T
              th="ออกแบบ ติดตั้ง ระบบเทคโนโลยี ผลิตสื่อสร้างสรรค์ ครบจบในที่เดียว ตั้งแต่งานวิศวกรรม ระบบภาพเสียง สตูดิโอ ไปจนถึงโปรดักชั่นและอีเวนต์"
              en="Design, install, and integrate technology systems. Produce creative media — all in one place. From engineering and AV systems to studio production and events."
            />
          </p>
          <div className="hero-band__actions">
            <a href="#engineering" className="btn-primary">
              <T th="สำรวจบริการ" en="Explore Services" />
            </a>
            <a href="#contact" className="btn-secondary">
              <T th="ติดต่อเรา" en="Contact Us" />
            </a>
          </div>
        </div>
        <aside className="ide-mockup-card">
          <div className="ide-mockup-card__toolbar">
            <span className="timeline-pill timeline-pill--thinking">Thinking</span>
            <span className="timeline-pill timeline-pill--grep">Grepping</span>
            <span className="timeline-pill timeline-pill--read">Reading</span>
            <span className="timeline-pill timeline-pill--edit">Editing</span>
            <span className="timeline-pill timeline-pill--done">Done</span>
          </div>
          <div className="ide-mockup-card__body">
            <div className="ide-mockup-card__label">System Integration</div>
            <div className="ide-mockup-card__title">
              <T th="เทคโนโลยีที่ทำงานจริง" en="Technology That Works" />
            </div>
            <div className="ide-pane code-window">
              <span className="hl">// IDEAL8 Stack</span>
              <br />
              <span className="kw">const</span> services = [<span className="str">&apos;AV&apos;</span>,{" "}
              <span className="str">&apos;CCTV&apos;</span>, <span className="str">&apos;Network&apos;</span>];
              <br />
              <span className="kw">import</span> {"{ NDI, Dante, Wowza }"}{" "}
              <span className="kw">from</span> <span className="str">&apos;studio&apos;</span>;
              <br />
              <span className="hl">→ complete solutions</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
