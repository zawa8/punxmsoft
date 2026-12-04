import "./globals.css";
import Link from "next/link";
import FontPicker from "../components/FontPicker";

export const metadata = {
  title: "punxmsoft",
  description: "Software products by punxmsoft: Android apps, Windows apps and the xnglo toolchain.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <div className="bar">
            <Link className="logo" href="/">punxmsoft</Link>
            <nav aria-label="Main">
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
