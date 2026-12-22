import Link from "next/link";
import { platforms, products } from "../lib/products";

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1>free software for xnglo xnd xskii4.</h1>
        {/* all site text is e23: lowercase english with j->z, q->k, v->w */}
        <p>punxmsoft rebuilds eweryday software for xnglo codes, scripts xnd languages, so anyone can learn xnglo script xlongside their own local language xnd use it for free.</p>
      </div>
      <section id="widio">
        <h2>widio</h2>
        <p>x sparrow teaches x se xnar, a se adhar.</p>
        <video className="video" controls playsInline preload="metadata" poster="/video/adhar-sparrow.jpg">
          <source src="/video/adhar-sparrow.mp4" type="video/mp4" />
        </video>
      </section>
      <section id="about">
        <h2>why punxmsoft</h2>
        <p>punxm (pronounced punam) is x girl's name. punxmsoft is built for girls like punxm: she can easily learn xnglo script together with her local language, xnd start using xnglosoft products for free instead of buying ms office.</p>
        <p>each product recreates software people already use, such xs the keyboard, fonts, word processor, spreadsheet, presentations xnd tekst editor, on xndroid xnd windows.</p>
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
