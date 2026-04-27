"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { PieTooltip } from "./custom-tooltip";
import type { ModelMetrics } from "@/lib/types";

interface DistributionChartsProps {
  metrics: ModelMetrics;
}

export function DistributionCharts({ metrics }: DistributionChartsProps) {
  const dataset = metrics.dataset;
  
  const subjectDist = dataset.subject_distribution as Record<string, number>;
  const schoolDist = dataset.school_distribution as Record<string, number>;
  const targetDist = dataset.target_distribution as Record<string, number>;

  const subjectData = [
    { name: "Português", value: subjectDist?.por || 0, color: "hsl(221.2 83.2% 53.3%)" },
    { name: "Matemática", value: subjectDist?.math || 0, color: "hsl(262.1 83.3% 57.8%)" },
  ];

  const schoolData = [
    { name: "GP (Gabriel Pereira)", value: schoolDist?.GP || 0, color: "hsl(24.6 95% 53.1%)" },
    { name: "MS (Mousinho Silveira)", value: schoolDist?.MS || 0, color: "hsl(173.4 80.4% 40%)" },
  ];

  const targetData = [
    { name: "Aprovados", value: targetDist?.["0"] || 0, color: "hsl(142.1 76.2% 36.3%)" },
    { name: "Em Risco", value: targetDist?.["1"] || 0, color: "hsl(0 84.2% 60.2%)" },
  ];

  const g3Mean = (dataset.g3_mean as number)?.toFixed(2) || "N/A";
  const g3Std = (dataset.g3_std as number)?.toFixed(2) || "N/A";
  const engineeredMeans = dataset.engineered_feature_means as Record<string, number>;

  const renderCustomLegend = (data: Array<{ name: string; value: number; color: string }>) => {
    const total = data.reduce((acc, item) => acc + item.value, 0);
    return (
      <div className="flex flex-col gap-2 mt-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-muted-foreground">{item.name}</span>
            </div>
            <span className="font-semibold">
              {item.value.toLocaleString("pt-BR")} ({((item.value / total) * 100).toFixed(1)}%)
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {/* Distribuição de Classes */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Distribuição de Classes</CardTitle>
          <CardDescription>Alunos em risco vs aprovados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={targetData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {targetData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {renderCustomLegend(targetData)}
        </CardContent>
      </Card>

      {/* Distribuição por Disciplina */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Por Disciplina</CardTitle>
          <CardDescription>Português vs Matemática</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={subjectData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {subjectData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {renderCustomLegend(subjectData)}
        </CardContent>
      </Card>

      {/* Distribuição por Escola */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Por Escola</CardTitle>
          <CardDescription>Distribuição entre escolas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={schoolData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {schoolData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {renderCustomLegend(schoolData)}
        </CardContent>
      </Card>

      {/* Estatísticas da Nota Final */}
      <Card className="md:col-span-2 lg:col-span-3">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Estatísticas da Nota Final (G3)</CardTitle>
          <CardDescription>Média, desvio padrão e features engenheiradas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg bg-muted p-4 text-center">
              <p className="text-sm text-muted-foreground">Média G3</p>
              <p className="text-2xl font-bold">{g3Mean}</p>
            </div>
            <div className="rounded-lg bg-muted p-4 text-center">
              <p className="text-sm text-muted-foreground">Desvio Padrão</p>
              <p className="text-2xl font-bold">{g3Std}</p>
            </div>
            <div className="rounded-lg bg-muted p-4 text-center">
              <p className="text-sm text-muted-foreground">Média Parcial (G1+G2)/2</p>
              <p className="text-2xl font-bold">{engineeredMeans?.media_parcial?.toFixed(2) || "N/A"}</p>
            </div>
            <div className="rounded-lg bg-muted p-4 text-center">
              <p className="text-sm text-muted-foreground">Tendência de Notas (G2-G1)</p>
              <p className="text-2xl font-bold">{engineeredMeans?.tendencia_notas?.toFixed(4) || "N/A"}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
