"use client";

import useSWR from "swr";
import { Header } from "@/components/header";
import { MetricsCards } from "@/components/metrics-cards";
import { FeatureImportanceChart } from "@/components/feature-importance-chart";
import { ModelInfo } from "@/components/model-info";
import { DatasetStats } from "@/components/dataset-stats";
import { ConfusionMatrix } from "@/components/confusion-matrix";
import { CorrelationChart } from "@/components/correlation-chart";
import { DistributionCharts } from "@/components/distribution-charts";
import { getModelMetrics } from "@/lib/api";
import { Spinner } from "@/components/ui/spinner";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { data: metrics, error, isLoading, mutate } = useSWR(
    "model-metrics",
    getModelMetrics,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-balance">
            Dashboard de Análise Preditiva
          </h1>
          <p className="mt-2 text-muted-foreground">
            Sistema inteligente de previsão de desempenho escolar utilizando Machine Learning
          </p>
        </div>

        {isLoading && (
          <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
            <Spinner className="h-8 w-8" />
            <p className="text-muted-foreground">Carregando métricas do modelo...</p>
          </div>
        )}

        {error && (
          <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
            <div className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-6 w-6" />
              <span className="font-medium">Erro ao carregar dados</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Não foi possível conectar com a API. O servidor pode estar iniciando.
            </p>
            <Button onClick={() => mutate()} variant="outline" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Tentar novamente
            </Button>
          </div>
        )}

        {metrics && (
          <div className="space-y-8">
            {/* Seção 1: Estatísticas do Dataset */}
            <section>
              <h2 className="mb-4 text-xl font-semibold">Visão Geral do Dataset</h2>
              <DatasetStats metrics={metrics} />
            </section>

            {/* Seção 2: Métricas do Modelo */}
            <section>
              <h2 className="mb-4 text-xl font-semibold">Desempenho do Modelo</h2>
              <MetricsCards metrics={metrics} />
            </section>

            {/* Seção 3: Distribuições */}
            <section>
              <h2 className="mb-4 text-xl font-semibold">Distribuições do Dataset</h2>
              <DistributionCharts metrics={metrics} />
            </section>

            {/* Seção 4: Correlações e Feature Importance */}
            <section>
              <h2 className="mb-4 text-xl font-semibold">Análise de Variáveis</h2>
              <div className="grid gap-8 lg:grid-cols-2">
                <CorrelationChart metrics={metrics} />
                <FeatureImportanceChart data={metrics.global_feature_importance} />
              </div>
            </section>

            {/* Seção 5: Matriz de Confusão e Informações do Modelo */}
            <section>
              <h2 className="mb-4 text-xl font-semibold">Detalhes do Modelo</h2>
              <div className="grid gap-8 lg:grid-cols-2">
                <ConfusionMatrix metrics={metrics} type="test" />
                <ModelInfo metrics={metrics} />
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
