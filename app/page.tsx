"use client";

import { useEffect, useState } from "react";

const work = [
  { key: "realestate", tag: "Platforms", title: "POP — Real Estate Platform", desc: "A multilingual real-estate ecosystem for organizations, brokers, teams, listings, deal rooms and secure employee operations.", ar: "منظومة عقارية متعددة اللغات للشركات والوسطاء والفرق والوحدات وغرف الصفقات وتشغيل الموظفين بأمان.", mark: "PO" },
  { key: "nfc", tag: "Products", title: "Pop by POPWAM", desc: "Smart physical products connected to software experiences, NFC identity and controlled digital profiles.", ar: "منتجات ذكية تجمع بين المنتج الفعلي وتجارب البرمجيات وهوية NFC والملفات الرقمية القابلة للتحكم.", mark: "NFC" },
  { key: "faith", tag: "Mobile", title: "Salati", desc: "A free faith-focused mobile experience for prayer, adhkar, daily progress and helpful home-screen widgets.", ar: "تجربة موبايل مجانية للصلاة والأذكار والمتابعة اليومية وأدوات الشاشة الرئيسية.", mark: "صلاتي" },
  { key: "health", tag: "AI", title: "Atteba", desc: "A medical technology initiative exploring responsible AI-assisted experiences and better access to health information.", ar: "مبادرة تقنية طبية تستكشف تجارب مسؤولة مدعومة بالذكاء الاصطناعي وتحسين الوصول للمعلومات الصحية.", mark: "AI" },
  { key: "productivity", tag: "Mobile", title: "Poptodo", desc: "A focused productivity companion designed to make everyday planning clearer and lighter.", ar: "رفيق إنتاجية بسيط يهدف إلى جعل التخطيط اليومي أوضح وأسهل.", mark: "✓" },
];

const t = {
  en: {
    nav: ["Services", "Work", "Company", "Contact"], eyebrow: "Registered Egyptian software business",
    h1a: "Software built for", h1b: "real-world trust.",
    lead: "We design and build dependable digital products—from business platforms and web systems to mobile experiences and applied AI.",
    cta: "Explore our work", secondary: "Verify company details", stat1: "Software design", stat2: "Sole proprietorship", stat3: "Egypt",
    servicesKicker: "What we do", servicesTitle: "From idea to dependable product.",
    services: [["01", "Web platforms", "Fast, scalable business websites, portals, dashboards and multilingual platforms."], ["02", "Mobile products", "Thoughtful Android and cross-platform experiences connected to reliable backends."], ["03", "Applied AI", "Practical AI integrations, document workflows and automation with responsible controls."], ["04", "Product systems", "Product strategy, UX, software architecture and integrations that work together."]],
    workKicker: "Selected work", workTitle: "Products shaped around real needs.", all: "All",
    companyKicker: "Company identity", companyTitle: "Clear, verifiable business information.", companyLead: "We publish consistent legal information so partners, customers and platform reviewers can identify the business with confidence.",
    legalName: "Legal entity name", trade: "Trade style", structure: "Legal structure", address: "Registered address", duns: "D‑U‑N‑S Number", verified: "Business information",
    compliance: "Compliance-first presence", complianceText: "This website clearly identifies the business, its services, contact route and policies. Official documents are provided privately to authorized platform review channels when requested.",
    contactKicker: "Start a conversation", contactTitle: "Have a product worth building?", contactLead: "Tell us what you are trying to launch, improve or validate. We will turn it into a clear next step.", contactBtn: "Contact the business", response: "Business enquiries • Egypt",
    footer: "Software design and digital product development.", privacy: "Privacy", terms: "Terms", contact: "Contact", rights: "All rights reserved.", lang: "العربية"
  },
  ar: {
    nav: ["الخدمات", "الأعمال", "الشركة", "تواصل معنا"], eyebrow: "منشأة برمجيات مصرية مسجلة",
    h1a: "برمجيات مبنية على", h1b: "ثقة حقيقية.",
    lead: "نصمم ونطوّر منتجات رقمية موثوقة؛ من منصات الأعمال وأنظمة الويب إلى تطبيقات الموبايل وحلول الذكاء الاصطناعي.",
    cta: "شاهد أعمالنا", secondary: "تحقق من بيانات الشركة", stat1: "تصميم البرمجيات", stat2: "منشأة فردية", stat3: "مصر",
    servicesKicker: "ماذا نقدم", servicesTitle: "من الفكرة إلى منتج يعتمد عليه.",
    services: [["01", "منصات الويب", "مواقع أعمال وبوابات ولوحات تحكم ومنصات متعددة اللغات بسرعة وقابلية للتوسع."], ["02", "تطبيقات الموبايل", "تجارب أندرويد ومتعددة المنصات متصلة بأنظمة خلفية موثوقة."], ["03", "الذكاء الاصطناعي التطبيقي", "دمج عملي للذكاء الاصطناعي وأتمتة المستندات والمهام بضوابط مسؤولة."], ["04", "أنظمة المنتجات", "استراتيجية المنتج وتجربة المستخدم وهندسة البرمجيات والتكاملات في منظومة واحدة."]],
    workKicker: "أعمال مختارة", workTitle: "منتجات صُممت لاحتياجات حقيقية.", all: "الكل",
    companyKicker: "هوية المنشأة", companyTitle: "بيانات واضحة وقابلة للتحقق.", companyLead: "ننشر بيانات قانونية متسقة حتى يتمكن الشركاء والعملاء ومراجعو المنصات من التعرف على المنشأة بثقة.",
    legalName: "الاسم القانوني", trade: "الاسم التجاري", structure: "الشكل القانوني", address: "العنوان المسجل", duns: "رقم D‑U‑N‑S", verified: "بيانات المنشأة",
    compliance: "حضور متوافق وواضح", complianceText: "يوضح الموقع هوية المنشأة وخدماتها وطريقة التواصل وسياساتها. تُقدَّم المستندات الرسمية بصورة خاصة إلى قنوات المراجعة المعتمدة عند الطلب.",
    contactKicker: "ابدأ المحادثة", contactTitle: "عندك منتج يستحق التنفيذ؟", contactLead: "احكِ لنا ما تريد إطلاقه أو تطويره أو التحقق منه، وسنحوّله إلى خطوة تالية واضحة.", contactBtn: "تواصل مع المنشأة", response: "استفسارات الأعمال • مصر",
    footer: "تصميم البرمجيات وتطوير المنتجات الرقمية.", privacy: "الخصوصية", terms: "الشروط", contact: "التواصل", rights: "جميع الحقوق محفوظة.", lang: "English"
  }
};

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function Home() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("All");
  const [progress, setProgress] = useState(0);
  const c = t[lang];
  const tags = ["All", "Platforms", "Products", "Mobile", "AI"];

  useEffect(() => {
    const onScroll = () => setProgress((window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) * 100);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleLang = () => setLang(lang === "en" ? "ar" : "en");

  return (
    <main dir={lang === "ar" ? "rtl" : "ltr"} className={lang === "ar" ? "arabic" : ""}>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Mamdouh Kemisha for Software Design home"><span className="brand-orbit"><i /></span><span><b>MAMDOUH KEMISHA</b><small>SOFTWARE DESIGN</small></span></a>
        <nav className={menu ? "nav open" : "nav"} aria-label="Main navigation">
          {c.nav.map((item, i) => <a key={item} href={["#services", "#work", "#company", "#contact"][i]} onClick={() => setMenu(false)}>{item}</a>)}
        </nav>
        <div className="header-actions"><button className="lang" onClick={toggleLang}>{c.lang}</button><button className="menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu"><span /><span /></button></div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy reveal">
          <div className="eyebrow"><span />{c.eyebrow}</div>
          <h1>{c.h1a}<br /><em>{c.h1b}</em></h1>
          <p>{c.lead}</p>
          <div className="hero-actions"><a className="button primary" href="#work">{c.cta} <Arrow /></a><a className="button ghost" href="#company">{c.secondary}</a></div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="orbital"><div className="orbit o1" /><div className="orbit o2" /><div className="core"><span>P</span><small>DESIGN<br />BUILD<br />EVOLVE</small></div><i className="sat s1" /><i className="sat s2" /><i className="sat s3" /></div>
          <div className="signal-card"><span>ENTITY STATUS</span><b>ACTIVE BUSINESS</b><i /></div>
        </div>
        <div className="hero-stats"><div><span>01</span><b>{c.stat1}</b></div><div><span>02</span><b>{c.stat2}</b></div><div><span>03</span><b>{c.stat3}</b></div></div>
      </section>

      <section className="section services" id="services">
        <div className="section-head"><div><span className="kicker">{c.servicesKicker}</span><h2>{c.servicesTitle}</h2></div><p className="section-number">01 / 04</p></div>
        <div className="service-grid">{c.services.map(([n,title,desc]) => <article className="service-card" key={n}><span>{n}</span><div className="service-icon">{n === "01" ? "⌘" : n === "02" ? "◫" : n === "03" ? "✦" : "◎"}</div><h3>{title}</h3><p>{desc}</p><i /></article>)}</div>
      </section>

      <section className="section work" id="work">
        <div className="section-head"><div><span className="kicker">{c.workKicker}</span><h2>{c.workTitle}</h2></div><p className="section-number">02 / 04</p></div>
        <div className="filters">{tags.map(tag => <button key={tag} className={filter === tag ? "active" : ""} onClick={() => setFilter(tag)}>{tag === "All" ? c.all : tag}</button>)}</div>
        <div className="work-grid">{work.filter(x => filter === "All" || x.tag === filter).map((item, i) => <article className={`project p${i%3}`} key={item.key}><div className="project-art"><span>{item.mark}</span><i /><b>{String(i+1).padStart(2,"0")}</b></div><div className="project-copy"><small>{item.tag}</small><h3>{item.title}</h3><p>{lang === "ar" ? item.ar : item.desc}</p></div></article>)}</div>
      </section>

      <section className="section company" id="company">
        <div className="company-intro"><span className="kicker">{c.companyKicker}</span><h2>{c.companyTitle}</h2><p>{c.companyLead}</p><div className="seal"><span>✓</span><div><b>{c.verified}</b><small>DUNS REGISTERED</small></div></div></div>
        <div className="legal-card">
          <div className="legal-top"><span>LEGAL PROFILE</span><b>EG / 2024</b></div>
          <dl><div><dt>{c.legalName}</dt><dd>MAMDOUH MAMDOUH SAAD<br />ABULENEIN KEMISHA</dd></div><div><dt>{c.trade}</dt><dd>MAMDOUH KEMISHA FOR<br />SOFTWARE DESIGN</dd></div><div><dt>{c.duns}</dt><dd className="duns">849222169</dd></div><div><dt>{c.structure}</dt><dd>{lang === "ar" ? "منشأة فردية" : "Sole Proprietorship"}</dd></div><div className="wide"><dt>{c.address}</dt><dd>Zayan Street, Al Bahariyah District,<br />Al Baralus District, Egypt</dd></div></dl>
          <div className="legal-note"><span>i</span><p><b>{c.compliance}</b>{c.complianceText}</p></div>
        </div>
      </section>

      <section className="contact-band" id="contact"><div><span className="kicker">{c.contactKicker}</span><h2>{c.contactTitle}</h2><p>{c.contactLead}</p></div><div className="contact-action"><a href="/contact" className="round-button" aria-label={c.contactBtn}><span><Arrow /></span>{c.contactBtn}</a><small>{c.response}</small></div></section>

      <footer><div className="brand footer-brand"><span className="brand-orbit"><i /></span><span><b>MAMDOUH KEMISHA</b><small>SOFTWARE DESIGN</small></span></div><p>{c.footer}</p><div className="footer-links"><a href="/privacy">{c.privacy}</a><a href="/terms">{c.terms}</a><a href="/contact">{c.contact}</a></div><small>© {new Date().getFullYear()} Mamdouh Kemisha. {c.rights}</small></footer>
    </main>
  );
}
