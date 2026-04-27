"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ModelMetrics } from "@/lib/types";
import { Brain, Database, Settings2 } from "lucide-react";

interface ModelInfoProps {
  metrics: ModelMetrics;
}

export function ModelInfo({ metrics }: ModelInfoProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          Informações do Modelo
        </CardTitle>
        <CardDescription>
          Detalhes técnicos do modelo de Machine Learning em uso
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="text-sm">
            Versão: {metrics.version}
          </Badge>
          <Badge variant="outline" className="text-sm">
            {metrics.selected_model_name}
          </Badge>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="mb-2 flex items-center gap-2 text-sm font-medium">
              <Database className="h-4 w-4" />
              Divisão dos Dados
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(metrics.split_sizes).map(([key, value]) => (
                <div key={key} className="rounded-lg bg-muted p-3 text-center">
                  <p className="text-xs text-muted-foreground capitalize">{key}</p>
                  <p className="text-lg font-semibold">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-2 flex items-center gap-2 text-sm font-medium">
              <Settings2 className="h-4 w-4" />
              Política de Seleção
            </h4>
            <p className="text-sm text-muted-foreground">
              {metrics.selection_policy}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
