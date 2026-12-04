"use client";
import { useEffect, useRef, useState } from "react";

const KEY = "punxmsoft-font";
const BASE = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';

function setFamily(family) {
  const v = family ? `"${family}",${BASE}` : BASE;
  document.documentElement.style.setProperty("--font", v);
}

export default function FontPicker() {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [fonts, setFonts] = useState(null);
  const [canQuery, setCanQuery] = useState(false);
  const [selected, setSelected] = useState("");
  const input = useRef(null);
  const box = useRef(null);

  async function useBuffer(buf, name, persist) {
    try {
      const face = await new FontFace("punxmsoft-local", buf).load();
      document.fonts.add(face);
      setFamily("punxmsoft-local");
      setNote(`Using ${name}.`);
      if (persist) {
        try {
          const b = new Uint8Array(buf);
          let s = "";
          for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768));
          if (s.length < 3e6) localStorage.setItem(KEY, JSON.stringify({ name, data: btoa(s) }));
        } catch {}
      }
    } catch {
      setNote("That file is not a usable font.");
    }
  }

  useEffect(() => {
    setCanQuery("queryLocalFonts" in window);
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved) {
        const bin = atob(saved.data);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        useBuffer(arr.buffer, saved.name, false);
      }
    } catch {}
    const close = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  function reset() {
    setFamily(null);
    try { localStorage.removeItem(KEY); } catch {}
    setSelected("");
    setNote("Default font restored.");
  }

  async function loadInstalled() {
    try {
      const list = await window.queryLocalFonts();
      setFonts([...new Set(list.map((f) => f.family))].sort());
      setNote("");
    } catch {
      setNote("Permission to read installed fonts was denied.");
    }
  }

  return (
    <div className="fp" ref={box}>
      <button type="button" aria-expanded={open} aria-controls="fp-panel" onClick={() => setOpen(!open)}>Font</button>
      <div className={"fp-panel" + (open ? " open" : "")} id="fp-panel">
        {canQuery && (
          <div>
            <label htmlFor="fp-installed">Installed on this device</label>
            <select
              id="fp-installed"
              value={selected}
              onChange={(e) => {
                setSelected(e.target.value);
                if (e.target.value) { setFamily(e.target.value); setNote(`Using ${e.target.value}.`); } else reset();
              }}
            >
              <option value="">Default</option>
              {(fonts || []).map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
            <button type="button" style={{ width: "100%", marginBottom: 12 }} onClick={loadInstalled}>Load installed fonts</button>
          </div>
        )}
        <div className="row">
          <button type="button" onClick={() => input.current.click()}>Choose font file</button>
          <button type="button" onClick={reset}>Reset</button>
        </div>
        <input
          ref={input}
          type="file"
          accept=".ttf,.otf,.woff,.woff2"
          hidden
          onChange={async (e) => {
            const f = e.target.files[0];
            if (!f) return;
            await useBuffer(await f.arrayBuffer(), f.name, true);
            e.target.value = "";
          }}
        />
        <p className="fp-note" role="status">{note}</p>
      </div>
    </div>
  );
}
