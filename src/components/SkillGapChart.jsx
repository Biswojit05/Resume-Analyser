import React, { useState } from "react";

export default function SkillGapChart({ skillScores }) {
  const [chartType, setChartType] = useState("bar"); // 'bar' | 'radar'

  const categories = Object.keys(skillScores || {});
  const data = Object.values(skillScores || {});

  if (categories.length === 0) {
    return (
      <div className="empty-chart-state">
        <p>No skills comparison data available.</p>
      </div>
    );
  }

  // Radar chart calculation variables
  const size = 320;
  const center = size / 2;
  const radius = size * 0.35;
  const totalSides = categories.length;

  // Compute coordinates for a value (1-10) at a specific angle index
  const getCoordinates = (index, value) => {
    const angle = (Math.PI * 2 / totalSides) * index - Math.PI / 2;
    const distance = (value / 10) * radius;
    const x = center + distance * Math.cos(angle);
    const y = center + distance * Math.sin(angle);
    return { x, y };
  };

  // Generate outer web polygons (concentric grid lines for levels 2, 4, 6, 8, 10)
  const gridLevels = [2, 4, 6, 8, 10];
  const gridPolygons = gridLevels.map((level) => {
    const points = [];
    for (let i = 0; i < totalSides; i++) {
      const { x, y } = getCoordinates(i, level);
      points.push(`${x},${y}`);
    }
    return points.join(" ");
  });

  // Candidate path and Target path points for radar chart
  const candidatePoints = data.map((d, i) => {
    const { x, y } = getCoordinates(i, d.current);
    return `${x},${y}`;
  }).join(" ");

  const targetPoints = data.map((d, i) => {
    const { x, y } = getCoordinates(i, d.target);
    return `${x},${y}`;
  }).join(" ");

  // Radar axis lines and text labels
  const axisLines = [];
  const textLabels = [];
  categories.forEach((cat, i) => {
    const outerPoint = getCoordinates(i, 10);
    const textPoint = getCoordinates(i, 11.5);
    axisLines.push({ x1: center, y1: center, x2: outerPoint.x, y2: outerPoint.y });
    
    // Anchor labels depending on their quadrant
    let textAnchor = "middle";
    if (textPoint.x > center + 10) textAnchor = "start";
    else if (textPoint.x < center - 10) textAnchor = "end";

    textLabels.push({
      x: textPoint.x,
      y: textPoint.y,
      text: cat,
      anchor: textAnchor
    });
  });

  return (
    <div className="skill-gap-visualizer-card">
      <div className="chart-header">
        <h4 className="section-subtitle">SKILL GAP ANALYSIS</h4>
        <div className="chart-toggle-group">
          <button
            className={`btn-toggle-tab ${chartType === "bar" ? "active" : ""}`}
            onClick={() => setChartType("bar")}
          >
            Metrics Bar
          </button>
          <button
            className={`btn-toggle-tab ${chartType === "radar" ? "active" : ""}`}
            onClick={() => setChartType("radar")}
          >
            Radar Map
          </button>
        </div>
      </div>

      <div className="chart-body">
        {chartType === "bar" ? (
          <div className="bar-chart-container">
            {categories.map((cat, index) => {
              const item = skillScores[cat];
              const gap = item.target - item.current;
              const isOverQualified = gap < 0;
              const isPerfectMatch = gap === 0;

              return (
                <div key={cat} className="bar-chart-row">
                  <div className="bar-row-label">
                    <span className="skill-title">{cat}</span>
                    <span className="skill-badge-compare">
                      {isOverQualified 
                        ? `+${Math.abs(gap).toFixed(1)} Surplus` 
                        : isPerfectMatch 
                          ? "Match" 
                          : `-${gap.toFixed(1)} Gap`}
                    </span>
                  </div>

                  <div className="bar-tracks">
                    {/* Target Track */}
                    <div className="bar-track target-track">
                      <div 
                        className="bar-fill target-fill" 
                        style={{ width: `${item.target * 10}%` }}
                      >
                        <span className="bar-val-label">Req: {item.target}</span>
                      </div>
                    </div>

                    {/* Candidate Track */}
                    <div className="bar-track candidate-track">
                      <div 
                        className={`bar-fill candidate-fill ${gap > 1.5 ? "deficit" : "aligned"}`} 
                        style={{ width: `${item.current * 10}%` }}
                      >
                        <span className="bar-val-label">You: {item.current}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="radar-chart-container">
            <svg width={size} height={size} className="radar-svg">
              {/* Glow filter */}
              <defs>
                <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="glow-purple" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Grid Background Polygons */}
              {gridPolygons.map((points, index) => (
                <polygon
                  key={index}
                  points={points}
                  className="radar-grid-polygon"
                />
              ))}

              {/* Axis lines */}
              {axisLines.map((line, index) => (
                <line
                  key={index}
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  className="radar-axis-line"
                />
              ))}

              {/* Target Outline Shape */}
              <polygon
                points={targetPoints}
                className="radar-target-shape"
              />

              {/* Candidate Filled Shape */}
              <polygon
                points={candidatePoints}
                className="radar-candidate-shape"
                filter="url(#glow-cyan)"
              />

              {/* Data points markers */}
              {data.map((d, i) => {
                const cCoord = getCoordinates(i, d.current);
                const tCoord = getCoordinates(i, d.target);
                return (
                  <g key={i}>
                    {/* Candidate node */}
                    <circle
                      cx={cCoord.x}
                      cy={cCoord.y}
                      r="4"
                      className="radar-node-candidate"
                    />
                    {/* Target node */}
                    <circle
                      cx={tCoord.x}
                      cy={tCoord.y}
                      r="3"
                      className="radar-node-target"
                    />
                  </g>
                );
              })}

              {/* Text labels */}
              {textLabels.map((lbl, index) => (
                <text
                  key={index}
                  x={lbl.x}
                  y={lbl.y}
                  textAnchor={lbl.anchor}
                  className="radar-label"
                  dominantBaseline="middle"
                >
                  {lbl.text}
                </text>
              ))}
            </svg>

            {/* Radar Legend */}
            <div className="radar-legend">
              <div className="legend-item">
                <span className="legend-dot target-dot"></span>
                <span>Job Requirement Target</span>
              </div>
              <div className="legend-item">
                <span className="legend-dot candidate-dot"></span>
                <span>Candidate Profile</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
