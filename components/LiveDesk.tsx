'use client';
import { useEffect, useRef, useState } from 'react';

/** The product, working: one sample order moves through four steps and every panel follows it. */
const STEPS = [
  ['Order comes in', 'Sales adds the order once. Nobody retypes it.'],
  ['Stock is promised', '40 units are held for this order, so they cannot be sold twice.'],
  ['Shortage is caught', 'Free stock is below the reorder level, so a purchase is raised.'],
  ['Order is dispatched', 'Stock comes down, the order closes and the record stays.'],
] as const;

const OTHER_STOCK = [
  ['MCB 32 A', 412, 60, 150],
  ['Cable gland M20', 1840, 300, 500],
  ['Junction box IP65', 96, 12, 40],
  ['DIN rail 1 m', 265, 45, 100],
] as const;

const OTHER_ORDERS = [
  ['SO-1047', 'Kaveri Panels', '₹62,300', 'Packing'],
  ['SO-1046', 'Northline Switchgear', '₹1,14,750', 'Dispatched'],
  ['SO-1045', 'Harbour Traders', '₹28,900', 'Dispatched'],
] as const;

const LOG = [
  ['11:42', 'Order SO-1048 added by Sales'],
  ['11:42', '40 × Copper busbar promised to SO-1048'],
  ['11:43', 'Purchase PO-318 raised for 200 units'],
  ['16:10', 'SO-1048 dispatched, 40 units out'],
] as const;

const n = (v: number) => v.toLocaleString('en-IN');

export function LiveDesk() {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(false);

  // Plays through once when it is on screen. Choosing a step stops it.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setStep(3); return; }
    const io = new IntersectionObserver(([e]) => setAuto(e.isIntersecting), { threshold: 0.35 });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);
  const [touched, setTouched] = useState(false);
  const playing = auto && !touched && step < 3;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 2200 : 2800);
    return () => clearTimeout(t);
  }, [playing, step]);

  const onHand = step === 3 ? 90 : 130;
  const promised = step === 1 || step === 2 ? 40 : 0;
  const status = ['New', 'Promised', 'Promised', 'Dispatched'][step];
  const row = (name: string, hand: number, prom: number, level: number, live = false) => {
    const f = hand - prom, low = f < level;
    const max = Math.max(hand, level) * 1.15;
    return (
      <tr key={name} className={live ? 'is-live' : undefined}>
        <th scope="row">{name}</th>
        <td key={`h${hand}`}>{n(hand)}</td>
        <td key={`p${prom}`} className="ld-prom">{prom ? n(prom) : '–'}</td>
        <td key={`f${f}`}><b>{n(f)}</b></td>
        <td className="ld-level">
          <span className={`ld-bar ${low ? 'is-low' : ''}`} aria-hidden="true"><i style={{ width: `${(f / max) * 100}%` }} /><u style={{ left: `${(level / max) * 100}%` }} /></span>
          <small>{low ? (live && step >= 2 ? '200 on order' : 'Below reorder level') : 'Healthy'}</small>
        </td>
      </tr>
    );
  };

  return (
    <div className="livedesk" ref={root} role="group" aria-label="Sample inventory system. Choose a step to follow one order.">
      <ol className="ld-steps">
        {STEPS.map(([title, text], i) => (
          <li key={title}>
            <button type="button" aria-pressed={i === step} className={i < step ? 'is-done' : undefined} onClick={() => { setTouched(true); setStep(i); }}>
              <b>{title}</b><span>{text}</span>
              <i aria-hidden="true" className={playing && i === step ? 'is-running' : undefined} />
            </button>
          </li>
        ))}
      </ol>
      <div className="ld-body">
        <section className="ld-orders" aria-label="Orders">
          <h2>Orders</h2>
          <div className="ld-order is-live">
            <p><b>SO-1048</b><span key={status} className="ld-status" data-s={status}>{status}</span></p>
            <p>Sahyadri Controls</p>
            <p><span>40 × Copper busbar 25 mm</span><b>₹18,400</b></p>
          </div>
          {OTHER_ORDERS.map(([id, who, value, s]) => (
            <div className="ld-order" key={id}><p><b>{id}</b><span className="ld-status" data-s={s}>{s}</span></p><p><span>{who}</span><b>{value}</b></p></div>
          ))}
        </section>
        <section className="ld-stock" aria-label="Stock">
          <h2>Stock</h2>
          <table>
            <thead><tr><th scope="col">Item</th><th scope="col">In hand</th><th scope="col">Promised</th><th scope="col">Free</th><th scope="col">Level</th></tr></thead>
            <tbody>{row('Copper busbar 25 mm', onHand, promised, 100, true)}{OTHER_STOCK.map(([a, b, c, d]) => row(a, b, c, d))}</tbody>
          </table>
          <div className="ld-log">
            <h2>Record</h2>
            <ul>{LOG.map(([time, text], i) => <li key={text} className={i <= step ? 'is-in' : undefined} aria-hidden={i > step}><time>{time}</time>{text}</li>)}</ul>
          </div>
        </section>
      </div>
      <p className="ld-note">Sample data. Choose a step to follow the order.</p>
    </div>
  );
}
