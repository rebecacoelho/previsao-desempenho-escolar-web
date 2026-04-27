"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Percent, TrendingUp, Database } from "lucide-react";
import type { ModelMetrics } from "@/lib/types";

interface MetricsCardsProps {
  metrics: ModelMetrics;
}

export function MetricsCards({ metrics }: MetricsCardsProps) {
  // As métricas de teste estão dentro do nome do modelo selecionado
  const modelName = metrics.selected_model_name || "logistic_regression";
  const testMetricsObj = metrics.test_metrics || {};
  const modelMetrics = testMetricsObj[modelName] || {};
  
  // Calcula acurácia a partir do classification_report se disponível
  const accuracy = modelMetrics.classification_report?.accuracy || 0;
  
  const cards = [
    {
      title: "Acurácia",
      value: `${(accuracy * 100).toFixed(1)}%`,
      description: "Taxa de acerto geral do modelo",
      icon: Target,
    },
    {
      title: "Precisão",
      value: `${((modelMetrics.precision || 0) * 100).toFixed(1)}%`,
      description: "Proporção de predições positivas corretas",
      icon: Percent,
    },
    {
      title: "Recall",
      value: `${((modelMetrics.recall || 0) * 100).toFixed(1)}%`,
      description: "Taxa de detecção de casos de risco",
      icon: TrendingUp,
    },
    {
      title: "F1-Score",
      value: `${((modelMetrics.f1 || 0) * 100).toFixed(1)}%`,
      description: "Média harmônica entre precisão e recall",
      icon: Database,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground">{card.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
