import Link from "next/link";
import { venues, packages, img } from "../data";

export const metadata = {
  title: "Weddings & Function Halls — Yarl Beach Hotel, Nelliady",
  description: "Grand wedding halls, function halls and a courtyard for weddings, birthdays and corporate events at Yarl Beach Hotel, Nelliady, Karaveddy, Jaffna.",
};

const steps = [
  { n: "1", title: "Enquire", desc: "Share your date, guest count and vision with our team." },
  { n: "2", title: "Design", desc: "We tailor the hall, menu and décor to your taste." },
  { n: "3", title: "Celebrate", desc: "Relax and enjoy — we handle every detail on the day." },
];

export default function EventsPage() {
  return (
    <>
      <header className="page-hero">
        <div className="page-bg" style={{ backgroundImage: `url('${img.mandap}')` }} />
        <div className="page-hero-inner">
          <span className="eyebrow" style={{ justifyContent: "center", color: "var(--gold-400)" }}>Celebrate With Us</span>
          <h1>Weddings &amp; Functions</h1>
          <p>Grand halls and a courtyard for the moments that matter most.</p>
          <div className="crumbs"><Link href="/">Home</Link> / Weddings &amp; Events</div>
        </div>
      </header>

      <section className="section">
        <div className="container split">
          <div className="split-body reveal">
            <span className="eyebrow">Your Celebration, Perfected</span>
            <h2>A grand stage for every occasion</h2>
            <p>
              Whether it&apos;s a wedding for 600 guests or an intimate birthday, Yarl Beach
              offers beautifully decorated, air-conditioned halls and an open courtyard. Our
              dedicated events team handles every detail — the mandap, décor, catering, seating
              and sound — so you can simply enjoy the moment.
            </p>
            <ul className="feature-list">
              <li><span className="ic">✦</span><span>Air-conditioned banquet halls &amp; open courtyard</span></li>
              <li><span className="ic">✦</span><span>Decorated wedding mandap &amp; bridal stage</span></li>
              <li><span className="ic">✦</span><span>Custom buffet &amp; live cooking menus</span></li>
              <li><span className="ic">✦</span><span>On-site rooms for guests &amp; the wedding party</span></li>
            </ul>
            <Link href="/contact#book" className="btn btn-dark">Enquire Now</Link>
          </div>
          <div className="split-media reveal d1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.mandap} alt="Decorated wedding mandap" />
            <div className="badge"><b>600</b><span>Max Guests</span></div>
          </div>
        </div>
      </section>

      {/* Venues */}
      <section className="section bg-sand">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Our Venues</span>
            <h2>Three distinct spaces</h2>
            <p>Choose the setting that fits your celebration — from grand ballroom to open courtyard.</p>
          </div>
          <div className="grid grid-3">
            {venues.map((v, i) => (
              <div className={`svc reveal${i ? " d" + i : ""}`} key={v.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.img} alt={v.name} loading="lazy" />
                <div className="svc-body">
                  <h3>{v.name}</h3>
                  <p>{v.desc}</p>
                  <span className="svc-cap">{v.capacity}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Event Packages</span>
            <h2>Tailored for every occasion</h2>
            <p>Transparent, all-inclusive packages. Custom quotes available — per-plate pricing in LKR.</p>
          </div>
          <div className="grid grid-3">
            {packages.map((p, i) => (
              <div className={`pkg${p.featured ? " featured" : ""} reveal${i ? " d" + i : ""}`} key={p.name}>
                <div className="pkg-top">
                  {p.featured && <span className="ribbon">Popular</span>}
                  <h3>{p.name}</h3>
                  <div className="amount">Rs {p.price}<small>{p.unit}</small></div>
                  <div className="per">{p.note}</div>
                </div>
                <ul className="pkg-list">
                  {p.features.map((f) => (
                    <li key={f}><span className="chk">✓</span> {f}</li>
                  ))}
                </ul>
                <div className="pkg-foot">
                  <Link href="/contact#book" className={`btn ${p.featured ? "btn-gold" : "btn-dark"}`}>Enquire</Link>
                </div>
              </div>
            ))}
          </div>
          <p className="center reveal" style={{ color: "var(--ink-500)", marginTop: "30px", fontSize: "0.9rem" }}>
            Looking for something bespoke?{" "}
            <Link href="/contact#book" style={{ color: "var(--plum-600)", fontWeight: 500 }}>Contact our events team</Link>{" "}
            for a custom proposal.
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-plum">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow" style={{ justifyContent: "center", color: "var(--gold-400)" }}>Simple Process</span>
            <h2>Planning made easy</h2>
          </div>
          <div className="grid grid-3">
            {steps.map((s, i) => (
              <div className={`step reveal${i ? " d" + i : ""}`} key={s.n}>
                <div className="num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band reveal">
            <div className="cta-bg" style={{ backgroundImage: `url('${img.banquet}')` }} />
            <h2>Let&apos;s plan your celebration</h2>
            <p>Tell us about your event and our team will craft a proposal just for you.</p>
            <Link href="/contact#book" className="btn btn-gold">Start Planning →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
