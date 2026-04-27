# Grokers — Sistema de Previsão de Desempenho Escolar

Sistema web inteligente que utiliza Machine Learning para identificar alunos em risco de baixo desempenho ou evasão escolar. O frontend consome uma API REST de análise preditiva e apresenta os resultados de forma visual e interativa.

---

## Visão Geral

O sistema possui duas telas principais:

- **Dashboard (`/`)** — exibe métricas do modelo de ML, estatísticas do dataset, distribuições, correlações, importância das features e matriz de confusão.
- **Predição Individual (`/predicao`)** — formulário com dados socioeconômicos e acadêmicos do aluno. Após o envio, retorna a classificação de risco, probabilidade e os principais fatores que influenciaram a predição.

---

## Tecnologias Principais

### Framework e Linguagem

| Tecnologia | Versão | Uso |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16.2.4 | Framework React com App Router, rotas de API (proxy), SSR/CSR |
| [React](https://react.dev/) | 19 | Biblioteca de UI |
| [TypeScript](https://www.typescriptlang.org/) | 5.7.3 | Tipagem estática em todo o projeto |

### Estilização

| Tecnologia | Versão | Uso |
|---|---|---|
| [Tailwind CSS](https://tailwindcss.com/) | 4 | Estilização utility-first |
| [Radix UI](https://www.radix-ui.com/) | Múltiplas | Componentes acessíveis (Select, Dialog, Tabs, Progress, etc.) |
| [class-variance-authority](https://cva.style/) | ^0.7.1 | Variantes de componentes (padrão shadcn/ui) |
| [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | — | Composição condicional de classes CSS |
| [Lucide React](https://lucide.dev/) | ^0.564.0 | Ícones SVG |
| [tw-animate-css](https://github.com/Wombosvideo/tw-animate-css) | 1.3.3 | Animações via Tailwind |

### Gerenciamento de Dados e Formulários

| Tecnologia | Versão | Uso |
|---|---|---|
| [SWR](https://swr.vercel.app/) | ^2.4.1 | Cache, revalidação e fetching declarativo de dados da API |
| [React Hook Form](https://react-hook-form.com/) | ^7.54.1 | Gerenciamento de estado de formulários |
| [Zod](https://zod.dev/) | ^3.24.1 | Validação de schemas TypeScript-first |
| [@hookform/resolvers](https://github.com/react-hook-form/resolvers) | ^3.9.1 | Integração entre React Hook Form e Zod |

### Visualização de Dados

| Tecnologia | Versão | Uso |
|---|---|---|
| [Recharts](https://recharts.org/) | 2.15.0 | Gráficos (barras, dispersão, distribuições, feature importance) |

### Utilitários

| Tecnologia | Versão | Uso |
|---|---|---|
| [PapaParse](https://www.papaparse.com/) | ^5.5.3 | Parsing de arquivos CSV para predição em lote |
| [React Dropzone](https://react-dropzone.js.org/) | ^15.0.0 | Upload de arquivos drag-and-drop |
| [Sonner](https://sonner.emilkowal.ski/) | ^1.7.1 | Notificações toast |
| [next-themes](https://github.com/pacocoursey/next-themes) | ^0.4.6 | Suporte a tema claro/escuro |
| [date-fns](https://date-fns.org/) | 4.1.0 | Manipulação de datas |
| [@vercel/analytics](https://vercel.com/analytics) | 1.6.1 | Analytics de uso em produção |

---

## Estrutura do Projeto

```
├── app/
│   ├── layout.tsx                  # Layout raiz (fonte, metadata, analytics)
│   ├── page.tsx                    # Dashboard de métricas do modelo
│   ├── predicao/
│   │   └── page.tsx                # Página de predição individual
│   └── api/                        # Rotas de API (proxy para o backend)
│       ├── predictions/
│       │   └── route.ts            # POST /api/predictions/
│       └── model/
│           ├── metrics/
│           │   └── route.ts        # GET /api/model/metrics/
│           └── sample/
│               └── route.ts        # GET /api/model/sample/
├── components/
│   ├── header.tsx                  # Cabeçalho de navegação
│   ├── student-form.tsx            # Formulário de dados do aluno
│   ├── prediction-result.tsx       # Exibição do resultado da predição
│   ├── metrics-cards.tsx           # Cards de métricas do modelo (F1, AUC, etc.)
│   ├── feature-importance-chart.tsx# Gráfico de importância das variáveis
│   ├── confusion-matrix.tsx        # Matriz de confusão
│   ├── correlation-chart.tsx       # Gráfico de correlações
│   ├── distribution-charts.tsx     # Distribuições do dataset
│   ├── dataset-stats.tsx           # Estatísticas gerais do dataset
│   ├── model-info.tsx              # Informações sobre o modelo treinado
│   └── ui/                         # Componentes base (shadcn/ui)
└── lib/
    ├── api.ts                      # Funções de chamada à API
    ├── types.ts                    # Tipos TypeScript e constantes de formulário
    └── utils.ts                    # Utilitários gerais
```

---

## Backend e Chamadas de API

### Servidor

O backend é uma API REST hospedada no [Render](https://render.com/):

```
https://analise-preditiva-de-evasao-escolar.onrender.com/api
```

> **Proxy local:** Para evitar problemas de CORS, todas as chamadas do frontend são feitas para rotas de API internas do Next.js (`/api/*`), que repassam as requisições ao servidor externo.

---

### Endpoints

#### `GET /api/model/metrics/`

Retorna as métricas completas do modelo treinado.

**Resposta:**
```json
{
  "version": "string",
  "selection_policy": "string",
  "selected_model_name": "string",
  "dataset": {},
  "split_sizes": { "train": 0, "val": 0, "test": 0 },
  "validation_metrics": {
    "<model_name>": {
      "f1": 0.0,
      "recall": 0.0,
      "precision": 0.0,
      "roc_auc": 0.0,
      "confusion_matrix": [[0, 0], [0, 0]],
      "classification_report": {}
    }
  },
  "test_metrics": { ... },
  "global_feature_importance": [
    { "feature": "string", "importance": 0.0 }
  ]
}
```

---

#### `GET /api/model/sample/`

Retorna um exemplo de payload com os campos esperados pelo modelo.

**Resposta:**
```json
{
  "sample": { ...StudentInput },
  "expected_fields": ["school", "sex", "age", "..."]
}
```

---

#### `POST /api/predictions/`

Realiza a predição de risco para um aluno individual.

**Body:**
```json
{
  "student": {
    "school": 0,
    "sex": 0,
    "age": 16,
    "address": 1,
    "famsize": 1,
    "Pstatus": 0,
    "Medu": 2,
    "Fedu": 2,
    "traveltime": 1,
    "studytime": 2,
    "failures": 0,
    "schoolsup": 0,
    "paid": 0,
    "activities": 0,
    "higher": 1,
    "internet": 1,
    "famrel": 4,
    "freetime": 3,
    "goout": 3,
    "Dalc": 1,
    "Walc": 1,
    "health": 3,
    "absences": 0,
    "subject": 0,
    "media_parcial": 10,
    "tendencia_notas": 0,
    "Mjob_health": 0,
    "Mjob_other": 1,
    "Mjob_services": 0,
    "Mjob_teacher": 0,
    "Fjob_health": 0,
    "Fjob_other": 1,
    "Fjob_services": 0,
    "Fjob_teacher": 0,
    "guardian_mother": 1,
    "guardian_other": 0
  }
}
```

**Resposta:**
```json
{
  "student_identifier": "A-001",
  "predicted_label": "risco",
  "predicted_probability": 0.82,
  "risk_threshold": 0.5,
  "model_version": "string",
  "model_name": "string",
  "top_contributors": [
    {
      "feature": "media_parcial",
      "contribution": -0.35,
      "direction": "negative"
    }
  ]
}
```

> **Nota:** O campo `student_identifier` é opcional e gerenciado exclusivamente pelo frontend — ele é removido antes de enviar ao backend e reinserido na resposta para rastreabilidade.

---

#### `POST /api/predictions/batch/`

Realiza predições em lote para múltiplos alunos (via JSON ou arquivo CSV).

**Body:**
```json
{
  "students": [ ...StudentInput[] ]
}
```

**Resposta:**
```json
{
  "model_version": "string",
  "model_name": "string",
  "predictions": [ ...PredictionResponse[] ],
  "global_feature_importance": [
    { "feature": "string", "importance": 0.0 }
  ]
}
```

---

## Variáveis de Entrada do Modelo

| Campo | Tipo | Descrição |
|---|---|---|
| `school` | 0/1 | Escola: GP (0) ou MS (1) |
| `sex` | 0/1 | Sexo: Feminino (0) ou Masculino (1) |
| `age` | 15–22 | Idade do aluno |
| `address` | 0/1 | Rural (0) ou Urbano (1) |
| `famsize` | 0/1 | Família: até 3 pessoas (0) ou mais de 3 (1) |
| `Pstatus` | 0/1 | Pais: juntos (0) ou separados (1) |
| `Medu` / `Fedu` | 0–4 | Nível de escolaridade da mãe / pai |
| `traveltime` | 1–4 | Tempo de deslocamento até a escola |
| `studytime` | 1–4 | Horas de estudo semanais |
| `failures` | 0–3 | Número de reprovações anteriores |
| `schoolsup` | 0/1 | Suporte escolar extra |
| `paid` | 0/1 | Aulas particulares pagas |
| `activities` | 0/1 | Atividades extracurriculares |
| `higher` | 0/1 | Deseja cursar ensino superior |
| `internet` | 0/1 | Acesso à internet em casa |
| `famrel` | 1–5 | Qualidade das relações familiares |
| `freetime` | 1–5 | Tempo livre após a escola |
| `goout` | 1–5 | Frequência de saídas com amigos |
| `Dalc` / `Walc` | 1–5 | Consumo de álcool em dias úteis / fins de semana |
| `health` | 1–5 | Estado de saúde atual |
| `absences` | 0–93 | Número de faltas escolares |
| `subject` | 0/1 | Disciplina: Matemática (0) ou Português (1) |
| `media_parcial` | 0–20 | Média parcial das notas |
| `tendencia_notas` | -1/0/1 | Tendência: decrescente / estável / crescente |
| `Mjob_*` / `Fjob_*` | 0/1 | Ocupação da mãe / pai (one-hot encoding) |
| `guardian_mother` / `guardian_other` | 0/1 | Responsável pelo aluno |

---

## Como Executar

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

### Build para Produção

```bash
npm run build
npm start
```

---

## Dataset

O modelo foi treinado com o **Student Performance Dataset** (UCI Machine Learning Repository), contendo dados de alunos de duas escolas secundárias de Portugal, nas disciplinas de Matemática e Português.
