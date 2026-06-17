import { BrandSpike } from "@/components/BrandSpike";
import { T } from "@/components/T";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <BrandSpike />
        <span className="footer__brand-name">IDEAL8</span>
      </div>
      <div className="footer__grid">
        <div>
          <div className="footer__col-title">
            <T th="หน่วยธุรกิจ" en="Business Units" />
          </div>
          <a href="#engineering">
            <T th="วิศวกรรม" en="Engineering" />
          </a>
          <a href="#studio">IDEAL8 Studio</a>
          <a href="#production">
            <T th="โปรดักชั่น" en="Production" />
          </a>
        </div>
        <div>
          <div className="footer__col-title">
            <T th="บริษัท" en="Company" />
          </div>
          <a href="#about">
            <T th="เกี่ยวกับเรา" en="About" />
          </a>
          <a href="#partner">
            <T th="พาร์ทเนอร์" en="Partners" />
          </a>
          <a href="#contact">
            <T th="ติดต่อ" en="Contact" />
          </a>
        </div>
        <div>
          <div className="footer__col-title">IDEAL8</div>
          <a href="https://www.facebook.com/ideal8studio" target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          <a href="https://www.youtube.com/@ideal8studio374" target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
          <a href="mailto:admin@ideal8.co.th">admin@ideal8.co.th</a>
        </div>
        <div>
          <div className="footer__col-title">Longkaek</div>
          <a href="https://www.facebook.com/longkaekproduction" target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          <a href="https://www.youtube.com/@longkaek" target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
        </div>
      </div>
      <div className="footer__bottom">
        <p>
          © 2026 IDEAL8 Group —{" "}
          <a href="https://www.facebook.com/ideal8studio" target="_blank" rel="noopener noreferrer">
            IDEAL8 Co., Ltd.
          </a>{" "}
          ·{" "}
          <a href="https://www.facebook.com/longkaekproduction" target="_blank" rel="noopener noreferrer">
            Longkaek Production Co., Ltd.
          </a>
        </p>
        <p className="footer__tagline">
          <T th="IDEAL8 — เทคโนโลยี × ความสร้างสรรค์" en="IDEAL8 — Technology × Creative" />
        </p>
      </div>
    </footer>
  );
}
