import Link from "next/link";
import EnquiryForm from "../components/EnquiryForm";
import { hotel, img } from "../data";

export const metadata = {
  title: "Contact & Booking — Yarl Beach Hotel, Nelliady",
  description: "Contact Yarl Beach Hotel in Nelliady, Karaveddy, Jaffna to book a room, reserve a table, or plan a wedding or event.",
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(hotel.mapQuery)}&output=embed`;

  return (
    <>
      <header className="page-hero">
        <div className="page-bg" style={{ backgroundImage: `url('${img.lobby}')` }} />
        <div className="page-hero-inner">
          <span className="eyebrow" style={{ justifyContent: "center", color: "var(--gold-400)" }}>We&apos;d Love To Host You</span>
          <h1>Contact &amp; Booking</h1>
          <p>Reach out to book a room, reserve a table, or plan your celebration.</p>
          <div className="crumbs"><Link href="/">Home</Link> / Contact</div>
        </div>
      </header>

      <section className="section" id="book">
        <div className="container contact-grid">
          <div className="reveal">
            <span className="eyebrow">Get In Touch</span>
            <h2 style={{ fontSize: "2.4rem", marginBottom: "26px" }}>Here to help, any time</h2>

            <div className="info-item">
              <span className="ic">📍</span>
              <div><h4>Address</h4><p>{hotel.address}</p></div>
            </div>
            <div className="info-item">
              <span className="ic">✆</span>
              <div><h4>Phone / WhatsApp</h4><p>{hotel.phones.map((p, i) => <span key={p}>{p}{i < hotel.phones.length - 1 ? <br /> : null}</span>)}</p></div>
            </div>
            <div className="info-item">
              <span className="ic">✉</span>
              <div><h4>Email</h4><p>{hotel.emails.map((e, i) => <span key={e}>{e}{i < hotel.emails.length - 1 ? <br /> : null}</span>)}</p></div>
            </div>
            <div className="info-item">
              <span className="ic">🕑</span>
              <div><h4>Hours</h4><p>{hotel.hours}</p></div>
            </div>

            <a href={hotel.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-dark" style={{ marginTop: "8px" }}>
              Visit us on Facebook →
            </a>
          </div>

          <EnquiryForm />
        </div>
      </section>

      <section className="section bg-sand" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Find Us</span>
            <h2>In the heart of Nelliady</h2>
            <p>On Main Street, Nelliady, Karaveddy — easy to reach from Point Pedro and central Jaffna.</p>
          </div>
          <div className="map-embed reveal" style={{ minHeight: "420px" }}>
            <iframe
              title="Yarl Beach Hotel location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={mapSrc}
            />
          </div>
        </div>
      </section>
    </>
  );
}
