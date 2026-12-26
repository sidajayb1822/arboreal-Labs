/* Small isometric scenes for the four industries, drawn from one box helper so they share the same light. */
type Tone = [top: string, left: string, right: string];
const EMBER: Tone = ['#FFB38A', '#E2443B', '#8E1A34'], ROSE: Tone = ['#FF9DBB', '#D4286F', '#741347'], PLUM: Tone = ['#D3A2FF', '#8B34C9', '#451467'], DARK: Tone = ['#4A2440', '#2C1229', '#1C0B1C'], PALE: Tone = ['#FFF1EA', '#F2B9A8', '#C9707A'];
const X = 0.866, Y = 0.5;
const at = (x: number, y: number, z: number) => `${(160 + (x - y) * X).toFixed(1)},${(150 + (x + y) * Y - z).toFixed(1)}`;

function Box({ x, y, z = 0, w, d, h, t }: { x: number; y: number; z?: number; w: number; d: number; h: number; t: Tone }) {
  const p = (a: number, b: number, c: number) => at(x + a, y + b, z + c);
  return (
    <g strokeLinejoin="round" strokeWidth=".6">
      <polygon points={[p(0, d, 0), p(w, d, 0), p(w, d, h), p(0, d, h)].join(' ')} fill={t[1]} stroke={t[1]} />
      <polygon points={[p(w, 0, 0), p(w, d, 0), p(w, d, h), p(w, 0, h)].join(' ')} fill={t[2]} stroke={t[2]} />
      <polygon points={[p(0, 0, h), p(w, 0, h), p(w, d, h), p(0, d, h)].join(' ')} fill={t[0]} stroke={t[0]} />
    </g>
  );
}
/** A strip of tape across the top of a crate. */
const Tape = ({ x, y, z, w, d }: { x: number; y: number; z: number; w: number; d: number }) => <polygon points={[at(x + w * 0.42, y, z), at(x + w * 0.58, y, z), at(x + w * 0.58, y + d, z), at(x + w * 0.42, y + d, z)].join(' ')} fill="#fff" opacity=".5" />;

const Factory = () => (
  <>
    <Box x={-100} y={-26} w={200} d={52} h={12} t={DARK} />
    <Box x={-96} y={-20} z={12} w={192} d={40} h={3} t={['#6B2F50', '#3A1733', '#25101F']} />
    <g className="art-ride">
      <Box x={-84} y={-14} z={15} w={28} d={28} h={26} t={EMBER} /><Tape x={-84} y={-14} z={41} w={28} d={28} />
    </g>
    <Box x={-34} y={-40} z={12} w={46} d={14} h={84} t={ROSE} />
    <Box x={-34} y={-40} z={82} w={46} d={80} h={18} t={ROSE} />
    <Box x={-18} y={-8} z={58} w={14} d={14} h={24} t={PALE} />
    <polygon points={[at(-24, -14, 15), at(2, -14, 15), at(2, 14, 15), at(-24, 14, 15)].join(' ')} fill="#FFE0A8" opacity=".85" />
    <Box x={-34} y={26} z={12} w={46} d={14} h={70} t={ROSE} />
    <g className="art-ride"><Box x={30} y={-14} z={15} w={28} d={28} h={26} t={EMBER} /><Tape x={30} y={-14} z={41} w={28} d={28} /></g>
  </>
);
const Crates = () => {
  const out = []; const c = 40, g = 4;
  for (let z = 0; z < 3; z++) for (let i = 0; i < 3 - z; i++) for (let j = 0; j < 3 - z; j++) {
    const x = -66 + i * (c + g), y = -66 + j * (c + g), t = (i + j + z) % 3 === 0 ? EMBER : (i + j + z) % 3 === 1 ? ROSE : PLUM;
    out.push(<g key={`${z}${i}${j}`}><Box x={x} y={y} z={z * 36} w={c} d={c} h={34} t={t} /><Tape x={x} y={y} z={z * 36 + 34} w={c} d={c} /></g>);
  }
  return <>{out}</>;
};
const Gem = () => {
  // crown and pavilion facets of a brilliant cut, seen slightly from above
  const f: [string, string][] = [
    ['82,96 122,62 116,100', '#FFD9C7'], ['122,62 160,54 160,92 116,100', '#FFF6F0'], ['160,54 198,62 204,100 160,92', '#FFC2B0'], ['198,62 238,96 204,100', '#FF8E88'],
    ['82,96 116,100 160,204', '#E2374D'], ['116,100 160,92 160,204', '#FF7A6B'], ['160,92 204,100 160,204', '#D4286F'], ['204,100 238,96 160,204', '#7A1650'],
  ];
  return (
    <>
      <ellipse cx="160" cy="214" rx="62" ry="13" fill="none" stroke="#FFC59E" strokeWidth="7" /><ellipse cx="160" cy="211" rx="62" ry="13" fill="none" stroke="#FFF0DF" strokeWidth="1.6" />
      <g className="art-float">{f.map(([p, c]) => <polygon key={p} points={p} fill={c} stroke="#FFF" strokeOpacity=".55" strokeWidth=".7" />)}
        <path d="M238 44l3.500 10 10 3.500-10 3.500-3.500 10-3.500-10-10-3.500 10-3.500zM90 40l2.400 7 7 2.400-7 2.400-2.400 7-2.400-7-7-2.400 7-2.400z" fill="#FFF3E6" /></g>
    </>
  );
};
const Board = () => (
  <>
    <Box x={-86} y={-70} w={172} d={140} h={8} t={DARK} />
    {[[-76, [EMBER, ROSE, PLUM]], [-22, [ROSE, EMBER]], [32, [PALE]]].map(([x, cards], i) => (
      <g key={i}><Box x={x as number} y={-60} z={8} w={46} d={120} h={3} t={['#5B2A4B', '#3A1733', '#25101F']} />
        {(cards as Tone[]).map((t, j) => <g key={j} className={i === 2 ? 'art-float' : undefined}><Box x={(x as number) + 5} y={-54 + j * 37} z={i === 2 ? 34 : 14} w={36} d={30} h={8} t={t} /></g>)}</g>
    ))}
  </>
);
const ART = { factory: Factory, crates: Crates, gem: Gem, board: Board };

export function IndustryArt({ kind }: { kind: keyof typeof ART }) {
  const Scene = ART[kind];
  return <svg viewBox="14 -8 292 252" className="industry-art" aria-hidden="true"><Scene /></svg>;
}
