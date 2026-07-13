import Link from "next/link";
import Gallery from "../components/Gallery";
import { img } from "../data";

export const metadata = {
  title: "Gallery — Yarl Beach Hotel, Nelliady",
  description: "Photo gallery of Yarl Beach Hotel — rooms, restaurant, wedding halls and celebrations in Nelliady, Jaffna.",
};

export default function GalleryPage() {
  return (
    <>
      <header className="page-hero">
        <div className="page-bg" style={{ backgroundImage: `url('${img.banquet}')` }} />
        <div className="page-hero-inner">
          <span className="eyebrow" style={{ justifyContent: "center", color: "var(--gold-400)" }}>Moments With Us</span>
          <h1>Gallery</h1>
          <p>A glimpse of life at Yarl Beach — the rooms, the food, and the celebrations.</p>
          <div className="crumbs"><Link href="/">Home</Link> / Gallery</div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <Gallery />
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="cta-band reveal">
            <div className="cta-bg" style={{ backgroundImage: `url('${img.mandap}')` }} />
            <h2>Come see it for yourself</h2>
            <p>Book your stay or plan your event at Yarl Beach Hotel, Nelliady.</p>
            <Link href="/contact#book" className="btn btn-gold">Book Now →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
