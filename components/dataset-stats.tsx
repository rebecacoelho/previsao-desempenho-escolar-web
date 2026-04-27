"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, Columns, AlertTriangle, GraduationCap } from "lucide-react";
import type { ModelMetrics } from "@/lib/types";

interface DatasetStatsProps {
  metrics: ModelMetrics;
}

export function DatasetStats({ metrics }: DatasetStatsProps) {
  const dataset = metrics.dataset;
  const riskRate = ((dataset.risk_rate as number) * 100).toFixed(1);
  const rows = dataset.rows as number;
  const columns = dataset.columns as number;
  const targetDist = dataset.target_distribution as Record<string, number>;
  const atRisk = targetDist?.["1"] || 0;
  const notAtRisk = targetDist?.["0"] || 0;

  const stats = [
    {
      title: "Total de Registros",
      value: rows.toLocaleString("pt-BR"),
      description: "Alunos no dataset",
      icon: Users,
      color: "text-blue-500",
    },
    {
      title: "Variáveis",
      value: columns,
      description: "Features analisadas",
      icon: Columns,
      color: "text-emerald-500",
    },
    {
      title: "Taxa de Risco",
      value: `${riskRate}%`,
      description: `${atRisk} alunos em risco`,
      icon: AlertTriangle,
      color: "text-amber-500",
    },
    {
      title: "Aprovados",
      value: notAtRisk.toLocaleString("pt-BR"),
      description: `${(100 - parseFloat(riskRate)).toFixed(1)}% do total`,
      icon: GraduationCap,
      color: "text-emerald-500",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <Icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
