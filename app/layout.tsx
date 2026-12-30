 

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { usePathname } from "next/dist/client/components/navigation";
 
import Header from "./header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nyasale",
  description: "Nyasale Minerals Association",
};

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Vision", href: "/vision" },
  { name: "Focus Areas", href: "/focus-areas" },
  { name: "Our Approach", href: "/approach" },
  { name: "Contact Us", href: "/contact" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
 

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="topline">
          <div className="container">
            <span>
              Organising responsible artisanal and small-scale mining in Zambia
            </span>
            <span>
              Chief Sandwe Chiefdom · Zambia &nbsp; | &nbsp;
              <a href="mailto:nyasale@gmail.com">Contact the Association</a>
            </span>
          </div>
        </div>

        <Header />
        <main>{children}</main>
        <footer>
          <div className="container">
            <div className="footgrid">
              <div className="footabout">
                <div className="footbrand">
                  <img decoding="async" src="/logo.png" alt="" />
                  <b>
                    NYASALE MINERALS
                    <br />& MINING ASSOCIATION LTD
                  </b>
                </div>
                <p>
                  Coordinating responsible, organised and technology-driven
                  artisanal and small-scale mining development in Chief Sandwe
                  Chiefdom, Zambia.
                </p>
              </div>
              <div className="footcol">
                <h4>Explore</h4>
                <a href="/about">About the Association</a>
                <a href="/vision">Our vision</a>
                <a href="/focus-area">Our focus areas</a>
                <a href="/approach">Our approach</a>
              </div>
              <div className="footcol">
                <h4>Contact</h4>
                <p>
                  Minerals Trade Centre, Block 1, Mineral House, Lusangazi,
                  Lusangazi District.
                </p>
                <a href="mailto:nyamasaleminerals@gmail.com">
                  nyamasaleminerals@gmail.com
                </a>
                <p>Contact details to be confirmed before publication.</p>
              </div>
            </div>
            <div className="copyright">
              <span>
                © 2026 Nyasale Minerals and Mining Association Ltd. All rights
                reserved.
              </span>
              <span>Unity · Responsibility · Development</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
