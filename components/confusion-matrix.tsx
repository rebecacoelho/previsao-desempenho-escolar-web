"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ModelMetrics } from "@/lib/types";

interface ConfusionMatrixProps {
  metrics: ModelMetrics;
  type?: "test" | "validation";
}

export function ConfusionMatrix({ metrics, type = "test" }: ConfusionMatrixProps) {
  const modelName = metrics.selected_model_name || "logistic_regression";
  const metricsData = type === "test" ? metrics.test_metrics : metrics.validation_metrics;
  const modelMetrics = metricsData?.[modelName];
  const matrix = modelMetrics?.confusion_matrix;

  if (!matrix) return null;

  const tn = matrix[0][0]; // True Negative
  const fp = matrix[0][1]; // False Positive
  const fn = matrix[1][0]; // False Negative
  const tp = matrix[1][1]; // True Positive

  const total = tn + fp + fn + tp;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Matriz de Confusão</CardTitle>
        <CardDescription>
          {type === "test" ? "Dados de Teste" : "Dados de Validação"} - {total} amostras
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center">
          <div className="mb-2 text-sm font-medium text-muted-foreground">
            Valor Previsto
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-full -rotate-180 items-center [writing-mode:vertical-lr]">
              <span className="text-sm font-medium text-muted-foreground">
                Valor Real
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {/* Header */}
              <div />
              <div className="flex h-10 items-center justify-center rounded-t-md bg-emerald-100 px-4 text-xs font-medium text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                Aprovado
              </div>
              <div className="flex h-10 items-center justify-center rounded-t-md bg-red-100 px-4 text-xs font-medium text-red-800 dark:bg-red-900/30 dark:text-red-400">
                Risco
              </div>

              {/* Row 1: Real = Aprovado */}
              <div className="flex h-16 w-20 items-center justify-center rounded-l-md bg-emerald-100 text-xs font-medium text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                Aprovado
              </div>
              <div className="flex h-16 w-20 flex-col items-center justify-center bg-emerald-500/20 dark:bg-emerald-500/30">
                <span className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
                  {tn}
                </span>
                <span className="text-xs text-emerald-600 dark:text-emerald-500">
                  VN
                </span>
              </div>
              <div className="flex h-16 w-20 flex-col items-center justify-center bg-red-500/10 dark:bg-red-500/20">
                <span className="text-xl font-bold text-red-600 dark:text-red-400">
                  {fp}
                </span>
                <span className="text-xs text-red-500 dark:text-red-500">
                  FP
                </span>
              </div>

              {/* Row 2: Real = Risco */}
              <div className="flex h-16 w-20 items-center justify-center rounded-bl-md bg-red-100 text-xs font-medium text-red-800 dark:bg-red-900/30 dark:text-red-400">
                Risco
              </div>
              <div className="flex h-16 w-20 flex-col items-center justify-center bg-amber-500/10 dark:bg-amber-500/20">
                <span className="text-xl font-bold text-amber-600 dark:text-amber-400">
                  {fn}
                </span>
                <span className="text-xs text-amber-500 dark:text-amber-500">
                  FN
                </span>
              </div>
              <div className="flex h-16 w-20 flex-col items-center justify-center rounded-br-md bg-emerald-500/20 dark:bg-emerald-500/30">
                <span className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
                  {tp}
                </span>
                <span className="text-xs text-emerald-600 dark:text-emerald-500">
                  VP
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="font-medium">VN:</span> Verdadeiro Negativo
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium">FP:</span> Falso Positivo
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium">FN:</span> Falso Negativo
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium">VP:</span> Verdadeiro Positivo
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
