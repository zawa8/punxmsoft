import Link from "next/link";
import { platforms, products } from "../lib/products";

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1>Free software for xnglo and xskii4.</h1>
        {/* xnglo_inglish text (made with the xnglo translator): x shows as A in each xnglo font */}
        <p>punxmsoft rebuilds xweryday software for xnglo codes, scripts and languages, so anyone can learn xnglo script alongside their own local language and use it for free.</p>
      </div>
      <section id="about">
        <h2>Why punxmsoft</h2>
        <p>Punxm (pronounced Punam) is a girl's name. punxmsoft is built for girls like Punxm: she can easily learn xnglo script together with her local language, and start using xnglosoft products for free instead of buying MS Office.</p>
        <p>Each product recreates software people already use, such as the keyboard, fonts, word processor, spreadsheet, presentations and text editor, on Android and Windows.</p>
      </section>
      {platforms.map((pl) => (
        <section id={pl.id} key={pl.id}>
          <h2>{pl.title}</h2>
          <p>{pl.blurb}</p>
          <ul>
            {products.filter((p) => p.platform === pl.id).map((p) => (
              <li key={p.slug}>
                <Link className="item" href={`/products/${p.slug}`}>
                  <span className="name">{p.name}</span>
                  <span className="src">{p.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
