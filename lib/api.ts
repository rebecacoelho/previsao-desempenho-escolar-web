import type {
  ModelMetrics,
  SamplePayload,
  PredictionRequest,
  PredictionResponse,
  BatchPredictionRequest,
  BatchPredictionResponse,
} from "./types";

// Usa rotas de API locais para evitar problemas de CORS
async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`/api${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || errorData.detail || `Erro na requisição: ${response.status}`);
  }

  return response.json();
}

export async function getModelMetrics(): Promise<ModelMetrics> {
  return fetchAPI<ModelMetrics>("/model/metrics/");
}

export async function getModelSample(): Promise<SamplePayload> {
  return fetchAPI<SamplePayload>("/model/sample/");
}

export async function predictStudent(
  request: PredictionRequest
): Promise<PredictionResponse> {
  return fetchAPI<PredictionResponse>("/predictions/", {
    method: "POST",
    body: JSON.stringify(request),
  });
}

export async function predictBatch(
  request: BatchPredictionRequest
): Promise<BatchPredictionResponse> {
  return fetchAPI<BatchPredictionResponse>("/predictions/batch/", {
    method: "POST",
    body: JSON.stringify(request),
  });
}
