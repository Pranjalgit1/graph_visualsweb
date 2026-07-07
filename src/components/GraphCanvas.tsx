import { useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { VisualEdge, VisualNode } from '../graph/GraphVisualData';
import type { VisualState } from '../hooks/visualState';
import { edgeKey, lookupEdgeVisual } from '../hooks/visualState';
import { NODE_FILL, NODE_STROKE, EDGE_COLOR, SOURCE_RING, DEST_RING } from '../data/colors';

const NODE_RADIUS = 22;
const LABEL_T = 0.3;
const LABEL_OFFSET = 16;

interface Props {
  width: number;
  height: number;
  nodes: Map<number, VisualNode>;
  edges: VisualEdge[];
  sourceNode: number;
  destinationNode: number;
  visualState: VisualState;
  onNodeMove: (id: number, x: number, y: number) => void;
  onSelectSource: (id: number) => void;
  onToggleDestination: (id: number) => void;
  onWeightChange: (u: number, v: number, weight: number) => void;
}

function weightLabelPos(from: VisualNode, to: VisualNode) {
  let lx = from.x + LABEL_T * (to.x - from.x);
  let ly = from.y + LABEL_T * (to.y - from.y);
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len > 0) {
    lx += (-dy / len) * LABEL_OFFSET;
    ly += (dx / len) * LABEL_OFFSET;
  }
  return { lx, ly };
}

export function GraphCanvas({
  width,
  height,
  nodes,
  edges,
  sourceNode,
  destinationNode,
  visualState,
  onNodeMove,
  onSelectSource,
  onToggleDestination,
  onWeightChange,
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const dragNode = useRef<number | null>(null);
  const [editingEdge, setEditingEdge] = useState<{ key: string; u: number; v: number; value: string } | null>(null);

  const toSvgPoint = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const handlePointerDown = (id: number) => (e: ReactPointerEvent<SVGCircleElement>) => {
    if (e.button === 2) return;
    dragNode.current = id;
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (dragNode.current === null) return;
    const { x, y } = toSvgPoint(e.clientX, e.clientY);
    const clampedX = Math.max(NODE_RADIUS, Math.min(width - NODE_RADIUS, x));
    const clampedY = Math.max(NODE_RADIUS, Math.min(height - NODE_RADIUS, y));
    onNodeMove(dragNode.current, clampedX, clampedY);
  };

  const handlePointerUp = () => {
    dragNode.current = null;
  };

  const startEdit = (ve: VisualEdge) => {
    setEditingEdge({ key: edgeKey(ve.u, ve.v), u: ve.u, v: ve.v, value: String(ve.weight) });
  };

  const commitEdit = () => {
    if (!editingEdge) return;
    const parsed = parseInt(editingEdge.value.trim(), 10);
    if (!Number.isNaN(parsed) && parsed > 0) {
      onWeightChange(editingEdge.u, editingEdge.v, parsed);
    }
    setEditingEdge(null);
  };

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      className="rounded-lg bg-[#1a2332]"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {edges.map((ve) => {
        const from = nodes.get(ve.u);
        const to = nodes.get(ve.v);
        if (!from || !to) return null;
        const visual = lookupEdgeVisual(visualState.edges, ve.u, ve.v);
        const stroke = visual?.stroke ?? EDGE_COLOR;
        const strokeWidth = visual?.strokeWidth ?? 2;
        const key = edgeKey(ve.u, ve.v);
        const showWeight = ve.weight !== 1;
        const { lx, ly } = showWeight ? weightLabelPos(from, to) : { lx: 0, ly: 0 };

        return (
          <g key={key}>
            <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={stroke} strokeWidth={strokeWidth} />
            {showWeight && editingEdge?.key !== key && (
              <text
                x={lx}
                y={ly}
                fill="white"
                fontSize={13}
                fontWeight="bold"
                fontFamily="Arial"
                textAnchor="middle"
                className="cursor-pointer select-none"
                onDoubleClick={() => startEdit(ve)}
              >
                {ve.weight}
              </text>
            )}
            {showWeight && editingEdge?.key === key && (
              <foreignObject x={lx - 22} y={ly - 12} width={44} height={22}>
                <input
                  autoFocus
                  type="text"
                  value={editingEdge.value}
                  onChange={(ev) => setEditingEdge({ ...editingEdge, value: ev.target.value })}
                  onBlur={commitEdit}
                  onKeyDown={(ev) => {
                    if (ev.key === 'Enter') commitEdit();
                    if (ev.key === 'Escape') setEditingEdge(null);
                  }}
                  className="w-full h-full rounded border-2 border-[#3498db] bg-white px-1 text-center text-xs font-bold text-[#2c3e50]"
                />
              </foreignObject>
            )}
          </g>
        );
      })}

      {Array.from(nodes.values()).map((vn) => {
        const nv = visualState.nodes.get(vn.id);
        const fill = nv?.fill ?? NODE_FILL;
        const isDefaultFill = fill === NODE_FILL;
        const stroke = nv?.stroke ?? (isDefaultFill && vn.id === sourceNode ? SOURCE_RING : NODE_STROKE);
        const strokeWidth = nv?.strokeWidth ?? (isDefaultFill && vn.id === sourceNode ? 4 : 2.5);

        return (
          <g key={vn.id}>
            {vn.id === destinationNode && (
              <circle
                cx={vn.x}
                cy={vn.y}
                r={NODE_RADIUS + 7}
                fill="none"
                stroke={DEST_RING}
                strokeWidth={3.5}
                pointerEvents="none"
              />
            )}
            <circle
              cx={vn.x}
              cy={vn.y}
              r={NODE_RADIUS}
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
              className="cursor-pointer"
              onPointerDown={handlePointerDown(vn.id)}
              onClick={() => onSelectSource(vn.id)}
              onContextMenu={(e) => {
                e.preventDefault();
                onToggleDestination(vn.id);
              }}
            >
              <title>{`Node ${vn.id}`}</title>
            </circle>
            <text
              x={vn.x}
              y={vn.y}
              fill="white"
              fontSize={15}
              fontWeight="bold"
              fontFamily="Arial"
              textAnchor="middle"
              dominantBaseline="central"
              pointerEvents="none"
            >
              {vn.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
