import { useRef, useState } from 'react';
import { ISLER, KONUMLAR } from './veri.js';

// Yedi parcali LCD rakami: a ust, b sag ust, c sag alt, d alt, e sol alt, f sol ust, g orta
const PARCA = { a: '8,2 40,2 34,10 14,10', b: '42,4 42,38 34,33 34,12', c: '42,42 42,76 34,68 34,47', d: '14,70 34,70 40,78 8,78', e: '6,42 14,47 14,68 6,76', f: '6,4 14,12 14,33 6,38', g: '9,40 14,36 34,36 39,40 34,44 14,44' };
const RAKAM = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
const Rakam = ({ n }) => (
  <svg viewBox="0 0 48 80" className="rakam" aria-hidden="true">
    {Object.entries(PARCA).map(([k, p]) => <polygon key={k} points={p} className={n !== null && RAKAM[n].includes(k) ? 'yanik' : 'sonuk'} />)}
  </svg>
);
const nokta = (aci, r) => [200 + r * Math.sin((aci * Math.PI) / 180), 150 - r * Math.cos((aci * Math.PI) / 180)];

export default function OlcuAleti() {
  const [secili, sec] = useState('site');
  const svg = useRef(null), bas = useRef(null);
  const konum = KONUMLAR.find((k) => k.id === secili), liste = ISLER.filter((i) => i.tur === secili), acik = secili !== 'kapali';
  const cevir = () => sec(KONUMLAR[(KONUMLAR.indexOf(konum) + 1) % KONUMLAR.length].id);
  // Tutamagi fareyle cevirme: imlecin merkeze gore acisi, en yakin konuma yuvarlanir
  const aci = (e) => {
    const r = svg.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 400 - 200, y = ((e.clientY - r.top) / r.height) * 262 - 150;
    return Math.max(-84, Math.min(84, (Math.atan2(x, -y) * 180) / Math.PI));
  };
  function tut(e) {
    if (e.pointerType !== 'mouse') return;
    bas.current = { x: e.clientX, y: e.clientY, uzak: 0, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function cevir_fare(e) {
    const b = bas.current; if (!b) return;
    b.uzak = Math.max(b.uzak, Math.hypot(e.clientX - b.x, e.clientY - b.y));
    if (b.uzak < 6) return;
    const a = aci(e);
    sec(KONUMLAR.reduce((p, k) => (Math.abs(k.aci - a) < Math.abs(p.aci - a) ? k : p)).id);
  }
  function birak() {
    const b = bas.current; bas.current = null;
    if (!b || b.uzak < 6) cevir(); // suruklemeden tek tik: siradaki konum
  }
  return (
    <div className="olcer">
      <div className={`lcd ${acik ? '' : 'lcd-kapali'}`} aria-live="polite">
        <Rakam n={null} /><Rakam n={acik ? liste.length : null} />
        <div className="lcd-yazi">
          {acik ? <><p className="birim"><span className="gizli">{liste.length} </span>{konum.birim}</p>
            <ul>{liste.map((i) => <li key={i.id}><a href={`#${i.tur === 'site' ? 'siteler' : i.id}`}>{i.ad}</a></li>)}</ul></> : <p className="gizli">Kapalı</p>}
        </div>
      </div>
      <fieldset className="kadran">
        <legend className="gizli">Ne tür işlere bakmak istersiniz?</legend>
        <svg ref={svg} viewBox="0 0 400 262" aria-hidden="true">
          {KONUMLAR.map((k) => { const [x1, y1] = nokta(k.aci, 96), [x2, y2] = nokta(k.aci, 107); return <line key={k.id} x1={x1} y1={y1} x2={x2} y2={y2} className={k.id === secili ? 'cizik cizik-secili' : 'cizik'} />; })}
          <g className="dugme" onPointerDown={tut} onPointerMove={cevir_fare} onPointerUp={birak} onPointerCancel={birak}>
            <circle cx="200" cy="150" r="86" className="dugme-dis" />
            <g className="ibre" style={{ transform: `rotate(${konum.aci}deg)` }}>
              <rect x="177" y="68" width="46" height="164" rx="21" className="tutamak" />
              <rect x="196" y="76" width="8" height="36" rx="4" className="isaret" />
            </g>
          </g>
        </svg>
        {KONUMLAR.map((k) => { const [x, y] = nokta(k.aci, 118); return (
          <label key={k.id} className={`konum ${k.aci < 0 ? 'sol' : k.aci > 0 ? 'sag' : 'orta'}`} style={{ left: `${x / 4}%`, top: `${(y / 262) * 100}%` }}>
            <input type="radio" name="konum" value={k.id} checked={k.id === secili} onChange={() => sec(k.id)} /><span>{k.id === 'uygulama' ? <>Web<br />uygulaması</> : k.ad}</span>
          </label>); })}
      </fieldset>
      <div className="yuvalar" aria-hidden="true"><i className="yuva siyah" /><i className="yuva kirmizi" /></div>
      <svg className="kablo" viewBox="0 0 300 300" aria-hidden="true">
        <path d="M100 0C100 90 18 70 30 150 36 190 62 196 66 222" className="tel tel-siyah" /><path d="M200 0C200 100 286 60 274 142 268 184 238 192 234 222" className="tel tel-kirmizi" />
        <g className="prob"><rect x="58" y="214" width="17" height="58" rx="7" fill="#24282F" /><path d="M66.500 272v26" /></g>
        <g className="prob"><rect x="225" y="214" width="17" height="58" rx="7" fill="#D92D20" /><path d="M233.500 272v26" /></g>
      </svg>
    </div>
  );
}
