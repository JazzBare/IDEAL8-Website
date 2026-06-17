import { T } from "@/components/T";

export function CtaSection() {
  return (
    <section className="cta-band">
      <h2 className="cta-band__title">
        <T th="พร้อมให้คำปรึกษา" en="Ready To Consult" />
      </h2>
      <p className="cta-band__text">
        <T
          th="ไม่ว่าจะเป็นงานระบบวิศวกรรม สตูดิโอ หรือโปรดักชั่น — ติดต่อเราได้เลย"
          en="Whether engineering systems, studio, or production — contact us today"
        />
      </p>
      <a href="#contact" className="btn-primary">
        <T th="ติดต่อเรา / ขอราคา" en="Contact Us / Get Quote" />
      </a>
    </section>
  );
}
