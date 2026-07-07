import { useCallback, useEffect, useMemo, useState } from 'react';
import { Graph } from './graph/Graph';
import { buildFromGraph, type VisualNode } from './graph/GraphVisualData';
import { GraphInputForm } from './components/GraphInputForm';
import { GraphCanvas } from './components/GraphCanvas';
import { AlgorithmPanel } from './components/AlgorithmPanel';
import { LegendPanel } from './components/LegendPanel';
import { InfoStrip } from './components/InfoStrip';
import { PlaybackBar } from './components/PlaybackBar';
import { useStepPlayer } from './hooks/useStepPlayer';
import { computeVisualState } from './hooks/visualState';
import { runAlgorithm, ALGORITHM_IDS, type AlgorithmId } from './algorithms';

const CANVAS_WIDTH = 750;
const CANVAS_HEIGHT = 600;

function formatRuntime(ms: number): string {
  return ms < 1 ? '<1 ms' : `${ms.toFixed(2)} ms`;
}

export default function App() {
  const [graph, setGraph] = useState<Graph | null>(null);
  const [directed, setDirected] = useState(false);
  const [positions, setPositions] = useState<Map<number, VisualNode>>(new Map());
  const [edgeWeights, setEdgeWeights] = useState<Map<string, number>>(new Map());

  const [selectedAlgorithm, setSelectedAlgorithm] = useState<AlgorithmId | null>(null);
  const [sourceNode, setSourceNode] = useState(0);
  const [destinationNode, setDestinationNode] = useState(-1);
  const [runtimeMs, setRuntimeMs] = useState<number | null>(null);
  const [runStartedAt, setRunStartedAt] = useState<number | null>(null);

  const player = useStepPlayer();

  const baseEdges = useMemo(() => {
    if (!graph) return [];
    return buildFromGraph(graph, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 250).edges;
  }, [graph]);

  const edges = useMemo(
    () => baseEdges.map((ve) => ({ ...ve, weight: edgeWeights.get(`${ve.u}-${ve.v}`) ?? ve.weight })),
    [baseEdges, edgeWeights],
  );

  const visualState = useMemo(() => computeVisualState(player.steps, player.currentIndex), [player.steps, player.currentIndex]);

  const handleVisualize = (g: Graph, isDirected: boolean) => {
    const built = buildFromGraph(g, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 250);
    setGraph(g);
    setDirected(isDirected);
    setPositions(new Map(built.nodeMap));
    setEdgeWeights(new Map());
    setSelectedAlgorithm(null);
    setSourceNode(0);
    setDestinationNode(-1);
    setRuntimeMs(null);
    player.load([]);
  };

  const backToInput = () => {
    setGraph(null);
    player.load([]);
  };

  const selectAlgorithm = useCallback(
    (id: AlgorithmId) => {
      setSelectedAlgorithm(id);
      setRuntimeMs(null);
      player.load([]);
    },
    [player],
  );

  const runSelectedAlgorithm = useCallback(() => {
    if (!graph || !selectedAlgorithm) return;
    const start = performance.now();
    const steps = runAlgorithm(selectedAlgorithm, graph, sourceNode, destinationNode);
    setRunStartedAt(start);
    player.load(steps);
    player.play();
  }, [graph, selectedAlgorithm, sourceNode, destinationNode, player]);

  const togglePlayPause = useCallback(() => {
    if (player.isPlaying) {
      player.pause();
    } else if (player.totalSteps === 0 && selectedAlgorithm) {
      runSelectedAlgorithm();
    } else {
      player.play();
    }
  }, [player, selectedAlgorithm, runSelectedAlgorithm]);

  const resetAll = useCallback(() => {
    player.reset();
    setRuntimeMs(null);
  }, [player]);

  useEffect(() => {
    if (player.completedAt !== null && runStartedAt !== null) {
      setRuntimeMs(performance.now() - runStartedAt);
    }
  }, [player.completedAt, runStartedAt]);

  useEffect(() => {
    if (!graph) return;
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlayPause();
      } else if (e.code === 'ArrowRight') {
        player.stepForward();
      } else if (e.code === 'ArrowLeft') {
        player.stepBackward();
      } else if (e.code === 'KeyR') {
        resetAll();
      } else {
        const digitMatch = e.code.match(/^(Digit|Numpad)(\d)$/);
        if (digitMatch) {
          const idx = parseInt(digitMatch[2], 10) - 1;
          const id = ALGORITHM_IDS[idx];
          const disabled = directed ? id === 'Kruskal' || id === "Prim's" : id === 'Topo Sort';
          if (id && !disabled) selectAlgorithm(id);
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [graph, togglePlayPause, player, resetAll, directed, selectAlgorithm]);

  if (!graph) {
    return <GraphInputForm onVisualize={handleVisualize} />;
  }

  const outputText = (() => {
    if (!selectedAlgorithm || player.currentIndex < 0) return null;
    const isMST = selectedAlgorithm === 'Kruskal' || selectedAlgorithm === "Prim's";
    const isTraversal =
      isMST || ['BFS', 'DFS', 'Dijkstra', 'Bellman-Ford', 'Topo Sort', 'TSP'].includes(selectedAlgorithm);
    if (!isTraversal) return null;

    const items: string[] = [];
    for (let i = 0; i <= player.currentIndex; i++) {
      const s = player.steps[i];
      if (!s) continue;
      if (isMST) {
        if (s.type === 'EDGE_SELECTED') items.push(`(${s.fromNode}-${s.toNode})`);
      } else if (selectedAlgorithm === 'Topo Sort') {
        if (s.type === 'TOPO_PUSH_STACK') items.unshift(String(s.node));
      } else if (s.type === 'VISIT_NODE' || s.type === 'REACH_DESTINATION') {
        const str = String(s.node);
        if (!items.includes(str)) items.push(str);
      }
    }
    if (items.length === 0) return null;
    return items.join(isMST ? ', ' : ' → ');
  })();

  return (
    <div className="flex min-h-screen flex-col bg-[#0f1923]">
      <div className="flex items-center gap-3 bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#1a1a2e] px-4 py-2.5">
        <button
          onClick={backToInput}
          className="rounded-lg border border-[#2a3a4e] bg-[#1a2332] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#22304a]"
        >
          + New Graph
        </button>
        <div className="flex-1 text-center text-lg font-bold text-white">Graph Algorithm Visualizer</div>
        <div className="w-24" />
      </div>

      <div className="flex flex-col lg:flex-row">
        <div className="flex-1 bg-[#0f1923] p-2">
          <div className="flex items-center gap-2.5 px-1 pb-1">
            <span className="text-sm font-bold text-white">Current Graph</span>
            <span className="rounded-full bg-[#3498db] px-2 py-0.5 text-[10px] font-bold text-white">
              {graph.getVertices().length} Nodes
            </span>
            <span className="rounded-full bg-[#2ecc71] px-2 py-0.5 text-[10px] font-bold text-white">
              {graph.getEdgeCount()} Edges
            </span>
          </div>
          <div className="rounded-lg border border-[#2a3a4e] bg-[#1a2332] p-0">
            <GraphCanvas
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
              nodes={positions}
              edges={edges}
              sourceNode={sourceNode}
              destinationNode={destinationNode}
              visualState={visualState}
              onNodeMove={(id, x, y) => setPositions((prev) => new Map(prev).set(id, { id, x, y }))}
              onSelectSource={setSourceNode}
              onToggleDestination={(id) => setDestinationNode((d) => (d === id ? -1 : id))}
              onWeightChange={(u, v, weight) => setEdgeWeights((prev) => new Map(prev).set(`${u}-${v}`, weight))}
            />
          </div>
        </div>

        <AlgorithmPanel
          selectedAlgorithm={selectedAlgorithm}
          onSelect={selectAlgorithm}
          directed={directed}
          currentStep={player.currentStep}
        />

        <LegendPanel />
      </div>

      <InfoStrip
        graph={graph}
        sourceNode={sourceNode}
        destinationNode={destinationNode}
        onSourceChange={(id) => setSourceNode(id)}
        onDestinationChange={(id) => setDestinationNode(id)}
        outputText={outputText}
      />

      {runtimeMs !== null && (
        <div className="bg-[#0f1923] px-5 pt-2 text-center text-xs font-bold text-[#bdc3c7]">
          Total runtime: {formatRuntime(runtimeMs)}
        </div>
      )}

      <PlaybackBar
        isPlaying={player.isPlaying}
        currentIndex={player.currentIndex}
        totalSteps={player.totalSteps}
        speedMultiplier={player.speedMultiplier}
        onPrev={player.stepBackward}
        onPlayPause={togglePlayPause}
        onNext={player.stepForward}
        onReset={resetAll}
        onSpeedChange={player.setSpeedMultiplier}
      />
    </div>
  );
}
