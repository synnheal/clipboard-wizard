"use client";

import { useTranslations } from "next-intl";
import type { TransformDefinition } from "@/types/transforms";
import { useTextStore } from "@/stores/text-store";
import { usePipelineStore } from "@/stores/pipeline-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Plus } from "lucide-react";

interface TransformCardProps {
  transform: TransformDefinition;
}

export function TransformCard({ transform }: TransformCardProps) {
  const t = useTranslations();
  const input = useTextStore((s) => s.input);
  const setOutput = useTextStore((s) => s.setOutput);
  const addStep = usePipelineStore((s) => s.addStep);

  const handleQuickApply = () => {
    try {
      const result = transform.apply(input, {});
      setOutput(result);
    } catch {
      // handled by pipeline runner
    }
  };

  return (
    <Card className="group hover:border-primary/50 transition-colors">
      <CardContent className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-medium text-sm">
                {t(transform.labelKey)}
              </span>
              <Badge variant="secondary" className="text-[10px] px-1.5">
                {t(`transforms.categories.${transform.category}`)}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5 truncate">
              {t(transform.descriptionKey)}
            </p>
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleQuickApply}
              title={t("transforms.apply")}
            >
              <Play className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => addStep(transform.id)}
              title={t("workspace.pipeline.addStep")}
            >
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
