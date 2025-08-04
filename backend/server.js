const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const PORT = 4000;

// Network Topology
const links = [
  { from: 'A', to: 'B', capacity: 100 },
  { from: 'A', to: 'C', capacity: 80 },
  { from: 'B', to: 'D', capacity: 72 },
  { from: 'C', to: 'B', capacity: 98 },
  { from: 'C', to: 'E', capacity: 100 },
  { from: 'D', to: 'E', capacity: 60 },
];

const nodes = ['A', 'B', 'C', 'D', 'E'];

let trafficRates = { A: 50, B: 30, C: 40, D: 20, E: 0 };
let queues = { A: [], B: [], C: [], D: [], E: [] };
let linkUsage = links.map(link => ({ ...link, load: 0 }));

// Simulate routing (random destination + shortest path)
function shortestPath(from, to) {

  const paths = {
    'A-E': ['A', 'C', 'E'],
    'A-D': ['A', 'B', 'D'],
    'B-E': ['B', 'D', 'E'],
    'C-E': ['C', 'E'],
    'D-E': ['D', 'E'],
    'A-B': ['A', 'B'],
    'A-C': ['A', 'C'],
  };
  const key = `${from}-${to}`;
  return paths[key] || [from, to];
}


function generatePackets() {
  nodes.forEach(node => {
    for (let i = 0; i < trafficRates[node]; i++) {
      const dest = nodes[Math.floor(Math.random() * nodes.length)];
      if (dest !== node) {
        const path = shortestPath(node, dest);
        queues[node].push({ id: Date.now() + i, path, currentIndex: 0 });
      }
    }
  });
}

function simulateStep() {
  // Clear previous loads
  linkUsage.forEach(link => link.load = 0);

  nodes.forEach(node => {
    const queue = queues[node];
    for (let i = queue.length - 1; i >= 0; i--) {
      const packet = queue[i];
      const nextHop = packet.path[packet.currentIndex + 1];
      if (!nextHop) {
        queue.splice(i, 1);
        continue;
      }

      const link = linkUsage.find(
        l => l.from === packet.path[packet.currentIndex] && l.to === nextHop
      );

      if (link && link.load < link.capacity) {
        link.load++;
        packet.currentIndex++;
        if (packet.path[packet.currentIndex] !== nextHop) continue;
        queues[nextHop].push(packet);
        queue.splice(i, 1);
      }
    }
  });
}

// Periodic simulation step
setInterval(() => {
  generatePackets();
  simulateStep();
}, 1000);

// API - Sends Current Network State
app.get('/status', (req, res) => {
  res.json({ linkUsage, queues, trafficRates });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
