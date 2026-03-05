"use client";

import { useTranslations } from "next-intl";
import { useTemplatesStore } from "@/stores/templates-store";
import { renderTemplate, extractVariableKeys } from "@/lib/templates/engine";
import { TemplateVariables } from "./TemplateVariables";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTextStore } from "@/stores/text-store";
import type { TemplateVariable } from "@/types/templates";

export function TemplateEditor() {
  const t = useTranslations("templates");
  const activeTemplateId = useTemplatesStore((s) => s.activeTemplateId);
  const templates = useTemplatesStore((s) => s.templates);
  const updateTemplate = useTemplatesStore((s) => s.updateTemplate);
  const setOutput = useTextStore((s) => s.setOutput);

  const template = templates.find((tpl) => tpl.id === activeTemplateId);
  if (!template) return null;

  const preview = renderTemplate(template.content, template.variables);

  const handleContentChange = (content: string) => {
    const existingKeys = new Set(template.variables.map((v) => v.key));
    const neededKeys = extractVariableKeys(content);
    const variables: TemplateVariable[] = neededKeys.map((key) => ({
      key,
      value: template.variables.find((v) => v.key === key)?.value ?? "",
    }));
    // Keep existing vars not in template but preserve order
    const extra = template.variables.filter(
      (v) => !neededKeys.includes(v.key) && existingKeys.has(v.key)
    );
    updateTemplate(template.id, {
      content,
      variables: [...variables, ...extra],
    });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Input
          value={template.name}
          onChange={(e) =>
            updateTemplate(template.id, { name: e.target.value })
          }
          className="font-medium"
          placeholder={t("name")}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">{t("content")}</label>
          <Textarea
            value={template.content}
            onChange={(e) => handleContentChange(e.target.value)}
            placeholder="feature/{{slug(title)}}"
            className="min-h-[150px] font-mono text-sm"
          />
        </div>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">{t("preview")}</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="font-mono text-sm whitespace-pre-wrap break-words bg-muted p-3 rounded-md min-h-[120px]">
              {preview}
            </pre>
          </CardContent>
        </Card>
      </div>

      <TemplateVariables
        variables={template.variables}
        onChange={(variables) =>
          updateTemplate(template.id, { variables })
        }
      />

      <Button onClick={() => setOutput(preview)}>{t("apply")}</Button>
    </div>
  );
}
