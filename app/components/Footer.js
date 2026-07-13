import Link from "next/link";
import { hotel } from "../data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link href="/" className="brand">
              <span className="brand-mark">Y</span>
              <span className="brand-text">
                <b>Yarl Beach</b>
                <span>{hotel.locationShort}</span>
              </span>
            </Link>
            <p>
              A warm retreat in the heart of Nelliady offering comfortable rooms,
              authentic Jaffna dining, and grand halls for weddings and celebrations.
            </p>
            <div className="socials">
              <a href={hotel.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">◎</a>
              <a href={`tel:${hotel.phones[0].replace(/\s/g, "")}`} aria-label="Call">✆</a>
            </div>
          </div>

          <div>
            <h4>Explore</h4>
            <ul className="footer-links">
              <li><Link href="/rooms">Rooms &amp; Suites</Link></li>
              <li><Link href="/dining">Restaurant</Link></li>
              <li><Link href="/events">Weddings &amp; Events</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul className="footer-links">
              <li><Link href="/#about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/contact#book">Book a Room</Link></li>
              <li><Link href="/events">Enquire an Event</Link></li>
            </ul>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <ul className="footer-contact">
              <li><span className="ic">📍</span><span>{hotel.address}</span></li>
              <li><span className="ic">✆</span><span>{hotel.phones.join(" · ")}</span></li>
              <li><span className="ic">✉</span><span>{hotel.emails[0]}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {hotel.name}. All rights reserved.</span>
          <span>Nelliady · Karaveddy · Jaffna · Sri Lanka</span>
        </div>
      </div>
    </footer>
  );
}
