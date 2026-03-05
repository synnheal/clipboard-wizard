"use client";

import { useTranslations } from "next-intl";
import { usePipelineStore } from "@/stores/pipeline-store";
import { getTransform } from "@/lib/transforms";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";

export function StepEditor() {
  const t = useTranslations();
  const selectedStepId = usePipelineStore((s) => s.selectedStepId);
  const steps = usePipelineStore((s) => s.steps);
  const updateStepOptions = usePipelineStore((s) => s.updateStepOptions);
  const stepResults = usePipelineStore((s) => s.stepResults);

  const step = steps.find((s) => s.id === selectedStepId);
  if (!step) return null;

  const def = getTransform(step.transformId);
  if (!def) return null;

  const result = stepResults.find((r) => r.stepId === step.id);
  const shape = (def.schema as { shape?: Record<string, unknown> }).shape ?? {};

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">{t(def.labelKey)}</CardTitle>
        <p className="text-xs text-muted-foreground">
          {t(def.descriptionKey)}
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {Object.keys(shape).map((key) => {
          const fieldDef = shape[key] as { _def?: { typeName?: string; values?: string[] } };
          const typeName = fieldDef?._def?.typeName;

          if (typeName === "ZodEnum") {
            const values = fieldDef._def?.values ?? [];
            return (
              <div key={key} className="space-y-1">
                <label className="text-xs font-medium">
                  {t(`transforms.options.${key}`)}
                </label>
                <Select
                  value={(step.options[key] as string) ?? values[0]}
                  onValueChange={(val) =>
                    updateStepOptions(step.id, {
                      ...step.options,
                      [key]: val,
                    })
                  }
                >
                  <SelectTrigger className="h-8 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {values.map((v: string) => (
                      <SelectItem key={v} value={v}>
                        {t(`transforms.options.${v}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            );
          }

          if (typeName === "ZodBoolean") {
            return (
              <div key={key} className="flex items-center gap-2">
                <Switch
                  checked={(step.options[key] as boolean) ?? false}
                  onCheckedChange={(val) =>
                    updateStepOptions(step.id, {
                      ...step.options,
                      [key]: val,
                    })
                  }
                />
                <label className="text-xs font-medium">
                  {t(`transforms.options.${key}`)}
                </label>
              </div>
            );
          }

          // Default: string input
          return (
            <div key={key} className="space-y-1">
              <label className="text-xs font-medium">
                {t(`transforms.options.${key}`)}
              </label>
              <Input
                className="h-8 text-sm"
                value={(step.options[key] as string) ?? ""}
                onChange={(e) =>
                  updateStepOptions(step.id, {
                    ...step.options,
                    [key]: e.target.value,
                  })
                }
              />
            </div>
          );
        })}

        {result && !result.success && result.error && (
          <div className="text-xs text-destructive bg-destructive/10 rounded p-2">
            {result.error}
          </div>
        )}

        {result && result.success && (
          <div className="text-xs text-muted-foreground">
            <pre className="bg-muted p-2 rounded max-h-[100px] overflow-auto whitespace-pre-wrap">
              {result.output.slice(0, 500)}
              {result.output.length > 500 ? "..." : ""}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
