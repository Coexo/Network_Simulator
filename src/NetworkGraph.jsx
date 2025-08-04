import React from 'react';
import { Box, Tooltip } from '@mui/material';

const nodeStyle = {
  width: 60,
  height: 60,
  borderRadius: '50%',
  backgroundColor: '#0077b6',
  boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
  color: '#fff',
  fontWeight: 'bold',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'absolute',
  cursor: 'pointer',
  border: '2px solid white',
};


const NetworkGraph = ({ data }) => {
  const nodePositions = {
    A: { top: 50, left: 300 },
    B: { top: 200, left: 200 },
    C: { top: 200, left: 400 },
    D: { top: 350, left: 300 },
    E: { top: 500, left: 300 },
  };

  const renderLink = (from, to) => {
    const link = data.linkUsage.find(l => l.from === from && l.to === to);
    if (!link) return null;

    const fromPos = nodePositions[from];
    const toPos = nodePositions[to];

    const x1 = fromPos.left + 30;
    const y1 = fromPos.top + 30;
    const x2 = toPos.left + 30;
    const y2 = toPos.top + 30;

    return (
      <line
        key={`${from}-${to}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="gray"
        strokeWidth="2"
        markerEnd="url(#arrow)"
      />
    );
  };

  return (
    <Box sx={{ position: 'relative', height: 600, minWidth: 600, border: '1px solid #ccc' }}>
      <svg style={{ position: 'absolute', width: '100%', height: '100%' }}>
        <defs>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3"
            orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L0,6 L6,3 z" fill="gray" />
          </marker>
        </defs>
        {data.linkUsage.map(link => renderLink(link.from, link.to))}
      </svg>

      {Object.entries(nodePositions).map(([node, pos]) => (
        <Tooltip key={node} title={`${node} - Queue: ${data.queues[node]?.length || 0} packets`}>
          <Box sx={{ ...nodeStyle, top: pos.top, left: pos.left }}>{node}</Box>
        </Tooltip>
      ))}
    </Box>
  );
};

export default NetworkGraph;
