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
} from "recharts";
import { CustomTooltip } from "./custom-tooltip";
import type { FeatureImportance } from "@/lib/types";
import { FIELD_LABELS } from "@/lib/types";

interface FeatureImportanceChartProps {
  data: FeatureImportance[];
  title?: string;
  description?: string;
}

export function FeatureImportanceChart({
  data,
  title = "Importância das Variáveis",
  description = "Variáveis que mais influenciam a predição do modelo",
}: FeatureImportanceChartProps) {
  const chartData = data
    .slice(0, 10)
    .map((item) => ({
      feature: FIELD_LABELS[item.feature] || item.feature,
      importance: Number((item.importance * 100).toFixed(2)),
      originalFeature: item.feature,
    }))
    .sort((a, b) => b.importance - a.importance);

  const colors = [
    "hsl(var(--chart-1))",
    "hsl(var(--chart-2))",
    "hsl(var(--chart-3))",
    "hsl(var(--chart-4))",
    "hsl(var(--chart-5))",
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 120, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
              <XAxis 
                type="number" 
                domain={[0, 'auto']}
                tickFormatter={(value) => `${value}%`}
              />
              <YAxis 
                type="category" 
                dataKey="feature" 
                width={110}
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                content={
                  <CustomTooltip
                    formatter={(value) => `${value}% de importância`}
                    labelFormatter={(_, payload) => payload.feature as string}
                  />
                }
              />
              <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                {chartData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={colors[index % colors.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
