# IDEAL8 Group Website

> Technology × Creative — Complete Solutions

## 📁 Project Structure

```
ideal8-group-website/
├── index.html          ← หน้าแรก (Single Page)
├── css/
│   ├── tokens.css      ← Design tokens (Dell 1996 language)
│   └── style.css       ← Component styles
├── js/
│   └── lang.js         ← Language toggle (TH/EN)
├── images/             ← รูปภาพ (ใส่ภายหลัง)
└── pages/              ← หน้าแยก (ถ้าต้องการ Multi-page)
```

## 🎨 Design Language

Dell 1996 Retro — ตามไฟล์ `DESIGN-dell-1996.md`

- Black page frame 8px
- Flat color-block ribbon cards
- Arial Black display / Times Roman body
- GIF-style stickers (NEW!, BUY)
- No soft shadows, no border-radius (except circular seals)

## 🌐 Bilingual Support

- Toggle TH/EN ที่ top banner
- ใช้ `data-lang="th"` หรือ `data-lang="en"` บน `<html>`
- `<span class="th">` สำหรับภาษาไทย
- `<span class="en">` สำหรับภาษาอังกฤษ
- เก็บภาษาที่เลือกใน localStorage

## 📄 Content Sections

1. **Home** — Hero + 3 BU overview cards
2. **About** — ประวัติบริษัท, Milestone, ผู้บริหาร
3. **Engineering** — IDEAL8 services (AV, CCTV, Network, etc.)
4. **Studio** — IDEAL8 Studio (3 floors)
5. **Production** — ลงแขก โปรดักชั่น (Video, Music, Event)
6. **Partners** — Muse X Academy, Kiloview Thailand
7. **Contact** — ข้อมูลติดต่อ + Social Media

## 🚀 วิธีเปิดดู

1. เปิด `index.html` ในเบราว์เซอร์
2. หรือใช้ Live Server ใน VS Code / Cursor

## 📝 สิ่งที่ต้องเพิ่มภายหลัง

- [ ] รูปภาพจริง (ภาพสตูดิโอ, ผลงาน, ทีมงาน)
- [ ] เบอร์โทร / Email / LINE OA (Admin จะให้มา)
- [ ] Floorplan จริงของสตูดิโอ
- [ ] หน้า Quotation / Rate Card (อนาคต)
- [ ] หน้า Kiloview Thailand (อนาคต)
- [ ] SEO meta tags
- [ ] Favicon
- [ ] OG Image สำหรับ Social Share

## 🛠️ Tech Stack

- HTML5
- CSS3 (Custom Properties)
- Vanilla JavaScript (no framework)
- Responsive design (mobile-first)
