"use client";

import { useTranslations } from "next-intl";
import { useTemplatesStore } from "@/stores/templates-store";
import { TemplateEditor } from "@/components/templates/TemplateEditor";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash2, Copy, FileText, Package } from "lucide-react";
import { v4 as uuidv4 } from "uuid";

const PRESET_TEMPLATES = [
  {
    name: "Git branch name",
    content: "feature/{{slug(title)}}",
    variables: [{ key: "title", value: "" }],
  },
  {
    name: "Commit message",
    content: "{{type}}: {{sentence(title)}}",
    variables: [
      { key: "type", value: "feat" },
      { key: "title", value: "" },
    ],
  },
  {
    name: "Filename pack",
    content: '{{date("YYYY-MM-DD")}}_{{slug(name)}}',
    variables: [{ key: "name", value: "" }],
  },
];

export default function TemplatesPage() {
  const t = useTranslations("templates");
  const templates = useTemplatesStore((s) => s.templates);
  const activeTemplateId = useTemplatesStore((s) => s.activeTemplateId);
  const setActiveTemplate = useTemplatesStore((s) => s.setActiveTemplate);
  const addTemplate = useTemplatesStore((s) => s.addTemplate);
  const deleteTemplate = useTemplatesStore((s) => s.deleteTemplate);
  const duplicateTemplate = useTemplatesStore((s) => s.duplicateTemplate);

  const handleNew = () => {
    addTemplate("New template", "", []);
  };

  const handleLoadPreset = (preset: (typeof PRESET_TEMPLATES)[number]) => {
    addTemplate(preset.name, preset.content, preset.variables);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <Button size="sm" onClick={handleNew}>
          <Plus className="h-4 w-4 mr-1" />
          {t("new")}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Template list */}
        <div className="md:col-span-1 space-y-2">
          {templates.length === 0 ? (
            <div className="text-sm text-muted-foreground py-4 text-center">
              {t("empty")}
            </div>
          ) : (
            templates.map((tpl) => (
              <Card
                key={tpl.id}
                className={`cursor-pointer transition-colors ${
                  activeTemplateId === tpl.id ? "border-primary" : ""
                }`}
                onClick={() => setActiveTemplate(tpl.id)}
              >
                <CardContent className="p-2 flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm truncate flex-1">{tpl.name}</span>
                  <div className="flex gap-0.5">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={(e) => {
                        e.stopPropagation();
                        duplicateTemplate(tpl.id);
                      }}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteTemplate(tpl.id);
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Editor */}
        <div className="md:col-span-3">
          {activeTemplateId ? (
            <TemplateEditor />
          ) : (
            <div className="text-center text-muted-foreground py-12">
              Select a template or create a new one
            </div>
          )}
        </div>
      </div>

      {/* Presets */}
      <Separator />
      <div className="space-y-3">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Package className="h-5 w-5" />
          {t("presets.title")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {PRESET_TEMPLATES.map((preset, i) => (
            <Card key={i}>
              <CardContent className="p-3">
                <div className="font-medium text-sm mb-1">{preset.name}</div>
                <code className="text-xs text-muted-foreground block mb-2 truncate">
                  {preset.content}
                </code>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => handleLoadPreset(preset)}
                >
                  Use template
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
