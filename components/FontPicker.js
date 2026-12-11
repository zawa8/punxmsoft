"use client";
import { useEffect, useState } from "react";

const KEY = "punxmsoft-font";
const BASE = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';

// please do not change order
const FONTS = [
  { id: "hindixv38font", name: "xNglovinqi (hindixv38)" },
  { id: "bengalixb38font", name: "xNglobNgali (bengalixb38)" },
  { id: "eNgliSxe38font", name: "xNgloiNgliS (eNgliSxe38)" },
  { id: "guzrajixg38font", name: "xNgloguzraji (guzrajixg38)" },
  { id: "jeluguxj38font", name: "xNglojelugu (jeluguxj38)" },
  { id: "knRaxk38font", name: "xNgloknRa (knRaxk38)" },
  { id: "mlyalxmxm38font", name: "xNglomlyalxm (mlyalxmxm38)" },
  { id: "oriyaxo38font", name: "xNglooriya (oriyaxo38)" },
  { id: "pnzabixp38font", name: "xNglopnzabi (pnzabixp38)" },
  { id: "sinhlaxs38font", name: "xNglosinvla (sinhlaxs38)" },
  { id: "tmilxt38font", name: "xNglotmil (tmilxt38)" },
];

function apply(id) {
  const v = id ? `var(--${id}),${BASE}` : BASE;
  document.documentElement.style.setProperty("--font", v);
}

export default function FontPicker() {
  const [selected, setSelected] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved && FONTS.some((f) => f.id === saved)) {
        setSelected(saved);
        apply(saved);
      }
    } catch {}
  }, []);

  function change(id) {
    setSelected(id);
    apply(id);
    try {
      if (id) localStorage.setItem(KEY, id);
      else localStorage.removeItem(KEY);
    } catch {}
  }

  return (
    <div className="fp">
      <label htmlFor="font-select" className="sr-only">font</label>
      <select id="font-select" value={selected} onChange={(e) => change(e.target.value)}>
        <option value="">system font</option>
        {FONTS.map((f) => (
          <option key={f.id} value={f.id}>{f.name}</option>
        ))}
      </select>
    </div>
  );
}
