import Link from "next/link";
import { platforms, products } from "../lib/products";

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1>Software products, built by punxmsoft.</h1>
        <p>Keyboards, fonts, editors and tools for Android and Windows, plus the xnglo toolchain.</p>
      </div>
      {platforms.map((pl) => (
        <section id={pl.id} key={pl.id}>
          <h2>{pl.title}</h2>
          <p>{pl.blurb}</p>
          <ul>
            {products.filter((p) => p.platform === pl.id).map((p) => (
              <li key={p.slug}>
                <Link className="item" href={`/products/${p.slug}`}>
                  <span className="name">{p.name}</span>
                  <span className="src">{p.summary ? "Details" : ""}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
