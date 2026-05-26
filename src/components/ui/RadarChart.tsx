import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface RadarChartProps {
  data: { label: string; value: number }[];
  maxValue?: number;
  size?: number;
  color?: string;
}

export default function RadarChart({ data, maxValue = 100, size = 240, color = '#e94560' }: RadarChartProps) {
  const [animated, setAnimated] = useState(false);
  const center = size / 2;
  const levels = 5;
  const radius = (size / 2) - 30;
  const angleSlice = (2 * Math.PI) / data.length;

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const getPoint = (index: number, value: number) => {
    const angle = angleSlice * index - Math.PI / 2;
    const r = (value / maxValue) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const dataPoints = data.map((d, i) => getPoint(i, animated ? d.value : 0));
  const pathData = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        {Array.from({ length: levels }).map((_, level) => {
          const r = ((level + 1) / levels) * radius;
          const points = data.map((_, i) => {
            const angle = angleSlice * i - Math.PI / 2;
            return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
          }).join(' ');
          return (
            <polygon
              key={level}
              points={points}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          );
        })}
        {data.map((_, i) => {
          const angle = angleSlice * i - Math.PI / 2;
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={center + radius * Math.cos(angle)}
              y2={center + radius * Math.sin(angle)}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          );
        })}
        <motion.path
          d={pathData}
          fill={`${color}20`}
          stroke={color}
          strokeWidth="2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        />
        {dataPoints.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="4" fill={color} />
        ))}
      </svg>
      {data.map((d, i) => {
        const angle = angleSlice * i - Math.PI / 2;
        const labelR = radius + 20;
        const lx = center + labelR * Math.cos(angle);
        const ly = center + labelR * Math.sin(angle);
        return (
          <text
            key={i}
            x={lx}
            y={ly}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-white/50 text-[10px]"
            style={{ fontSize: '10px' }}
          >
            {d.label}
          </text>
        );
      })}
      {}
    </div>
  );
}