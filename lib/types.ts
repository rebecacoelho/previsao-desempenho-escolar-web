// Tipos para a API de Previsão de Desempenho Escolar

export interface StudentInput {
  school: number; // 0 = GP, 1 = MS
  sex: number; // 0 = F, 1 = M
  age: number;
  address: number; // 0 = Rural, 1 = Urbano
  famsize: number; // 0 = LE3 (<=3), 1 = GT3 (>3)
  Pstatus: number; // 0 = Together, 1 = Apart
  Medu: number; // 0-4 (nível educação mãe)
  Fedu: number; // 0-4 (nível educação pai)
  traveltime: number; // 1-4 (tempo de viagem)
  studytime: number; // 1-4 (tempo de estudo)
  failures: number; // 0-4 (reprovações anteriores)
  schoolsup: number; // 0 = não, 1 = sim (suporte escolar extra)
  paid: number; // 0 = não, 1 = sim (aulas pagas extras)
  activities: number; // 0 = não, 1 = sim (atividades extracurriculares)
  higher: number; // 0 = não, 1 = sim (quer ensino superior)
  internet: number; // 0 = não, 1 = sim (acesso à internet)
  famrel: number; // 1-5 (qualidade relações familiares)
  freetime: number; // 1-5 (tempo livre)
  goout: number; // 1-5 (sair com amigos)
  Dalc: number; // 1-5 (consumo álcool dias úteis)
  Walc: number; // 1-5 (consumo álcool fim de semana)
  health: number; // 1-5 (estado de saúde)
  absences: number; // 0-93 (número de faltas)
  subject: number; // 0 = Matemática, 1 = Português
  media_parcial: number; // média parcial
  tendencia_notas: number; // -1, 0, 1 (tendência das notas)
  Mjob_health: number; // 0/1 (trabalho da mãe = saúde)
  Mjob_other: number; // 0/1 (trabalho da mãe = outro)
  Mjob_services: number; // 0/1 (trabalho da mãe = serviços)
  Mjob_teacher: number; // 0/1 (trabalho da mãe = professora)
  Fjob_health: number; // 0/1 (trabalho do pai = saúde)
  Fjob_other: number; // 0/1 (trabalho do pai = outro)
  Fjob_services: number; // 0/1 (trabalho do pai = serviços)
  Fjob_teacher: number; // 0/1 (trabalho do pai = professor)
  guardian_mother: number; // 0/1 (responsável = mãe)
  guardian_other: number; // 0/1 (responsável = outro)
  student_identifier?: string;
}

export interface PredictionRequest {
  student: StudentInput;
}

export interface TopContributor {
  feature: string;
  contribution: number;
  direction: string;
}

export interface PredictionResponse {
  student_identifier: string;
  predicted_label: string;
  predicted_probability: number;
  risk_threshold: number;
  model_version: string;
  model_name: string;
  top_contributors: TopContributor[];
}

export interface BatchPredictionRequest {
  students: StudentInput[];
  file?: string;
}

export interface BatchPredictionResponse {
  model_version: string;
  model_name: string;
  predictions: PredictionResponse[];
  global_feature_importance: FeatureImportance[];
}

export interface FeatureImportance {
  feature: string;
  importance: number;
}

export interface ClassificationReport {
  [key: string]: {
    precision?: number;
    recall?: number;
    "f1-score"?: number;
    support?: number;
  } | number;
  accuracy?: number;
}

export interface ModelTestMetrics {
  f1: number;
  recall: number;
  precision: number;
  roc_auc: number;
  confusion_matrix: number[][];
  classification_report: ClassificationReport;
}

export interface ModelMetrics {
  version: string;
  selection_policy: string;
  selected_model_name: string;
  dataset: Record<string, unknown>;
  split_sizes: Record<string, number>;
  validation_metrics: Record<string, ModelTestMetrics>;
  test_metrics: Record<string, ModelTestMetrics>;
  global_feature_importance: FeatureImportance[];
}

export interface SamplePayload {
  sample: StudentInput;
  expected_fields: string[];
}

// Labels e mapeamentos para o formulário
export const FIELD_LABELS: Record<string, string> = {
  school: "Escola",
  sex: "Sexo",
  age: "Idade",
  address: "Endereço",
  famsize: "Tamanho da Família",
  Pstatus: "Status dos Pais",
  Medu: "Educação da Mãe",
  Fedu: "Educação do Pai",
  traveltime: "Tempo de Viagem",
  studytime: "Tempo de Estudo",
  failures: "Reprovações",
  schoolsup: "Suporte Escolar Extra",
  paid: "Aulas Extras Pagas",
  activities: "Atividades Extracurriculares",
  higher: "Deseja Ensino Superior",
  internet: "Acesso à Internet",
  famrel: "Relações Familiares",
  freetime: "Tempo Livre",
  goout: "Sair com Amigos",
  Dalc: "Consumo de Álcool (Dias Úteis)",
  Walc: "Consumo de Álcool (Fim de Semana)",
  health: "Estado de Saúde",
  absences: "Número de Faltas",
  subject: "Disciplina",
  media_parcial: "Média Parcial",
  tendencia_notas: "Tendência das Notas",
  Mjob_health: "Mãe - Trabalho em Saúde",
  Mjob_other: "Mãe - Outro Trabalho",
  Mjob_services: "Mãe - Serviços",
  Mjob_teacher: "Mãe - Professora",
  Fjob_health: "Pai - Trabalho em Saúde",
  Fjob_other: "Pai - Outro Trabalho",
  Fjob_services: "Pai - Serviços",
  Fjob_teacher: "Pai - Professor",
  guardian_mother: "Responsável - Mãe",
  guardian_other: "Responsável - Outro",
  student_identifier: "Identificador do Aluno",
};

export const FIELD_OPTIONS: Record<string, { value: number; label: string }[]> = {
  school: [
    { value: 0, label: "Gabriel Pereira (GP)" },
    { value: 1, label: "Mousinho da Silveira (MS)" },
  ],
  sex: [
    { value: 0, label: "Feminino" },
    { value: 1, label: "Masculino" },
  ],
  address: [
    { value: 0, label: "Rural" },
    { value: 1, label: "Urbano" },
  ],
  famsize: [
    { value: 0, label: "Até 3 pessoas" },
    { value: 1, label: "Mais de 3 pessoas" },
  ],
  Pstatus: [
    { value: 0, label: "Juntos" },
    { value: 1, label: "Separados" },
  ],
  Medu: [
    { value: 0, label: "Nenhuma" },
    { value: 1, label: "Primário (4º ano)" },
    { value: 2, label: "5º ao 9º ano" },
    { value: 3, label: "Ensino Médio" },
    { value: 4, label: "Ensino Superior" },
  ],
  Fedu: [
    { value: 0, label: "Nenhuma" },
    { value: 1, label: "Primário (4º ano)" },
    { value: 2, label: "5º ao 9º ano" },
    { value: 3, label: "Ensino Médio" },
    { value: 4, label: "Ensino Superior" },
  ],
  traveltime: [
    { value: 1, label: "Menos de 15 min" },
    { value: 2, label: "15 a 30 min" },
    { value: 3, label: "30 min a 1 hora" },
    { value: 4, label: "Mais de 1 hora" },
  ],
  studytime: [
    { value: 1, label: "Menos de 2 horas" },
    { value: 2, label: "2 a 5 horas" },
    { value: 3, label: "5 a 10 horas" },
    { value: 4, label: "Mais de 10 horas" },
  ],
  failures: [
    { value: 0, label: "Nenhuma" },
    { value: 1, label: "1 reprovação" },
    { value: 2, label: "2 reprovações" },
    { value: 3, label: "3 ou mais reprovações" },
  ],
  subject: [
    { value: 0, label: "Matemática" },
    { value: 1, label: "Português" },
  ],
  tendencia_notas: [
    { value: -1, label: "Decrescente" },
    { value: 0, label: "Estável" },
    { value: 1, label: "Crescente" },
  ],
};

export const BINARY_OPTIONS = [
  { value: 0, label: "Não" },
  { value: 1, label: "Sim" },
];

export const SCALE_1_5_OPTIONS = [
  { value: 1, label: "1 - Muito baixo" },
  { value: 2, label: "2 - Baixo" },
  { value: 3, label: "3 - Médio" },
  { value: 4, label: "4 - Alto" },
  { value: 5, label: "5 - Muito alto" },
];
