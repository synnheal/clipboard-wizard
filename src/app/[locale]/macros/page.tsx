"use client";

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";
import { usePipelineStore } from "@/stores/pipeline-store";
import { getPresetMacros } from "@/lib/pipeline/presets";
import { macroExportSchema } from "@/lib/pipeline/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Download,
  Upload,
  Play,
  Trash2,
  Edit2,
  Plus,
  Package,
} from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { toast } from "sonner";
import type { Macro } from "@/types/pipeline";

export default function MacrosPage() {
  const t = useTranslations("macros");
  const router = useRouter();
  const macros = usePipelineStore((s) => s.macros);
  const loadMacro = usePipelineStore((s) => s.loadMacro);
  const deleteMacro = usePipelineStore((s) => s.deleteMacro);
  const renameMacro = usePipelineStore((s) => s.renameMacro);
  const importMacros = usePipelineStore((s) => s.importMacros);
  const steps = usePipelineStore((s) => s.steps);
  const saveMacro = usePipelineStore((s) => s.saveMacro);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [saveName, setSaveName] = useState("");
  const [saveDesc, setSaveDesc] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const presets = getPresetMacros();

  const handleLoad = (macro: Macro) => {
    loadMacro(macro);
    router.push("/");
  };

  const handleSave = () => {
    if (!saveName.trim() || steps.length === 0) return;
    saveMacro(saveName.trim(), saveDesc.trim() || undefined);
    setSaveName("");
    setSaveDesc("");
    toast.success("Macro saved");
  };

  const handleExportAll = () => {
    const data = JSON.stringify({ version: 1, macros }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "clipboard-wizard-macros.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        const result = macroExportSchema.safeParse(parsed);
        if (result.success) {
          importMacros(result.data.macros);
          toast.success(`Imported ${result.data.macros.length} macros`);
        } else {
          toast.error("Invalid macro file format");
        }
      } catch {
        toast.error("Failed to parse file");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleRename = (id: string) => {
    if (editName.trim()) {
      renameMacro(id, editName.trim());
    }
    setEditingId(null);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleExportAll} disabled={macros.length === 0}>
            <Download className="h-4 w-4 mr-1" />
            {t("exportAll")}
          </Button>
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-4 w-4 mr-1" />
            {t("importFile")}
          </Button>
          <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
        </div>
      </div>

      {/* Save current pipeline */}
      {steps.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex gap-2 items-end">
              <div className="flex-1 space-y-2">
                <Input
                  placeholder={t("name")}
                  value={saveName}
                  onChange={(e) => setSaveName(e.target.value)}
                  className="h-8"
                />
                <Input
                  placeholder={t("description")}
                  value={saveDesc}
                  onChange={(e) => setSaveDesc(e.target.value)}
                  className="h-8"
                />
              </div>
              <Button size="sm" onClick={handleSave} disabled={!saveName.trim()}>
                <Plus className="h-4 w-4 mr-1" />
                {t("save")}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Saved macros */}
      {macros.length === 0 ? (
        <div className="text-center text-muted-foreground py-12">{t("empty")}</div>
      ) : (
        <div className="space-y-2">
          {macros.map((macro) => (
            <Card key={macro.id}>
              <CardContent className="p-3 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  {editingId === macro.id ? (
                    <Input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onBlur={() => handleRename(macro.id)}
                      onKeyDown={(e) => e.key === "Enter" && handleRename(macro.id)}
                      autoFocus
                      className="h-7 text-sm"
                    />
                  ) : (
                    <div>
                      <span className="font-medium text-sm">{macro.name}</span>
                      {macro.description && (
                        <p className="text-xs text-muted-foreground truncate">{macro.description}</p>
                      )}
                    </div>
                  )}
                </div>
                <Badge variant="secondary" className="text-xs">
                  {t("steps", { count: macro.steps.length })}
                </Badge>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleLoad(macro)}>
                  <Play className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => { setEditingId(macro.id); setEditName(macro.name); }}
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-destructive"
                  onClick={() => deleteMacro(macro.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Presets */}
      <Separator />
      <div className="space-y-3">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Package className="h-5 w-5" />
          {t("presets")}
        </h2>
        <div className="grid gap-2">
          {presets.map((preset) => (
            <Card key={preset.id}>
              <CardContent className="p-3 flex items-center gap-3">
                <div className="flex-1">
                  <span className="font-medium text-sm">{preset.name}</span>
                  {preset.description && (
                    <p className="text-xs text-muted-foreground">{preset.description}</p>
                  )}
                </div>
                <Badge variant="secondary" className="text-xs">
                  {t("steps", { count: preset.steps.length })}
                </Badge>
                <Button variant="outline" size="sm" onClick={() => handleLoad(preset)}>
                  {t("loadPreset")}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
