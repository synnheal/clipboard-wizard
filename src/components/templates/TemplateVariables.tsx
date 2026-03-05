"use client";

import { useTranslations } from "next-intl";
import type { TemplateVariable } from "@/types/templates";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Trash2, Plus } from "lucide-react";

interface TemplateVariablesProps {
  variables: TemplateVariable[];
  onChange: (variables: TemplateVariable[]) => void;
}

export function TemplateVariables({
  variables,
  onChange,
}: TemplateVariablesProps) {
  const t = useTranslations("templates");

  const updateVariable = (index: number, field: "key" | "value", val: string) => {
    const updated = variables.map((v, i) =>
      i === index ? { ...v, [field]: val } : v
    );
    onChange(updated);
  };

  const addVariable = () => {
    onChange([...variables, { key: "", value: "" }]);
  };

  const removeVariable = (index: number) => {
    onChange(variables.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium">{t("variables")}</label>
        <Button variant="ghost" size="sm" onClick={addVariable}>
          <Plus className="h-4 w-4 mr-1" />
          {t("addVariable")}
        </Button>
      </div>

      {variables.map((v, i) => (
        <div key={i} className="flex gap-2 items-center">
          <Input
            className="h-8 text-sm flex-1"
            placeholder={t("key")}
            value={v.key}
            onChange={(e) => updateVariable(i, "key", e.target.value)}
          />
          <Input
            className="h-8 text-sm flex-1"
            placeholder={t("value")}
            value={v.value}
            onChange={(e) => updateVariable(i, "value", e.target.value)}
          />
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-destructive"
            onClick={() => removeVariable(i)}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      ))}
    </div>
  );
}
