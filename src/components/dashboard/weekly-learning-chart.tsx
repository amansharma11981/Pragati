"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useIsClient } from "@/hooks/use-is-client";

export interface WeeklyStudyPoint {
  day: string;
  minutes: number;
  target: number;
  lectures: number;
}

export function WeeklyLearningChart({ data }: { data: WeeklyStudyPoint[] }) {
  const isClient = useIsClient();

  if (!isClient) {
    return <div className="h-64 w-full animate-pulse rounded-lg bg-muted/60" />;
  }

  return (
    <div className="h-64 w-full" aria-label="Weekly learning minutes chart">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
            axisLine={false}
            tickLine={false}
            unit="m"
          />
          <Tooltip
            cursor={{ fill: "var(--muted)", opacity: 0.4 }}
            contentStyle={{
              backgroundColor: "var(--card)",
              borderColor: "var(--border)",
              borderRadius: "8px",
              fontSize: "12px",
              color: "var(--foreground)",
            }}
          />
          <ReferenceLine
            y={90}
            stroke="var(--success)"
            strokeDasharray="4 4"
            strokeWidth={1.5}
          />
          <Bar
            dataKey="minutes"
            name="Study minutes"
            fill="var(--primary)"
            radius={[6, 6, 0, 0]}
            maxBarSize={36}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
