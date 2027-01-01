import React from "react";

const DATA_POINTS = [
  { budget: 1500, label: "$1.5K", impact: 17, marginal: 80 },
  { budget: 3250, label: "$3.25K", impact: 51, marginal: 71 },
  { budget: 5000, label: "$5K", impact: 72, marginal: 58 },
  { budget: 6500, label: "$6.5K", impact: 82, marginal: 47 },
  { budget: 8500, label: "$8.5K", impact: 89, marginal: 33 },
  { budget: 10750, label: "$10.75K", impact: 93, marginal: 21 },
  { budget: 13000, label: "$13K", impact: 95, marginal: 13 },
  { budget: 15000, label: "$15K", impact: 96, marginal: 9 },
];

const W = 560;
const H = 300;
const PAD_L = 44;
const PAD_R = 24;
const PAD_T = 40;
const PAD_B = 42;
const PLOT_W = W - PAD_L - PAD_R;
const PLOT_H = H - PAD_T - PAD_B;

function xPos(budget: number) {
  return PAD_L + ((budget - 1500) / (15000 - 1500)) * PLOT_W;
}

function yPos(val: number) {
  return PAD_T + PLOT_H - (val / 100) * PLOT_H;
}

export function AdFatigueChart() {
  const impactPoints = DATA_POINTS.map(
    (d) => `${xPos(d.budget).toFixed(1)},${yPos(d.impact).toFixed(1)}`
  ).join(" ");

  const marginalPoints = DATA_POINTS.map(
    (d) => `${xPos(d.budget).toFixed(1)},${yPos(d.marginal).toFixed(1)}`
  ).join(" ");

  const optX = xPos(6500);
  const optY = yPos(82);
  const endX = xPos(15000);

  const areaUpToOpt = [
    `${xPos(1500).toFixed(1)},${yPos(0).toFixed(1)}`,
    ...DATA_POINTS.filter((d) => d.budget <= 6500).map(
      (d) => `${xPos(d.budget).toFixed(1)},${yPos(d.impact).toFixed(1)}`
    ),
    `${optX.toFixed(1)},${yPos(0).toFixed(1)}`,
  ].join(" ");

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      {/* Compact Legend */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[#0F172A]">
          Bütçe – Satış Etkisi &amp; Ek Verim Eğrisi
        </span>
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-[#475569]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
            Satış Etkisi
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            Ek Verim
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-rose-200" />
            İsraf Bölgesi
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label="Reklam yorgunluğu ve $6.500 optimum bütçe grafiği"
      >
        <defs>
          <linearGradient id="nevImpactGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal Gridlines & Y-Axis Labels */}
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = yPos(tick);
          return (
            <g key={tick}>
              <line
                x1={PAD_L}
                y1={y}
                x2={W - PAD_R}
                y2={y}
                stroke="#E2E8F0"
                strokeDasharray="3 3"
                strokeWidth="1"
              />
              <text
                x={PAD_L - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize="10"
                fill="#64748B"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Waste Zone ($6.500 -> $15.000) */}
        <rect
          x={optX}
          y={PAD_T}
          width={endX - optX}
          height={PLOT_H}
          fill="#FEE2E2"
          opacity="0.65"
        />
        <text
          x={(optX + endX) / 2}
          y={PAD_T + 18}
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          fill="#B91C1C"
        >
          Engellenen $8.500 İsraf Bölgesi
        </text>

        {/* Area Fill up to Optimum */}
        <polygon points={areaUpToOpt} fill="url(#nevImpactGrad)" />

        {/* Data Polylines */}
        <polyline
          fill="none"
          stroke="#10B981"
          strokeWidth="2"
          strokeDasharray="5 4"
          points={marginalPoints}
        />
        <polyline
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={impactPoints}
        />

        {/* Optimum Threshold Vertical Line ($6.500 / 43. Gün) */}
        <line
          x1={optX}
          y1={PAD_T}
          x2={optX}
          y2={H - PAD_B}
          stroke="#F59E0B"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <rect
          x={optX - 64}
          y={PAD_T - 26}
          width="128"
          height="20"
          rx="10"
          fill="#F59E0B"
        />
        <text
          x={optX}
          y={PAD_T - 12.5}
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#0F172A"
        >
          $6.500 · 43. Gün (Optimum)
        </text>

        {/* Data Dots */}
        {DATA_POINTS.map((d) => (
          <g key={d.budget}>
            <circle
              cx={xPos(d.budget)}
              cy={yPos(d.impact)}
              r={d.budget === 6500 ? 5 : 3}
              fill={d.budget === 6500 ? "#F59E0B" : "#2563EB"}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <circle
              cx={xPos(d.budget)}
              cy={yPos(d.marginal)}
              r="2.5"
              fill="#10B981"
              stroke="#FFFFFF"
              strokeWidth="1"
            />
          </g>
        ))}

        {/* Highlighted Optimum Point */}
        <circle
          cx={optX}
          cy={optY}
          r="6"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2"
        />

        {/* X-Axis Labels */}
        {DATA_POINTS.map((d) => (
          <text
            key={`x-${d.budget}`}
            x={xPos(d.budget)}
            y={H - PAD_B + 16}
            textAnchor="middle"
            fontSize="9.5"
            fontWeight={d.budget === 6500 ? "700" : "500"}
            fill={d.budget === 6500 ? "#B45309" : "#64748B"}
          >
            {d.label}
          </text>
        ))}
      </svg>
    </div>
  );
}
