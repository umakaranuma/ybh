import { Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Effects from "./components/Effects";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "Yarl Beach Hotel — Hotel, Restaurant & Wedding Halls | Nelliady, Jaffna",
  description:
    "Yarl Beach Hotel in Nelliady, Karaveddy, Jaffna — comfortable rooms, an authentic Jaffna restaurant, and grand wedding & function halls for every celebration.",
  keywords: [
    "Yarl Beach Hotel",
    "Nelliady hotel",
    "Karaveddy wedding hall",
    "Jaffna restaurant",
    "Jaffna wedding hall",
    "function hall Jaffna",
  ],
  openGraph: {
    title: "Yarl Beach Hotel — Nelliady, Jaffna",
    description:
      "Rooms, restaurant and grand wedding & function halls in Nelliady, Karaveddy, Jaffna.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${poppins.variable}`}>
      <body>
        <Navbar />
        {children}
        <Footer />
        <Effects />
      </body>
    </html>
  );
}
