export const platforms = [
  { id: "xndroid", title: "xndroid", blurb: "free android apps." },
  { id: "windoz", title: "windoz", blurb: "free windows apps, as alternatiwes to ms office." },
  { id: "xnglo", title: "xnglo", blurb: "fonts and compiler tools for xnglo and xskii4." },
];

export const products = [
  { slug: "xnglobord", name: "xnglobord", platform: "xndroid", repo: "xNglobord", summary: "android keyboard for typing xnglo scripts and languages, with a local font picker." },
  { slug: "xnglofont", name: "xnglofont", platform: "xndroid", repo: "xnglofont", summary: "fonts for xnglo scripts on android." },
  { slug: "xnglopxd", name: "xnglopxd", platform: "xndroid", repo: "xnglopxd", summary: "android app with a local font picker." },
  { slug: "xnglodiks", name: "xnglodiks", platform: "xndroid", repo: "xnglodiks" },
  { slug: "xnglowrd", name: "xnglowrd", platform: "windoz", summary: "free word processor for xnglo scripts and languages, an alternatiwe to ms word." },
  { slug: "xngloshiit", name: "xngloshiit", platform: "windoz", summary: "free spreadsheet for xnglo scripts and languages, an alternatiwe to ms excel." },
  { slug: "xngloppt", name: "xngloppt", platform: "windoz", summary: "free presentations for xnglo scripts and languages, an alternatiwe to ms powerpoint." },
  { slug: "notepxd-plus", name: "notepxd++", platform: "windoz", summary: "free text editor for xnglo scripts, modelled on notepad++." },
  { slug: "xfont", name: "xfont", platform: "xnglo", repo: "xfont", summary: "fonts for xnglo and xskii4, including the x4 maths fonts." },
  { slug: "gcc4", name: "gcc4", platform: "xnglo", repo: "cpp4-gcc", summary: "a gcc fork that compiles the c4 language for xskii4 encoding." },
];

export const repoUrl = (p) => (p.repo ? `https://github.com/zawa8/${p.repo}` : null);
