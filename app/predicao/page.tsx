"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { StudentForm } from "@/components/student-form";
import { PredictionResult } from "@/components/prediction-result";
import { predictStudent } from "@/lib/api";
import type { StudentInput, PredictionResponse } from "@/lib/types";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PredicaoPage() {
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (student: StudentInput) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await predictStudent({ student });
      setResult(response);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erro ao realizar predição. Tente novamente."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewPrediction = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-balance">
            Predição Individual
          </h1>
          <p className="mt-2 text-muted-foreground">
            Preencha os dados do aluno para realizar a análise preditiva de desempenho escolar
          </p>
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {result ? (
          <div className="space-y-6">
            <Button
              variant="outline"
              onClick={handleNewPrediction}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Nova Predição
            </Button>
            <PredictionResult result={result} />
          </div>
        ) : (
          <StudentForm onSubmit={handleSubmit} isLoading={isLoading} />
        )}
      </main>
    </div>
  );
}
