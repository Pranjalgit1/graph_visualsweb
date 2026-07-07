interface LegendDot {
  color: string;
  name: string;
  desc: string;
  ring?: boolean;
}

const NODE_ITEMS: LegendDot[] = [
  { color: '#555e6b', name: 'Not Visited', desc: 'Node not visited yet' },
  { color: '#f39c12', name: 'In Queue / Stack', desc: 'Node in queue/stack to explore' },
  { color: '#e74c3c', name: 'Visiting', desc: 'Currently exploring this node' },
  { color: '#2ecc71', name: 'Visited', desc: 'Node has been visited' },
  { color: '#9b59b6', name: 'Backtracked', desc: 'Returned from this node' },
  { color: '#3498db', name: 'Source Node', desc: 'Starting point', ring: true },
  { color: '#e74c3c', name: 'Destination Node', desc: 'Target point', ring: true },
];

const EDGE_ITEMS: LegendDot[] = [
  { color: '#95a5a6', name: 'Unexplored', desc: 'Edge not explored yet' },
  { color: '#e67e22', name: 'Exploring', desc: 'Edge is being explored' },
  { color: '#2ecc71', name: 'Discovered', desc: 'Edge discovered' },
  { color: '#e74c3c', name: 'Part of Path', desc: 'Edge in final path' },
  { color: '#00bcd4', name: 'Relaxed / Updated', desc: 'Edge was relaxed (e.g., Dijkstra)' },
];

function LegendRow({ item, line }: { item: LegendDot; line?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      {line ? (
        <svg width={16} height={8}>
          <line x1={0} y1={4} x2={16} y2={4} stroke={item.color} strokeWidth={3} />
        </svg>
      ) : item.ring ? (
        <svg width={12} height={12}>
          <circle cx={6} cy={6} r={5} fill="none" stroke={item.color} strokeWidth={2} />
        </svg>
      ) : (
        <svg width={12} height={12}>
          <circle cx={6} cy={6} r={6} fill={item.color} />
        </svg>
      )}
      <div>
        <p className="text-[11px] font-bold text-white leading-tight">{item.name}</p>
        <p className="text-[9px] text-[#555e6b] leading-tight">{item.desc}</p>
      </div>
    </div>
  );
}

export function LegendPanel() {
  return (
    <div className="w-full p-2 lg:w-[220px]">
      <div className="rounded-xl border border-[#2a3a4e] bg-[#141e2b] p-3">
        <h3 className="mb-1 text-[15px] font-bold text-white">Legend ⓘ</h3>
        <p className="mb-1 text-[11px] font-bold text-[#8e9aaf]">Node States (What nodes mean)</p>
        <div className="flex flex-col gap-1.5">
          {NODE_ITEMS.map((item) => (
            <LegendRow key={item.name} item={item} />
          ))}
        </div>
        <p className="mb-1 mt-2 text-[11px] font-bold text-[#8e9aaf]">Edge States (What edges mean)</p>
        <div className="flex flex-col gap-1.5">
          {EDGE_ITEMS.map((item) => (
            <LegendRow key={item.name} item={item} line />
          ))}
        </div>
      </div>
    </div>
  );
}
