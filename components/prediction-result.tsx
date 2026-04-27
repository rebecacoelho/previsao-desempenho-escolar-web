"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { PredictionResponse } from "@/lib/types";
import { FIELD_LABELS } from "@/lib/types";
import {
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Info,
} from "lucide-react";

interface PredictionResultProps {
  result: PredictionResponse;
}

export function PredictionResult({ result }: PredictionResultProps) {
  const probability = result.predicted_probability * 100;
  const isHighRisk = result.predicted_label === "risco" || probability >= result.risk_threshold * 100;

  return (
    <div className="space-y-6">
      {/* Card Principal de Risco */}
      <Card
        className={
          isHighRisk
            ? "border-destructive/50 bg-destructive/5"
            : "border-green-500/50 bg-green-500/5"
        }
      >
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              {isHighRisk ? (
                <AlertTriangle className="h-6 w-6 text-destructive" />
              ) : (
                <CheckCircle className="h-6 w-6 text-green-500" />
              )}
              Resultado da Análise
            </CardTitle>
            {result.student_identifier && (
              <Badge variant="outline">ID: {result.student_identifier}</Badge>
            )}
          </div>
          <CardDescription>
            Modelo: {result.model_name} (v{result.model_version})
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Classificação</p>
              <p
                className={`text-2xl font-bold ${
                  isHighRisk ? "text-destructive" : "text-green-600"
                }`}
              >
                {isHighRisk ? "Em Risco" : "Baixo Risco"}
              </p>
            </div>
            <div className="text-center sm:text-right">
              <p className="text-sm text-muted-foreground">
                Risco no Desempenho Escolar (Probabilidade)
              </p>
              <p className="text-3xl font-bold">{probability.toFixed(1)}%</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Limiar de Risco: {(result.risk_threshold * 100).toFixed(0)}%</span>
              <span>{probability.toFixed(1)}%</span>
            </div>
            <Progress
              value={probability}
              className={`h-3 ${isHighRisk ? "[&>div]:bg-destructive" : "[&>div]:bg-green-500"}`}
            />
          </div>
        </CardContent>
      </Card>

      {/* Fatores Contribuintes */}
      {result.top_contributors && result.top_contributors.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Principais Fatores de Influência
            </CardTitle>
            <CardDescription>
              Variáveis que mais contribuíram para esta predição
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {result.top_contributors.map((contributor, index) => {
                const isNegative = contributor.direction === "negative" || contributor.contribution < 0;
                const absContribution = Math.abs(contributor.contribution) * 100;
                
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {isNegative ? (
                          <TrendingDown className="h-4 w-4 text-green-500" />
                        ) : (
                          <TrendingUp className="h-4 w-4 text-destructive" />
                        )}
                        <span className="text-sm font-medium">
                          {FIELD_LABELS[contributor.feature] || contributor.feature}
                        </span>
                      </div>
                      <Badge variant={isNegative ? "outline" : "destructive"}>
                        {isNegative ? "Protege" : "Risco"}
                      </Badge>
                    </div>
                    <Progress
                      value={absContribution}
                      className={`h-2 ${
                        isNegative
                          ? "[&>div]:bg-green-500"
                          : "[&>div]:bg-destructive"
                      }`}
                    />
                    <p className="text-xs text-muted-foreground">
                      Contribuição: {absContribution.toFixed(1)}%
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
