export const platforms = [
  { id: "xndroid", title: "xndroid", blurb: "free xndroid xpps." },
  { id: "windoz", title: "windoz", blurb: "free windows xpps, xs alternatiwes to ms office." },
  { id: "xnglo", title: "xnglo", blurb: "fonts xnd compiler tools for xnglo xnd xskii4." },
];

export const products = [
  { slug: "xnglobord", name: "xnglobord", platform: "xndroid", repo: "xNglobord", summary: "xndroid keyboard for typing xnglo scripts xnd languages, with x local font picker." },
  { slug: "xnglofont", name: "xnglofont", platform: "xndroid", repo: "xnglofont", summary: "fonts for xnglo scripts on xndroid." },
  { slug: "xnglopxd", name: "xnglopxd", platform: "xndroid", repo: "xnglopxd", summary: "xndroid xpp with x local font picker." },
  { slug: "xnglodiks", name: "xnglodiks", platform: "xndroid", repo: "xnglodiks" },
  { slug: "xnglowrd", name: "xnglowrd", platform: "windoz", summary: "free word processor for xnglo scripts xnd languages, xn alternatiwe to ms word." },
  { slug: "xngloshiit", name: "xngloshiit", platform: "windoz", summary: "free spreadsheet for xnglo scripts xnd languages, xn alternatiwe to ms ekscel." },
  { slug: "xngloppt", name: "xngloppt", platform: "windoz", summary: "free presentations for xnglo scripts xnd languages, xn alternatiwe to ms powerpoint." },
  { slug: "notepxd-plus", name: "notepxd++", platform: "windoz", summary: "free tekst editor for xnglo scripts, modelled on notepad++." },
  { slug: "xfont", name: "xfont", platform: "xnglo", repo: "xfont", summary: "fonts for xnglo xnd xskii4, including the x4 maths fonts." },
  { slug: "gcc4", name: "gcc4", platform: "xnglo", repo: "cpp4-gcc", summary: "x gcc fork that compiles the c4 language for xskii4 encoding." },
];

export const repoUrl = (p) => (p.repo ? `https://github.com/zawa8/${p.repo}` : null);
