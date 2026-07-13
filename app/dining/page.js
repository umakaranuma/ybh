import Link from "next/link";
import { menu, img } from "../data";

export const metadata = {
  title: "Restaurant & Dining — Yarl Beach Hotel, Nelliady",
  description: "Authentic Jaffna and South Indian cuisine at Yarl Beach Hotel's restaurant in Nelliady, Karaveddy, Jaffna.",
};

export default function DiningPage() {
  return (
    <>
      <header className="page-hero">
        <div className="page-bg" style={{ backgroundImage: `url('${img.restaurant}')` }} />
        <div className="page-hero-inner">
          <span className="eyebrow" style={{ justifyContent: "center", color: "var(--gold-400)" }}>Taste of the North</span>
          <h1>Our Restaurant</h1>
          <p>Authentic Jaffna &amp; South Indian flavours, served with warmth.</p>
          <div className="crumbs"><Link href="/">Home</Link> / Dining</div>
        </div>
      </header>

      <section className="section">
        <div className="container split">
          <div className="split-media reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.food} alt="Restaurant dish" />
            <div className="badge"><b>7am</b><span>– 11pm Daily</span></div>
          </div>
          <div className="split-body reveal d1">
            <span className="eyebrow">Our Kitchen</span>
            <h2>Flavours rooted in Jaffna</h2>
            <p>
              At the heart of Yarl Beach is a kitchen devoted to the bold, aromatic cuisine of
              the North. Our chefs work with fresh produce and spices from local markets to
              bring you dishes that taste of home.
            </p>
            <p>
              Dine indoors in cool comfort, or take a table in the open-air courtyard. From
              leisurely breakfasts to family dinners, every meal is served with care.
            </p>
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "8px" }}>
              <Link href="/contact#book" className="btn btn-dark">Reserve a Table</Link>
              <a href="#menu" className="btn btn-soft">View Menu ↓</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand" id="menu">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">À La Carte</span>
            <h2>Our Menu</h2>
            <p>A selection of guest favourites. All prices in Sri Lankan Rupees (LKR).</p>
          </div>

          <div className="menu-cols">
            {menu.map((cat, ci) => (
              <div className={`menu-cat reveal${ci % 2 ? " d1" : ""}`} key={cat.title}>
                <h3><span style={{ color: "var(--gold-600)" }}>{cat.icon}</span> {cat.title}</h3>
                {cat.items.map((it) => (
                  <div className="menu-item" key={it.name}>
                    <div>
                      <div className="mi-name">{it.name}</div>
                      <div className="mi-desc">{it.desc}</div>
                    </div>
                    <span className="mi-dots"></span>
                    <span className="mi-price">{it.price}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band reveal">
            <div className="cta-bg" style={{ backgroundImage: `url('${img.restaurant}')` }} />
            <h2>Dine with us</h2>
            <p>Reserve a table for lunch, dinner, or a special family occasion.</p>
            <Link href="/contact#book" className="btn btn-gold">Reserve a Table →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
