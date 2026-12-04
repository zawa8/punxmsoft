export const platforms = [
  { id: "xndroid", title: "xndroid", blurb: "Free Android apps." },
  { id: "windoz", title: "windoz", blurb: "Free Windows apps, as alternatives to MS Office." },
  { id: "xnglo", title: "xnglo", blurb: "Fonts and compiler tools for xnglo and xskii4." },
];

export const products = [
  { slug: "xnglobord", name: "xnglobord", platform: "xndroid", repo: "xNglobord", summary: "Android keyboard for typing xnglo scripts and languages, with a local font picker." },
  { slug: "xnglofont", name: "xnglofont", platform: "xndroid", repo: "xnglofont", summary: "Fonts for xnglo scripts on Android." },
  { slug: "xnglopxd", name: "xnglopxd", platform: "xndroid", repo: "xnglopxd", summary: "Android app with a local font picker." },
  { slug: "xnglodiks", name: "xnglodiks", platform: "xndroid", repo: "xnglodiks" },
  { slug: "xnglowrd", name: "xnglowrd", platform: "windoz", summary: "Free word processor for xnglo scripts and languages, an alternative to MS Word." },
  { slug: "xngloshiit", name: "xngloshiit", platform: "windoz", summary: "Free spreadsheet for xnglo scripts and languages, an alternative to MS Excel." },
  { slug: "xngloppt", name: "xngloppt", platform: "windoz", summary: "Free presentations for xnglo scripts and languages, an alternative to MS PowerPoint." },
  { slug: "notepxd-plus", name: "notepxd++", platform: "windoz", summary: "Free text editor for xnglo scripts, modelled on Notepad++." },
  { slug: "xfont", name: "xfont", platform: "xnglo", repo: "xfont", summary: "Fonts for xnglo and xskii4, including the x4 maths fonts." },
  { slug: "gcc4", name: "gcc4", platform: "xnglo", repo: "cpp4-gcc", summary: "A GCC fork that compiles the c4 language for xskii4 encoding." },
];

export const repoUrl = (p) => (p.repo ? `https://github.com/zawa8/${p.repo}` : null);
