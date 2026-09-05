import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, Circle, Clock, AlertCircle } from 'lucide-react';
import StatusChip from '../ui/StatusChip';

const NODE_STATUS_COLOR = {
  completed: { fill: '#F0FDF4', stroke: '#16A34A', text: '#15803D', dot: '#16A34A' },
  review: { fill: '#EFF6FF', stroke: '#2563EB', text: '#1D4ED8', dot: '#2563EB' },
  pending: { fill: '#F8FAFC', stroke: '#CBD5E1', text: '#475569', dot: '#94A3B8' },
  blocked: { fill: '#FDF2F8', stroke: '#9D174D', text: '#9D174D', dot: '#9D174D' },
};

// SVG-based dependency graph
export default function DependencyGraph({ approvals, onNodeClick, selectedId }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [animatedEdges, setAnimatedEdges] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimatedEdges(true), 400);
    return () => clearTimeout(t);
  }, []);

  // Layout: rows based on dependencies
  const rows = [
    ['APR-001', 'APR-002', 'APR-006', 'APR-008', 'APR-010', 'APR-011'],
    ['APR-003'],
    ['APR-004'],
    ['APR-005', 'APR-007', 'APR-009', 'APR-014'],
    ['APR-012', 'APR-013'],
  ];

  const NODE_W = 160;
  const NODE_H = 52;
  const H_GAP = 20;
  const V_GAP = 40;
  const PAD_X = 20;
  const PAD_Y = 20;

  // Compute positions
  const positions = {};
  rows.forEach((row, rowIdx) => {
    const rowWidth = row.length * NODE_W + (row.length - 1) * H_GAP;
    const startX = PAD_X + (Math.max(...rows.map(r => r.length * NODE_W + (r.length - 1) * H_GAP)) - rowWidth) / 2;
    row.forEach((id, colIdx) => {
      positions[id] = {
        x: startX + colIdx * (NODE_W + H_GAP),
        y: PAD_Y + rowIdx * (NODE_H + V_GAP),
      };
    });
  });

  const svgW = Math.max(...rows.map(r => r.length)) * (NODE_W + H_GAP) + PAD_X * 2;
  const svgH = rows.length * (NODE_H + V_GAP) + PAD_Y * 2 - V_GAP;

  // Draw edges
  const edges = [];
  approvals.forEach(apr => {
    if (apr.dependsOn) {
      apr.dependsOn.forEach(dep => {
        const from = positions[dep];
        const to = positions[apr.id];
        if (from && to) {
          const x1 = from.x + NODE_W / 2;
          const y1 = from.y + NODE_H;
          const x2 = to.x + NODE_W / 2;
          const y2 = to.y;
          const mid = (y1 + y2) / 2;
          edges.push({ id: `${dep}-${apr.id}`, x1, y1, x2, y2, mid, fromStatus: approvals.find(a => a.id === dep)?.status });
        }
      });
    }
  });

  const edgeColor = (status) => status === 'completed' ? '#16A34A' : '#CBD5E1';

  return (
    <div style={{ overflowX: 'auto', overflowY: 'hidden' }}>
      <svg width={svgW} height={svgH} style={{ display: 'block', minWidth: svgW }}>
        <defs>
          <marker id="arrow-completed" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#16A34A" />
          </marker>
          <marker id="arrow-pending" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#CBD5E1" />
          </marker>
        </defs>

        {/* Edges */}
        {edges.map(edge => (
          <path
            key={edge.id}
            d={`M ${edge.x1} ${edge.y1} C ${edge.x1} ${edge.mid}, ${edge.x2} ${edge.mid}, ${edge.x2} ${edge.y2}`}
            fill="none"
            stroke={edgeColor(edge.fromStatus)}
            strokeWidth={1.5}
            strokeDasharray={animatedEdges ? '0' : '1000'}
            strokeDashoffset={animatedEdges ? '0' : '1000'}
            markerEnd={`url(#arrow-${edge.fromStatus === 'completed' ? 'completed' : 'pending'})`}
            style={{ transition: 'stroke-dashoffset 0.8s var(--ease-decelerate)' }}
          />
        ))}

        {/* Nodes */}
        {approvals.map(apr => {
          const pos = positions[apr.id];
          if (!pos) return null;
          const colors = NODE_STATUS_COLOR[apr.status] || NODE_STATUS_COLOR.pending;
          const isSelected = selectedId === apr.id;
          const isHovered = hoveredId === apr.id;

          return (
            <g
              key={apr.id}
              transform={`translate(${pos.x}, ${pos.y})`}
              style={{ cursor: 'pointer', animation: `nodeAppear 0.4s ease both`, animationDelay: `${Math.random() * 0.3}s` }}
              onClick={() => onNodeClick && onNodeClick(apr)}
              onMouseEnter={() => setHoveredId(apr.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <rect
                width={NODE_W} height={NODE_H}
                rx={8} ry={8}
                fill={isSelected ? colors.stroke : colors.fill}
                stroke={isSelected ? colors.stroke : (isHovered ? colors.stroke : '#E2E8F0')}
                strokeWidth={isSelected ? 2 : isHovered ? 1.5 : 1}
                style={{ transition: 'all 0.15s ease', filter: (isSelected || isHovered) ? 'drop-shadow(0 2px 8px rgba(0,0,0,0.1))' : 'none' }}
              />
              {/* Status dot */}
              <circle cx={14} cy={NODE_H / 2} r={4} fill={colors.dot} />
              {/* ID label */}
              <text x={24} y={NODE_H / 2 - 8} fill={isSelected ? 'white' : '#94A3B8'} fontSize={9} fontFamily="'IBM Plex Mono', monospace">
                {apr.id}
              </text>
              {/* Name label */}
              <text x={24} y={NODE_H / 2 + 6} fill={isSelected ? 'white' : colors.text} fontSize={10} fontWeight={500} fontFamily="Inter, sans-serif">
                {apr.name.length > 18 ? apr.name.substring(0, 18) + '…' : apr.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
