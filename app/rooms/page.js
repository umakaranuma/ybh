import Link from "next/link";
import { rooms, img } from "../data";

export const metadata = {
  title: "Rooms & Suites — Yarl Beach Hotel, Nelliady",
  description: "Comfortable air-conditioned rooms and suites at Yarl Beach Hotel, Nelliady, Karaveddy, Jaffna.",
};

const amenityRows = [
  { icon: "❄", title: "Air Conditioning", desc: "Stay cool through warm Jaffna days and nights." },
  { icon: "📶", title: "Free Wi-Fi", desc: "High-speed internet throughout the property." },
  { icon: "🍳", title: "Breakfast Included", desc: "Start your day with a hearty local breakfast." },
  { icon: "🚗", title: "Free Parking", desc: "Secure on-site parking for all guests." },
  { icon: "🛎", title: "24h Front Desk", desc: "Round-the-clock service and room assistance." },
  { icon: "🚿", title: "Hot Water", desc: "Modern bathrooms with hot water in every room." },
];

export default function RoomsPage() {
  return (
    <>
      <header className="page-hero">
        <div className="page-bg" style={{ backgroundImage: `url('${rooms[3].img}')` }} />
        <div className="page-hero-inner">
          <span className="eyebrow" style={{ justifyContent: "center", color: "var(--gold-400)" }}>Stay With Us</span>
          <h1>Rooms &amp; Suites</h1>
          <p>Restful, well-kept spaces for couples, families and travellers.</p>
          <div className="crumbs"><Link href="/">Home</Link> / Rooms</div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Our Accommodation</span>
            <h2>Find your perfect room</h2>
            <p>Every room is comfortable, clean and air-conditioned. Rates include breakfast and free Wi-Fi.</p>
          </div>

          <div className="grid grid-3">
            {rooms.map((r, i) => (
              <article className={`card reveal${i % 3 ? " d" + (i % 3) : ""}`} key={r.name}>
                <div className="card-img">
                  {r.tag && <span className="card-tag">{r.tag}</span>}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.img} alt={r.name} loading="lazy" />
                </div>
                <div className="card-body">
                  <h3>{r.name}</h3>
                  <p>{r.desc}</p>
                  <div className="amenities">
                    {r.amenities.map((a) => <span key={a}>{a}</span>)}
                  </div>
                  <div className="card-price">
                    <span className="price">Rs {r.price}<small>/night</small></span>
                    <Link href="/contact#book" className="card-link">Book →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">In Every Room</span>
            <h2>Comforts you can count on</h2>
          </div>
          <div className="grid grid-3">
            {amenityRows.map((a, i) => (
              <div className={`amrow reveal${i % 3 ? " d" + (i % 3) : ""}`} key={a.title}>
                <span className="ic">{a.icon}</span>
                <div><h3>{a.title}</h3><p>{a.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band reveal">
            <div className="cta-bg" style={{ backgroundImage: `url('${img.heroExterior}')` }} />
            <h2>Ready for a comfortable stay?</h2>
            <p>Reserve your room today — we look forward to welcoming you.</p>
            <Link href="/contact#book" className="btn btn-gold">Book Your Stay →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
