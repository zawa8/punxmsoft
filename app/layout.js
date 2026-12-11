import "./globals.css";
import Link from "next/link";
import FontPicker from "../components/FontPicker";
import { allFonts } from "../components/hsciifp/varfonts";

export const metadata = {
  title: "punxmsoft",
  description: "Free software for xnglo and xskii4 scripts and languages: Android apps, Windows apps and fonts.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={allFonts.map((f) => f.variable).join(" ")}>
      <body>
        <header>
          <div className="bar">
            <Link className="logo" href="/">punxmsoft</Link>
            <nav aria-label="Main">
              <Link href="/#about">about</Link>
              <Link href="/#xndroid">xndroid</Link>
              <Link href="/#windoz">windoz</Link>
              <Link href="/#xnglo">xnglo</Link>
            </nav>
            <FontPicker />
          </div>
        </header>
        <main>{children}</main>
        <footer>&copy; punxmsoft</footer>
      </body>
    </html>
  );
}
