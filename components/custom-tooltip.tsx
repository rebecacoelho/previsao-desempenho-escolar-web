"use client";

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    name: string;
    dataKey: string;
    payload: Record<string, unknown>;
  }>;
  label?: string;
  formatter?: (value: number, name: string, payload: Record<string, unknown>) => string;
  labelFormatter?: (label: string, payload: Record<string, unknown>) => string;
}

export function CustomTooltip({
  active,
  payload,
  label,
  formatter,
  labelFormatter,
}: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  const data = payload[0];
  const displayLabel = labelFormatter
    ? labelFormatter(label || "", data.payload)
    : label;
  const displayValue = formatter
    ? formatter(data.value, data.name, data.payload)
    : `${data.value}`;

  return (
    <div className="rounded-lg border border-border bg-background px-4 py-3 shadow-lg">
      <p className="mb-1 text-sm font-semibold text-foreground">{displayLabel}</p>
      <p className="text-base font-bold text-primary">{displayValue}</p>
    </div>
  );
}

interface PieTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    payload: {
      name: string;
      value: number;
      color: string;
    };
  }>;
}

export function PieTooltip({ active, payload }: PieTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  const data = payload[0].payload;

  return (
    <div className="rounded-lg border border-border bg-background px-4 py-3 shadow-lg">
      <div className="flex items-center gap-2">
        <div
          className="h-3 w-3 rounded-full"
          style={{ backgroundColor: data.color }}
        />
        <span className="text-sm font-semibold text-foreground">{data.name}</span>
      </div>
      <p className="mt-1 text-lg font-bold text-foreground">
        {data.value.toLocaleString("pt-BR")} alunos
      </p>
    </div>
  );
}
