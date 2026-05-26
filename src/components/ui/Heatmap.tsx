import { motion } from 'framer-motion';
import { DailyActivity } from '@/types';

interface HeatmapProps {
  activities: DailyActivity[];
  year: number;
  month: number;
}

export default function Heatmap({ activities, year, month }: HeatmapProps) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const weeks = Math.ceil((daysInMonth + firstDayOfWeek) / 7);
  const maxMinutes = Math.max(...activities.map(a => a.minutes), 60);

  const getIntensity = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const activity = activities.find(a => a.date === dateStr);
    if (!activity || activity.minutes === 0) return 0;
    return Math.min(activity.minutes / maxMinutes, 1);
  };

  const getColor = (intensity: number) => {
    if (intensity === 0) return 'rgba(255,255,255,0.03)';
    if (intensity < 0.25) return 'rgba(15, 155, 142, 0.2)';
    if (intensity < 0.5) return 'rgba(15, 155, 142, 0.4)';
    if (intensity < 0.75) return 'rgba(15, 155, 142, 0.7)';
    return 'rgba(15, 155, 142, 1)';
  };

  const cells: { day: number; week: number; dayOfWeek: number }[] = [];
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayOfWeek = date.getDay();
    const week = Math.floor((day + firstDayOfWeek - 1) / 7);
    cells.push({ day, week, dayOfWeek });
  }

  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  return (
    <div className="flex gap-1">
      <div className="flex flex-col gap-[2px] mr-1 pt-5">
        {weekDays.map((d, i) => (
          <span key={i} className="text-[10px] text-white/20 w-4 text-right leading-[14px]">{d}</span>
        ))}
      </div>
      <div>
        <div
          className="grid gap-[2px] mb-1"
          style={{
            gridTemplateColumns: `repeat(${weeks}, 14px)`,
            gridTemplateRows: 'repeat(7, 14px)',
          }}
        >
          {Array.from({ length: weeks * 7 }).map((_, i) => {
            const col = Math.floor(i / 7);
            const row = i % 7;
            const cell = cells.find(c => c.week === col && c.dayOfWeek === row);
            if (!cell) return <div key={i} />;
            const intensity = getIntensity(cell.day);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: cell.day * 0.01 }}
                className="rounded-sm cursor-pointer hover:ring-1 hover:ring-white/20"
                style={{ backgroundColor: getColor(intensity), width: 14, height: 14 }}
                title={`${cell.day}日: ${Math.round(intensity * maxMinutes)}分钟`}
              />
            );
          })}
        </div>
        <div className="flex items-center gap-2 mt-2 text-[10px] text-white/20">
          <span>少</span>
          {[0, 0.25, 0.5, 0.75, 1].map((i) => (
            <div key={i} className="w-[14px] h-[14px] rounded-sm" style={{ backgroundColor: getColor(i) }} />
          ))}
          <span>多</span>
        </div>
      </div>
    </div>
  );
}