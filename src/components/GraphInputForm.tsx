import { useState } from 'react';
import { Graph } from '../graph/Graph';
import { SAMPLE_GRAPHS, type SampleEdge } from '../data/samples';

interface Props {
  onVisualize: (graph: Graph, directed: boolean) => void;
}

export function GraphInputForm({ onVisualize }: Props) {
  const [nodeCountText, setNodeCountText] = useState('6');
  const [directed, setDirected] = useState(false);
  const [fromText, setFromText] = useState('0');
  const [toText, setToText] = useState('1');
  const [weightText, setWeightText] = useState('1');
  const [edges, setEdges] = useState<SampleEdge[]>([]);
  const [error, setError] = useState('');
  const [selectedRow, setSelectedRow] = useState<number | null>(null);

  const nodeCount = parseInt(nodeCountText.trim(), 10);
  const nodeCountValid = !Number.isNaN(nodeCount) && nodeCount >= 1 && nodeCount <= 50;

  const addEdge = () => {
    setError('');
    if (!nodeCountValid) {
      setError('Node count must be between 1 and 50.');
      return;
    }
    const from = parseInt(fromText.trim(), 10);
    const to = parseInt(toText.trim(), 10);
    const weight = parseInt(weightText.trim(), 10);

    if (Number.isNaN(from)) return setError('"From" must be an integer.');
    if (Number.isNaN(to)) return setError('"To" must be an integer.');
    if (Number.isNaN(weight)) return setError('"Weight" must be an integer.');
    if (weight === 0) return setError('Weight cannot be zero.');
    if (from < 0 || from >= nodeCount) return setError(`"From" node must be between 0 and ${nodeCount - 1}.`);
    if (to < 0 || to >= nodeCount) return setError(`"To" node must be between 0 and ${nodeCount - 1}.`);
    if (from === to) return setError('Self-loops are not allowed.');

    const duplicate = edges.some((ex) =>
      directed ? ex.from === from && ex.to === to : (ex.from === from && ex.to === to) || (ex.from === to && ex.to === from),
    );
    if (duplicate) {
      return setError(directed ? `Edge ${from} → ${to} already exists.` : `Edge ${from} — ${to} already exists.`);
    }

    setEdges([...edges, { from, to, weight }]);
    setFromText('');
    setToText('');
    setWeightText('1');
  };

  const removeSelected = () => {
    if (selectedRow === null) return;
    setEdges(edges.filter((_, i) => i !== selectedRow));
    setSelectedRow(null);
  };

  const loadSample = (key: string) => {
    const sample = SAMPLE_GRAPHS[key];
    setNodeCountText(String(sample.nodeCount));
    setDirected(sample.directed);
    setEdges(sample.edges);
    setError('');
  };

  const clearAll = () => {
    setNodeCountText('');
    setFromText('');
    setToText('');
    setWeightText('1');
    setEdges([]);
    setError('');
    setDirected(false);
  };

  const visualize = () => {
    setError('');
    if (!nodeCountValid) {
      setError(nodeCountText.trim() === '' ? 'Please enter the number of nodes.' : 'Node count must be between 1 and 50.');
      return;
    }
    if (edges.length === 0) {
      setError('Please add at least one edge.');
      return;
    }

    const graph = new Graph(directed);
    for (let i = 0; i < nodeCount; i++) graph.addVertex(i);
    for (const edge of edges) graph.addWeightedEdge(edge.from, edge.to, edge.weight);

    onVisualize(graph, directed);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0f1923]">
      <div className="bg-gradient-to-r from-[#0f1923] via-[#141e2b] to-[#0f1923] py-6 text-center">
        <h1 className="text-3xl font-bold text-white">Graph Algorithm Visualizer</h1>
        <p className="mt-1 text-sm text-[#8e9aaf]">Configure your graph and start visualizing algorithms</p>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5 lg:flex-row">
        <div className="w-full rounded-xl border border-[#2a3a4e] bg-[#141e2b] p-5 lg:w-72 lg:shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl text-[#8e9aaf]">⚙</span>
            <div>
              <h2 className="text-lg font-bold text-white">Graph Settings</h2>
              <p className="text-xs text-[#555e6b]">Define the basic properties</p>
            </div>
          </div>

          <label className="mt-4 block text-xs font-bold text-[#bdc3c7]">Number of Nodes ⓘ</label>
          <input
            value={nodeCountText}
            onChange={(e) => setNodeCountText(e.target.value)}
            placeholder="e.g. 6"
            className="mt-1 w-full rounded-lg border border-[#2a3a4e] bg-[#1a2332] px-3 py-2 text-sm text-[#ecf0f1] focus:border-[#3498db] focus:outline-none"
          />
          <p className="mt-1 text-[10px] text-[#555e6b]">Range: 1 to 50</p>
          {nodeCountText.trim() !== '' && (
            <p className={`mt-1 text-xs ${nodeCountValid ? 'text-[#2ecc71]' : 'text-[#e74c3c]'}`}>
              {nodeCountValid ? `Nodes: 0 to ${nodeCount - 1}` : 'Must be 1–50'}
            </p>
          )}

          <label className="mt-4 block text-xs font-bold text-[#bdc3c7]">Graph Type</label>
          <div className="mt-2 flex gap-3">
            {[
              { key: false, icon: '↔', title: 'Undirected', desc: 'Edges work\nboth ways' },
              { key: true, icon: '→', title: 'Directed', desc: 'Edges have\none direction' },
            ].map((opt) => (
              <button
                key={String(opt.key)}
                onClick={() => setDirected(opt.key)}
                className={`flex w-28 flex-col items-center gap-1 rounded-lg border px-4 py-3 text-center ${
                  directed === opt.key
                    ? 'border-2 border-[#8e44ad] bg-[#8e44ad]/15'
                    : 'border-[#2a3a4e] bg-[#1a2332]'
                }`}
              >
                <span className="text-2xl font-bold text-[#8e44ad]">{opt.icon}</span>
                <span className="text-xs font-bold text-white">{opt.title}</span>
                <span className="whitespace-pre-line text-[10px] text-[#8e9aaf]">{opt.desc}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-lg border border-dashed border-[#8e44ad] bg-[#8e44ad]/10 p-2.5">
            <p className="text-xs font-bold text-[#8e44ad]">💡 Tip</p>
            <p className="mt-1 text-[11px] text-[#8e9aaf]">Kruskal's and Prim's algorithms are disabled for directed graphs.</p>
          </div>
        </div>

        <div className="flex-1 rounded-xl border border-[#2a3a4e] bg-[#141e2b] p-5">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">🔗</span>
            <div>
              <h2 className="text-lg font-bold text-white">Define Edges</h2>
              <p className="text-xs text-[#555e6b]">Add edges between nodes with weights</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <label className="text-xs font-bold text-[#bdc3c7]">From:</label>
            <input
              value={fromText}
              onChange={(e) => setFromText(e.target.value)}
              className="w-16 rounded-lg border border-[#2a3a4e] bg-[#1a2332] px-2 py-2 text-center text-sm text-[#ecf0f1] focus:border-[#3498db] focus:outline-none"
            />
            <span className="font-bold text-[#8e9aaf]">→</span>
            <label className="text-xs font-bold text-[#bdc3c7]">To:</label>
            <input
              value={toText}
              onChange={(e) => setToText(e.target.value)}
              className="w-16 rounded-lg border border-[#2a3a4e] bg-[#1a2332] px-2 py-2 text-center text-sm text-[#ecf0f1] focus:border-[#3498db] focus:outline-none"
            />
            <label className="text-xs font-bold text-[#bdc3c7]">Weight:</label>
            <input
              value={weightText}
              onChange={(e) => setWeightText(e.target.value)}
              className="w-20 rounded-lg border border-[#2a3a4e] bg-[#1a2332] px-2 py-2 text-center text-sm text-[#ecf0f1] focus:border-[#3498db] focus:outline-none"
            />
            <button
              onClick={addEdge}
              className="rounded-full bg-[#27ae60] px-5 py-2 text-xs font-bold text-white hover:bg-[#1e8449]"
            >
              + Add Edge
            </button>
          </div>

          {error && <p className="mt-2 text-xs text-[#e74c3c]">{error}</p>}

          <div className="mt-3 max-h-64 overflow-auto rounded-lg border border-[#2a3a4e] bg-[#0f1923]">
            {edges.length === 0 ? (
              <p className="p-4 text-center text-sm text-[#555e6b]">No edges added yet.</p>
            ) : (
              <table className="w-full text-sm text-[#ecf0f1]">
                <thead>
                  <tr className="border-b border-[#2a3a4e] text-xs text-[#8e9aaf]">
                    <th className="py-2">From</th>
                    <th className="py-2">To</th>
                    <th className="py-2">Weight</th>
                  </tr>
                </thead>
                <tbody>
                  {edges.map((ed, i) => (
                    <tr
                      key={i}
                      onClick={() => setSelectedRow(i)}
                      className={`cursor-pointer border-b border-[#1a2332] text-center ${
                        selectedRow === i ? 'bg-[#1a2332]' : ''
                      }`}
                    >
                      <td className="py-1.5">{ed.from}</td>
                      <td className="py-1.5">{ed.to}</td>
                      <td className="py-1.5">{ed.weight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <button
            onClick={removeSelected}
            className="mt-3 rounded-full bg-[#c0392b] px-5 py-2 text-xs font-bold text-white hover:bg-[#96281b]"
          >
            🗑 Remove Selected
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 border-t border-[#2a3a4e] bg-gradient-to-r from-[#0f1923] via-[#141e2b] to-[#0f1923] px-5 py-4">
        <div className="relative">
          <select
            onChange={(e) => e.target.value && loadSample(e.target.value)}
            defaultValue=""
            className="cursor-pointer rounded-full bg-[#8e44ad] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#6c3483]"
          >
            <option value="" disabled>
              📂 Load Sample ▾
            </option>
            {Object.entries(SAMPLE_GRAPHS).map(([key, sample]) => (
              <option key={key} value={key}>
                {sample.label}
              </option>
            ))}
          </select>
        </div>

        <button onClick={clearAll} className="rounded-full bg-[#555e6b] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#7f8c8d]">
          🗑 Clear All
        </button>

        <div className="flex items-center gap-2 rounded-lg border border-dashed border-[#2ecc71] bg-[#2ecc71]/[0.08] px-5 py-2">
          <span className="text-base">✨</span>
          <div>
            <p className="text-sm font-bold text-[#2ecc71]">Ready to visualize!</p>
            <p className="text-[11px] text-[#8e9aaf]">Add edges and click Visualize to see your graph in action.</p>
          </div>
        </div>

        <button
          onClick={visualize}
          className="rounded-full bg-[#3498db] px-8 py-3 text-base font-bold text-white hover:bg-[#2980b9]"
        >
          🚀 Visualize Graph →
        </button>
      </div>

      <div className="flex justify-center gap-8 bg-[#0a1018] py-2.5">
        {['⚡ Fast & Interactive', '🎨 Beautiful Visuals', '🧠 Multiple Algorithms', '📦 Export & Import'].map((b) => (
          <span key={b} className="text-[11px] text-[#555e6b]">
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}
