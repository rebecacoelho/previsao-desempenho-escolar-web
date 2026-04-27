import { NextRequest } from "next/server";

const API_BASE_URL = "https://analise-preditiva-de-evasao-escolar.onrender.com/api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Remove student_identifier se existir pois a API não aceita esse campo
    const studentIdentifier = body.student?.student_identifier;
    if (body.student) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { student_identifier, ...cleanStudent } = body.student;
      body.student = cleanStudent;
    }
    
    console.log("[v0] Sending prediction request:", JSON.stringify(body, null, 2));

    const response = await fetch(`${API_BASE_URL}/predictions/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    
    const responseText = await response.text();
    console.log("[v0] API Response status:", response.status);
    console.log("[v0] API Response body:", responseText.substring(0, 500));

    if (!response.ok) {
      // Tenta parsear como JSON
      let errorMessage = `Erro na requisição: ${response.status}`;
      try {
        const errorData = JSON.parse(responseText);
        if (errorData.detail) {
          errorMessage = errorData.detail;
        } else if (errorData.student) {
          errorMessage = `Erro de validação: ${JSON.stringify(errorData)}`;
        }
      } catch {
        // Se a resposta contém "OperationalError", é um erro do servidor
        if (responseText.includes("OperationalError")) {
          errorMessage = "Erro interno no servidor da API. O banco de dados pode estar indisponível. Tente novamente em alguns segundos.";
        }
      }
      
      return Response.json(
        { error: errorMessage },
        { status: response.status }
      );
    }

    const data = JSON.parse(responseText);
    // Retorna o student_identifier se foi fornecido
    if (studentIdentifier) {
      data.student_identifier = studentIdentifier;
    }
    return Response.json(data);
  } catch (error) {
    console.error("[v0] Error creating prediction:", error);
    return Response.json(
      { error: "Erro ao conectar com a API externa" },
      { status: 500 }
    );
  }
}
