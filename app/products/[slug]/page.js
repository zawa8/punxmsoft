import Link from "next/link";
import { notFound } from "next/navigation";
import { products, repoUrl } from "../../../lib/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  return { title: p ? `${p.name} | punxmsoft` : "punxmsoft" };
}

export default async function Product({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const url = repoUrl(p);
  return (
    <div className="page">
      <Link className="crumb" href={`/#${p.platform}`}>Back to {p.platform}</Link>
      <h1>{p.name}</h1>
      <p>{p.summary || `${p.name} is a free ${p.platform} product by punxmsoft. More details are coming soon.`}</p>
      {url && <a className="btn" href={url}>View on GitHub</a>}
    </div>
  );
}
