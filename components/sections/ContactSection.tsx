import { T } from "@/components/T";

export function ContactSection() {
  return (
    <section id="contact" className="section-band">
      <div className="section-head">
        <h2 className="section-head__title">
          <T th="ติดต่อเรา" en="Contact Us" />
        </h2>
      </div>
      <div className="contact-grid contact-grid--single">
        <div className="contact-info">
          <div className="contact-info__label">
            <T
              th="IDEAL8 Co., Ltd. · ลงแขก โปรดักชั่น จำกัด"
              en="IDEAL8 Co., Ltd. · Longkaek Production Co., Ltd."
            />
          </div>
          <div className="contact-info__value">
            39/36 ถ.พหลโยธิน 52 แยก 33
            <br />
            แขวงคลองถนน เขตสายไหม กรุงเทพฯ 10220
            <br />
            <br />
            <a href="mailto:admin@ideal8.co.th">admin@ideal8.co.th</a>
            <br />
            <a href="tel:+66999989894">099-9989894</a>
          </div>
        </div>
      </div>
      <div className="content-block text-center">
        <h3 className="mb-md">
          <T th="ติดตามเรา" en="Follow Us" />
        </h3>
        <p>
          LINE OA: [Admin จะใส่ภายหลัง]
          <br />
          Facebook:{" "}
          <a href="https://www.facebook.com/ideal8studio" target="_blank" rel="noopener noreferrer" className="text-link">
            IDEAL8 Studio
          </a>{" "}
          ·{" "}
          <a href="https://www.facebook.com/longkaekproduction" target="_blank" rel="noopener noreferrer" className="text-link">
            Longkaek Production
          </a>
          <br />
          YouTube:{" "}
          <a href="https://www.youtube.com/@ideal8studio374" target="_blank" rel="noopener noreferrer" className="text-link">
            IDEAL8 Studio
          </a>{" "}
          ·{" "}
          <a href="https://www.youtube.com/@longkaek" target="_blank" rel="noopener noreferrer" className="text-link">
            Longkaek Production
          </a>
        </p>
      </div>
    </section>
  );
}
