import type { Graph } from '../graph/Graph';

interface Props {
  graph: Graph;
  sourceNode: number;
  destinationNode: number;
  onSourceChange: (id: number) => void;
  onDestinationChange: (id: number) => void;
  outputText: string | null;
}

export function InfoStrip({ graph, sourceNode, destinationNode, onSourceChange, onDestinationChange, outputText }: Props) {
  const nodeIds = [...graph.getVertices()].sort((a, b) => a - b);

  let totalWeight = 0;
  for (const v of graph.getVertices()) {
    for (const n of graph.getNeighbors(v)) totalWeight += Math.abs(n.weight);
  }
  if (!graph.isDirected()) totalWeight /= 2;

  const cardClass = 'w-full rounded-xl border border-[#2a3a4e] bg-[#141e2b] p-2.5 lg:w-[200px]';

  return (
    <div className="flex flex-col flex-wrap items-stretch justify-center gap-2.5 border-t border-[#2a3a4e] bg-[#0f1923] px-3 py-2 lg:flex-row">
      <div className={cardClass}>
        <p className="text-xs font-bold text-white">Source / Destination</p>
        <p className="text-[10px] text-[#555e6b]">Select start and end nodes (optional)</p>
        <div className="mt-1.5 flex items-center gap-1.5">
          <label className="text-[11px] font-bold text-[#e74c3c]">Source</label>
          <select
            value={sourceNode}
            onChange={(e) => onSourceChange(Number(e.target.value))}
            className="rounded border border-[#2a3a4e] bg-[#1a2332] px-1.5 py-0.5 text-xs text-[#ecf0f1]"
          >
            {nodeIds.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-1 flex items-center gap-1.5">
          <label className="text-[11px] font-bold text-[#2ecc71]">Destination</label>
          <select
            value={destinationNode}
            onChange={(e) => onDestinationChange(Number(e.target.value))}
            className="rounded border border-[#2a3a4e] bg-[#1a2332] px-1.5 py-0.5 text-xs text-[#ecf0f1]"
          >
            <option value={-1}>None</option>
            {nodeIds.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={cardClass}>
        <p className="text-xs font-bold text-white">Graph Info</p>
        <p className="text-[10px] text-[#555e6b]">Quick overview of your graph</p>
        <p className="mt-1 text-[11px] text-[#3498db]">⬤ Nodes: {graph.getVertices().length}</p>
        <p className="text-[11px] text-[#e67e22]">✷ Edges: {graph.getEdgeCount()}</p>
        <p className="text-[11px] text-[#2ecc71]">⊕ Type: {graph.isDirected() ? 'Directed' : 'Undirected'}</p>
        <p className="text-[11px] text-[#bdc3c7]">∑ Total Weight: {totalWeight}</p>
      </div>

      <div className={`${cardClass} lg:flex-1`}>
        <p className="text-xs font-bold text-white">Algorithm Output</p>
        <p className="text-[10px] text-[#555e6b]">Results will appear here</p>
        <p className={`mt-1 text-[11px] ${outputText ? 'font-bold text-[#2ecc71]' : 'text-[#555e6b]'}`}>
          {outputText ?? 'Output will be shown here after execution'}
        </p>
      </div>

      <div className={cardClass}>
        <p className="text-xs font-bold text-white">Controls Guide</p>
        <p className="text-[10px] text-[#8e9aaf]">▶ Play — Start or resume algorithm</p>
        <p className="text-[10px] text-[#8e9aaf]">⏭ Next Step — Go to next step</p>
        <p className="text-[10px] text-[#8e9aaf]">🔄 Reset — Clear and start over</p>
        <p className="text-[10px] text-[#8e9aaf]">⚡ Speed — Adjust animation speed</p>
      </div>
    </div>
  );
}
