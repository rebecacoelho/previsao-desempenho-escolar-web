"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import {
  type StudentInput,
  FIELD_LABELS,
  FIELD_OPTIONS,
  BINARY_OPTIONS,
  SCALE_1_5_OPTIONS,
} from "@/lib/types";
import { User, Home, BookOpen, Heart, Briefcase } from "lucide-react";

interface StudentFormProps {
  onSubmit: (student: StudentInput) => void;
  isLoading?: boolean;
}

const DEFAULT_STUDENT: StudentInput = {
  school: 0,
  sex: 0,
  age: 16,
  address: 1,
  famsize: 1,
  Pstatus: 0,
  Medu: 2,
  Fedu: 2,
  traveltime: 1,
  studytime: 2,
  failures: 0,
  schoolsup: 0,
  paid: 0,
  activities: 0,
  higher: 1,
  internet: 1,
  famrel: 4,
  freetime: 3,
  goout: 3,
  Dalc: 1,
  Walc: 1,
  health: 3,
  absences: 0,
  subject: 0,
  media_parcial: 10,
  tendencia_notas: 0,
  Mjob_health: 0,
  Mjob_other: 1,
  Mjob_services: 0,
  Mjob_teacher: 0,
  Fjob_health: 0,
  Fjob_other: 1,
  Fjob_services: 0,
  Fjob_teacher: 0,
  guardian_mother: 1,
  guardian_other: 0,
  student_identifier: "",
};

export function StudentForm({ onSubmit, isLoading }: StudentFormProps) {
  const [student, setStudent] = useState<StudentInput>(DEFAULT_STUDENT);

  const updateField = <K extends keyof StudentInput>(
    field: K,
    value: StudentInput[K]
  ) => {
    setStudent((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(student);
  };

  const renderSelect = (
    field: keyof typeof FIELD_OPTIONS,
    options: { value: number; label: string }[]
  ) => (
    <div className="space-y-2">
      <Label htmlFor={field}>{FIELD_LABELS[field]}</Label>
      <Select
        value={String(student[field as keyof StudentInput])}
        onValueChange={(v) =>
          updateField(field as keyof StudentInput, Number(v))
        }
      >
        <SelectTrigger id={field}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={String(opt.value)}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  const renderBinarySelect = (field: keyof StudentInput) => (
    <div className="space-y-2">
      <Label htmlFor={field}>{FIELD_LABELS[field]}</Label>
      <Select
        value={String(student[field])}
        onValueChange={(v) => updateField(field, Number(v))}
      >
        <SelectTrigger id={field}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {BINARY_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={String(opt.value)}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  const renderScaleSelect = (field: keyof StudentInput) => (
    <div className="space-y-2">
      <Label htmlFor={field}>{FIELD_LABELS[field]}</Label>
      <Select
        value={String(student[field])}
        onValueChange={(v) => updateField(field, Number(v))}
      >
        <SelectTrigger id={field}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SCALE_1_5_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={String(opt.value)}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Identificação */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Identificação do Aluno
          </CardTitle>
          <CardDescription>Informações básicas do estudante</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <Label htmlFor="student_identifier">Identificador (opcional)</Label>
            <Input
              id="student_identifier"
              value={student.student_identifier || ""}
              onChange={(e) => updateField("student_identifier", e.target.value)}
              placeholder="Ex: A-001"
            />
          </div>
          {renderSelect("school", FIELD_OPTIONS.school)}
          {renderSelect("sex", FIELD_OPTIONS.sex)}
          <div className="space-y-2">
            <Label htmlFor="age">Idade</Label>
            <Input
              id="age"
              type="number"
              min={15}
              max={22}
              value={student.age}
              onChange={(e) => updateField("age", Number(e.target.value))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Contexto Familiar */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Home className="h-5 w-5" />
            Contexto Familiar
          </CardTitle>
          <CardDescription>Informações sobre a família e moradia</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {renderSelect("address", FIELD_OPTIONS.address)}
          {renderSelect("famsize", FIELD_OPTIONS.famsize)}
          {renderSelect("Pstatus", FIELD_OPTIONS.Pstatus)}
          {renderSelect("Medu", FIELD_OPTIONS.Medu)}
          {renderSelect("Fedu", FIELD_OPTIONS.Fedu)}
          {renderScaleSelect("famrel")}
        </CardContent>
      </Card>

      {/* Vida Acadêmica */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Vida Acadêmica
          </CardTitle>
          <CardDescription>Desempenho e rotina escolar</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {renderSelect("subject", FIELD_OPTIONS.subject)}
          <div className="space-y-2">
            <Label htmlFor="media_parcial">Média Parcial</Label>
            <Input
              id="media_parcial"
              type="number"
              min={0}
              max={20}
              step={0.5}
              value={student.media_parcial}
              onChange={(e) => updateField("media_parcial", Number(e.target.value))}
            />
          </div>
          {renderSelect("tendencia_notas", FIELD_OPTIONS.tendencia_notas)}
          {renderSelect("traveltime", FIELD_OPTIONS.traveltime)}
          {renderSelect("studytime", FIELD_OPTIONS.studytime)}
          {renderSelect("failures", FIELD_OPTIONS.failures)}
          <div className="space-y-2">
            <Label htmlFor="absences">Número de Faltas</Label>
            <Input
              id="absences"
              type="number"
              min={0}
              max={93}
              value={student.absences}
              onChange={(e) => updateField("absences", Number(e.target.value))}
            />
          </div>
          {renderBinarySelect("schoolsup")}
          {renderBinarySelect("paid")}
          {renderBinarySelect("activities")}
          {renderBinarySelect("higher")}
          {renderBinarySelect("internet")}
        </CardContent>
      </Card>

      {/* Estilo de Vida */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            Estilo de Vida
          </CardTitle>
          <CardDescription>Hábitos e saúde</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {renderScaleSelect("freetime")}
          {renderScaleSelect("goout")}
          {renderScaleSelect("Dalc")}
          {renderScaleSelect("Walc")}
          {renderScaleSelect("health")}
        </CardContent>
      </Card>

      {/* Ocupação dos Pais */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Ocupação dos Pais e Responsável
          </CardTitle>
          <CardDescription>
            Selecione a ocupação da mãe e do pai (apenas uma opção cada) e o responsável
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Trabalho da Mãe</Label>
              <Select
                value={
                  student.Mjob_health
                    ? "health"
                    : student.Mjob_teacher
                    ? "teacher"
                    : student.Mjob_services
                    ? "services"
                    : student.Mjob_other
                    ? "other"
                    : "home"
                }
                onValueChange={(v) => {
                  setStudent((prev) => ({
                    ...prev,
                    Mjob_health: v === "health" ? 1 : 0,
                    Mjob_teacher: v === "teacher" ? 1 : 0,
                    Mjob_services: v === "services" ? 1 : 0,
                    Mjob_other: v === "other" ? 1 : 0,
                  }));
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="home">Dona de Casa</SelectItem>
                  <SelectItem value="health">Saúde</SelectItem>
                  <SelectItem value="teacher">Professora</SelectItem>
                  <SelectItem value="services">Serviços</SelectItem>
                  <SelectItem value="other">Outro</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Trabalho do Pai</Label>
              <Select
                value={
                  student.Fjob_health
                    ? "health"
                    : student.Fjob_teacher
                    ? "teacher"
                    : student.Fjob_services
                    ? "services"
                    : student.Fjob_other
                    ? "other"
                    : "home"
                }
                onValueChange={(v) => {
                  setStudent((prev) => ({
                    ...prev,
                    Fjob_health: v === "health" ? 1 : 0,
                    Fjob_teacher: v === "teacher" ? 1 : 0,
                    Fjob_services: v === "services" ? 1 : 0,
                    Fjob_other: v === "other" ? 1 : 0,
                  }));
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="home">Em Casa</SelectItem>
                  <SelectItem value="health">Saúde</SelectItem>
                  <SelectItem value="teacher">Professor</SelectItem>
                  <SelectItem value="services">Serviços</SelectItem>
                  <SelectItem value="other">Outro</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Responsável pelo Aluno</Label>
            <Select
              value={
                student.guardian_mother
                  ? "mother"
                  : student.guardian_other
                  ? "other"
                  : "father"
              }
              onValueChange={(v) => {
                setStudent((prev) => ({
                  ...prev,
                  guardian_mother: v === "mother" ? 1 : 0,
                  guardian_other: v === "other" ? 1 : 0,
                }));
              }}
            >
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mother">Mãe</SelectItem>
                <SelectItem value="father">Pai</SelectItem>
                <SelectItem value="other">Outro</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button className="cursor-pointer" type="submit" size="lg" disabled={isLoading}>
          {isLoading ? (
            <>
              <Spinner className="mr-2 h-4 w-4" />
              Analisando...
            </>
          ) : (
            "Realizar Predição"
          )}
        </Button>
      </div>
    </form>
  );
}
