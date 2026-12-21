// Made-up data for the examples.
export const MINERALS = [
  { name: 'Quartz', colour: '#E8E4D8', contrast: '#000000', pixels: 18204 },
  { name: 'K-feldspar', colour: '#C97B4A', contrast: '#000000', pixels: 9310 },
  { name: 'Hornblende', colour: '#5B7F4F', contrast: '#FFFFFF', pixels: 2071 },
  { name: 'Kyanite', colour: '#3D4E8C', contrast: '#FFFFFF', pixels: 1466 },
];

export const Stats = ({ off = [] }: { off?: string[] }) => {
  const shown = MINERALS.filter(m => !off.includes(m.name));
  const total = shown.reduce((t, m) => t + m.pixels, 0);
  return (
    <div className="stats">
      <table className="stats-table"><tbody>
        {shown.map(m => (
          <tr key={m.name}><td className="stats-label">{m.name}</td><td className="stats-percent">{(100 * m.pixels / total).toFixed(1)}%</td></tr>
        ))}
      </tbody></table>
    </div>
  );
};

/** A picture of a few flat blocks: the same shapes, in each image's own colours. */
export type Picture = { name: string; colours: [string, string, string, string] };
export const PICTURES: Picture[] = [
  { name: 'XPOL', colours: ['#2c4f70', '#8a5a2b', '#d8c9a0', '#3b2a55'] },
  { name: 'PPOL', colours: ['#b9a98c', '#e8e4d8', '#8c6f4e', '#d0c4ac'] },
  { name: 'REF', colours: ['#1a1a1a', '#666666', '#cccccc', '#333333'] },
];

export const Blocks = ({ colours, style }: { colours: Picture['colours']; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 12 8" preserveAspectRatio="none" shapeRendering="crispEdges" style={{ display: 'block', width: '100%', ...style }} aria-hidden="true">
    <rect width="12" height="8" fill={colours[0]} /><rect width="5" height="4" fill={colours[1]} />
    <rect x="5" y="2" width="4" height="6" fill={colours[2]} /><rect x="9" width="3" height="3" fill={colours[3]} />
  </svg>
);
