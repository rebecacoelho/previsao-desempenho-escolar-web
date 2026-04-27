const API_BASE_URL = "https://analise-preditiva-de-evasao-escolar.onrender.com/api";

export async function GET() {
  try {
    const response = await fetch(`${API_BASE_URL}/model/metrics/`, {
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return Response.json(
        { error: errorData.detail || `Erro na requisição: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    console.error("[v0] Error fetching metrics:", error);
    return Response.json(
      { error: "Erro ao conectar com a API externa" },
      { status: 500 }
    );
  }
}
