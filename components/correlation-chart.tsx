"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";
import { CustomTooltip } from "./custom-tooltip";
import type { ModelMetrics } from "@/lib/types";
import { FIELD_LABELS } from "@/lib/types";

interface CorrelationChartProps {
  metrics: ModelMetrics;
}

export function CorrelationChart({ metrics }: CorrelationChartProps) {
  const correlations = metrics.dataset.top_numeric_correlations as Array<{
    feature: string;
    corr_with_g3: number;
  }>;

  if (!correlations) return null;

  const chartData = correlations.map((item) => ({
    feature: FIELD_LABELS[item.feature] || item.feature,
    correlation: Number((item.corr_with_g3 * 100).toFixed(1)),
    isPositive: item.corr_with_g3 >= 0,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Correlações com a Nota Final (G3)</CardTitle>
        <CardDescription>
          Variáveis mais correlacionadas com o desempenho do aluno
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 120, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
              <XAxis
                type="number"
                domain={[-100, 100]}
                tickFormatter={(value) => `${value}%`}
              />
              <YAxis
                type="category"
                dataKey="feature"
                width={110}
                tick={{ fontSize: 12 }}
              />
              <ReferenceLine x={0} stroke="hsl(var(--border))" />
              <Tooltip
                content={
                  <CustomTooltip
                    formatter={(value, _, payload) => {
                      const sign = value > 0 ? "+" : "";
                      const type = value > 0 ? "positiva" : "negativa";
                      return `${sign}${value}% correlação ${type}`;
                    }}
                    labelFormatter={(_, payload) => payload.feature as string}
                  />
                }
              />
              <Bar dataKey="correlation" radius={4}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.isPositive ? "hsl(var(--chart-1))" : "hsl(var(--chart-3))"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded" style={{ backgroundColor: "hsl(var(--chart-1))" }} />
            Correlação Positiva
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded" style={{ backgroundColor: "hsl(var(--chart-3))" }} />
            Correlação Negativa
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
