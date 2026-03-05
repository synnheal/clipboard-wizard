"use client";

import { useTranslations } from "next-intl";
import { usePipelineRunner } from "@/hooks/usePipelineRunner";
import { usePipelineStore } from "@/stores/pipeline-store";
import { useSettingsStore } from "@/stores/settings-store";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Play, Trash2 } from "lucide-react";

export function RunBar() {
  const t = useTranslations("workspace.pipeline");
  const { run } = usePipelineRunner();
  const steps = usePipelineStore((s) => s.steps);
  const clearPipeline = usePipelineStore((s) => s.clearPipeline);
  const autoRun = useSettingsStore((s) => s.autoRun);
  const setAutoRun = useSettingsStore((s) => s.setAutoRun);

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Button
        size="sm"
        onClick={run}
        disabled={steps.length === 0}
      >
        <Play className="h-4 w-4 mr-1" />
        {t("run")}
      </Button>

      <div className="flex items-center gap-1.5">
        <Switch
          checked={autoRun}
          onCheckedChange={setAutoRun}
          id="auto-run"
        />
        <label htmlFor="auto-run" className="text-xs text-muted-foreground cursor-pointer">
          {t("autoRun")}
        </label>
      </div>

      {steps.length > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearPipeline}
          className="ml-auto text-destructive"
        >
          <Trash2 className="h-4 w-4 mr-1" />
          {t("clear")}
        </Button>
      )}
    </div>
  );
}
