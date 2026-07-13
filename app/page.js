import Link from "next/link";
import BookingBar from "./components/BookingBar";
import { hotel, img, rooms, testimonials } from "./data";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <header className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url('${img.heroExterior}')` }} />
        <div className="container hero-inner">
          <span className="eyebrow">Nelliady · Karaveddy · Jaffna</span>
          <h1>
            Where Jaffna comes to <em>celebrate &amp; stay</em>
          </h1>
          <p>
            A warm welcome in the heart of Nelliady — comfortable rooms, an authentic
            Jaffna restaurant, and grand halls for the weddings and celebrations you&apos;ll
            never forget.
          </p>
          <div className="hero-actions">
            <Link href="/contact#book" className="btn btn-gold">Reserve Your Stay →</Link>
            <Link href="/events" className="btn btn-outline">Plan an Event</Link>
          </div>
        </div>
        <div className="scroll-cue">Scroll<span></span></div>
      </header>

      {/* BOOKING BAR */}
      <section className="container" style={{ marginTop: "-70px", position: "relative", zIndex: 20 }}>
        <BookingBar />
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="container split">
          <div className="split-media reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.exterior} alt="Yarl Beach Hotel" />
            <div className="badge"><b>4.8</b><span>Guest Rating</span></div>
          </div>
          <div className="split-body reveal d1">
            <span className="eyebrow">Welcome to Yarl Beach</span>
            <h2>A landmark of hospitality in Nelliady</h2>
            <p>
              Yarl Beach Hotel brings together everything you need under one roof — a
              restful stay, flavours passed down through generations, and elegant halls
              where families gather to celebrate life&apos;s biggest moments.
            </p>
            <ul className="feature-list">
              <li><span className="ic">✦</span><span><b>Central location</b> — on Main Street, Nelliady, Karaveddy.</span></li>
              <li><span className="ic">✦</span><span><b>Authentic Jaffna cuisine</b> — crab curry, biriyani &amp; regional favourites.</span></li>
              <li><span className="ic">✦</span><span><b>Grand celebration halls</b> — weddings, birthdays &amp; corporate events.</span></li>
            </ul>
            <Link href="/rooms" className="btn btn-dark">Explore the Hotel</Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-sand">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">What We Offer</span>
            <h2>Stay, dine &amp; celebrate</h2>
            <p>From restful nights to grand receptions, Yarl Beach brings hospitality, cuisine and celebration together in one place.</p>
          </div>
          <div className="grid grid-3">
            <Link href="/rooms" className="svc reveal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={rooms[0].img} alt="Hotel rooms" />
              <div className="svc-body">
                <h3>Comfortable Rooms</h3>
                <p>Clean, air-conditioned rooms and suites for couples, families and travellers.</p>
                <span className="svc-cap">DISCOVER ROOMS →</span>
              </div>
            </Link>
            <Link href="/dining" className="svc reveal d1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.restaurant} alt="Restaurant" />
              <div className="svc-body">
                <h3>Restaurant</h3>
                <p>Authentic Jaffna &amp; South Indian dishes served in a warm, family setting.</p>
                <span className="svc-cap">VIEW THE MENU →</span>
              </div>
            </Link>
            <Link href="/events" className="svc reveal d2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.mandap} alt="Wedding hall" />
              <div className="svc-body">
                <h3>Weddings &amp; Functions</h3>
                <p>Grand air-conditioned halls and a courtyard for weddings and parties.</p>
                <span className="svc-cap">PLAN AN EVENT →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ROOMS PREVIEW */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Stay With Us</span>
            <h2>Rooms &amp; Suites</h2>
            <p>Thoughtfully kept spaces where comfort comes first. Rates include breakfast and free Wi-Fi.</p>
          </div>
          <div className="grid grid-3">
            {rooms.slice(0, 3).map((r, i) => (
              <article className={`card reveal${i ? " d" + i : ""}`} key={r.name}>
                <div className="card-img">
                  {r.tag && <span className="card-tag">{r.tag}</span>}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.img} alt={r.name} loading="lazy" />
                </div>
                <div className="card-body">
                  <h3>{r.name}</h3>
                  <p>{r.desc}</p>
                  <div className="amenities">
                    {r.amenities.slice(0, 4).map((a) => <span key={a}>{a}</span>)}
                  </div>
                  <div className="card-price">
                    <span className="price">Rs {r.price}<small>/night</small></span>
                    <Link href="/rooms" className="card-link">Details →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="center mt-44 reveal">
            <Link href="/rooms" className="btn btn-dark">View All Rooms</Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section bg-plum">
        <div className="container">
          <div className="stats">
            <div className="stat reveal"><b data-count="40">0</b><span>Rooms &amp; Suites</span></div>
            <div className="stat reveal d1"><b data-count="3">0</b><span>Function Halls</span></div>
            <div className="stat reveal d2"><b data-count="600" data-suffix="+">0</b><span>Guest Capacity</span></div>
            <div className="stat reveal d3"><b data-count="800" data-suffix="+">0</b><span>Events Hosted</span></div>
          </div>
        </div>
      </section>

      {/* DINING TEASER */}
      <section className="section">
        <div className="container split">
          <div className="split-body reveal">
            <span className="eyebrow">Taste of the North</span>
            <h2>Authentic Jaffna flavours</h2>
            <p>
              Our restaurant celebrates the bold, aromatic cuisine of Northern Sri Lanka —
              signature Jaffna crab curry, fragrant biriyani, dosai and classic rice &amp;
              curry, all prepared with spices from local markets.
            </p>
            <ul className="feature-list">
              <li><span className="ic">✦</span><span>Fresh seafood &amp; non-veg specials</span></li>
              <li><span className="ic">✦</span><span>Full vegetarian &amp; breakfast menu</span></li>
              <li><span className="ic">✦</span><span>Dine in or courtyard seating</span></li>
            </ul>
            <Link href="/dining" className="btn btn-dark">Explore Dining</Link>
          </div>
          <div className="split-media reveal d1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.food} alt="Jaffna cuisine" />
            <div className="badge"><b>25+</b><span>Signature Dishes</span></div>
          </div>
        </div>
      </section>

      {/* EVENTS CTA */}
      <section className="section bg-sand">
        <div className="container">
          <div className="cta-band reveal">
            <div className="cta-bg" style={{ backgroundImage: `url('${img.banquet}')` }} />
            <span className="eyebrow" style={{ justifyContent: "center", color: "var(--gold-400)" }}>Celebrate With Us</span>
            <h2>Weddings, birthdays &amp; grand functions</h2>
            <p>
              From intimate gatherings to 600-guest receptions, our air-conditioned halls and
              courtyard set the perfect stage. Dedicated event planning, custom décor and
              curated menus included.
            </p>
            <Link href="/events" className="btn btn-gold">View Event Packages →</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Guest Stories</span>
            <h2>Loved by our guests</h2>
          </div>
          <div className="grid grid-3">
            {testimonials.map((t, i) => (
              <div className={`testi reveal${i ? " d" + i : ""}`} key={t.name}>
                <div className="stars">{"★".repeat(t.stars)}</div>
                <p>&ldquo;{t.text}&rdquo;</p>
                <div className="who">
                  <span className="av">{t.initials}</span>
                  <div><b>{t.name}</b><span>{t.place}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
