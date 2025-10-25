import React from 'react';

/**
 * @param {Object[]} dataPoints - Array of objects with { operational, maintenance, downtime }
 */
const EquipmentHealthChart = ({ dataPoints }) => {
  const maxOperational = 100;
  const width = 300;
  const height = 100;
  const padding = 30;

  // Helper: Generate (x, y) points
  const generatePoints = (key) =>
    dataPoints.map((point, i) => {
      const x = padding + (i * (width - padding * 2)) / (dataPoints.length - 1);
      const y = height - (point[key] / maxOperational) * (height - padding);
      return [x, y];
    });

  // Convert points to SVG path string
  const createPath = (points) =>
    points.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ');

  const pointsOperational = generatePoints('operational');
  const pointsMaintenance = generatePoints('maintenance');
  const pointsDowntime = generatePoints('downtime');

  return (
    <svg width={width} height={height} className="bg-white rounded shadow p-2">
      {/* Axes */}
      <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#ccc" />
      <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#ccc" />

      {/* Trend lines */}
      <path d={createPath(pointsOperational)} fill="none" stroke="green" strokeWidth="2" />
      <path d={createPath(pointsMaintenance)} fill="none" stroke="orange" strokeWidth="2" />
      <path d={createPath(pointsDowntime)} fill="none" stroke="red" strokeWidth="2" />

      {/* Legend */}
      <rect x={width - 110} y={padding} width={10} height={10} fill="green" />
      <text x={width - 95} y={padding + 10} fontSize="10">Operational</text>

      <rect x={width - 110} y={padding + 15} width={10} height={10} fill="orange" />
      <text x={width - 95} y={padding + 25} fontSize="10">Maintenance</text>

      <rect x={width - 110} y={padding + 30} width={10} height={10} fill="red" />
      <text x={width - 95} y={padding + 40} fontSize="10">Downtime</text>
    </svg>
  );
};

export default EquipmentHealthChart;
