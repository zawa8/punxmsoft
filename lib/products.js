export const platforms = [
  { id: "xndroid", title: "xndroid", blurb: "Android apps." },
  { id: "windoz", title: "windoz", blurb: "Windows apps." },
  { id: "xnglo", title: "xnglo", blurb: "Fonts and compiler tools." },
];

export const products = [
  { slug: "xnglobord", name: "xnglobord", platform: "xndroid", repo: "xNglobord", summary: "Android keyboard with a local font picker." },
  { slug: "xnglofont", name: "xnglofont", platform: "xndroid", repo: "xnglofont" },
  { slug: "xnglopxd", name: "xnglopxd", platform: "xndroid", repo: "xnglopxd", summary: "Android app with a local font picker." },
  { slug: "xnglodiks", name: "xnglodiks", platform: "xndroid", repo: "xnglodiks" },
  { slug: "xnglowrd", name: "xnglowrd", platform: "windoz" },
  { slug: "xngloshiit", name: "xngloshiit", platform: "windoz" },
  { slug: "xngloppt", name: "xngloppt", platform: "windoz" },
  { slug: "notepxd-plus", name: "notepxd++", platform: "windoz" },
  { slug: "xfont", name: "xfont", platform: "xnglo", repo: "xfont", summary: "Font sources and build scripts, including the x4 maths fonts." },
  { slug: "gcc4", name: "gcc4", platform: "xnglo", repo: "cpp4-gcc", summary: "A GCC fork that compiles the c4 language." },
];

export const repoUrl = (p) => (p.repo ? `https://github.com/zawa8/${p.repo}` : null);
