"use client";

import AreaChart, { Area } from "@/components/charts/area-chart";
import Grid from "@/components/charts/grid";
import XAxis from "@/components/charts/x-axis";

export default function CalculatorChart({
  data,
  revealSignature,
}: {
  data: { date: Date; horas: number }[];
  revealSignature: string;
}) {
  return (
    <AreaChart
      data={data}
      xDataKey="date"
      aspectRatio="16 / 7"
      margin={{ top: 16, right: 8, bottom: 28, left: 34 }}
      revealSignature={revealSignature}
    >
      <Grid />
      <XAxis numTicks={4} />
      <Area
        dataKey="horas"
        stroke="var(--blue)"
        fill="var(--blue)"
        fillOpacity={0.16}
        strokeWidth={2.2}
      />
    </AreaChart>
  );
}
