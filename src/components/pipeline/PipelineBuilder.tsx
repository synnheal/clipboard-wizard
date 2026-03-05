"use client";

import { useTranslations } from "next-intl";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { usePipelineStore } from "@/stores/pipeline-store";
import { getTransform } from "@/lib/transforms";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  GripVertical,
  Trash2,
  Copy,
  AlertCircle,
} from "lucide-react";
import type { PipelineStep } from "@/types/pipeline";

function SortableStep({ step }: { step: PipelineStep }) {
  const t = useTranslations();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: step.id });

  const removeStep = usePipelineStore((s) => s.removeStep);
  const toggleStep = usePipelineStore((s) => s.toggleStep);
  const duplicateStep = usePipelineStore((s) => s.duplicateStep);
  const selectStep = usePipelineStore((s) => s.selectStep);
  const selectedStepId = usePipelineStore((s) => s.selectedStepId);
  const stepResults = usePipelineStore((s) => s.stepResults);

  const def = getTransform(step.transformId);
  const result = stepResults.find((r) => r.stepId === step.id);
  const hasError = result && !result.success;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <Card
        className={`cursor-pointer transition-colors ${
          selectedStepId === step.id ? "border-primary" : ""
        } ${hasError ? "border-destructive" : ""} ${
          !step.enabled ? "opacity-50" : ""
        }`}
        onClick={() => selectStep(step.id)}
      >
        <CardContent className="p-2 flex items-center gap-2">
          <button
            className="cursor-grab touch-none text-muted-foreground hover:text-foreground"
            {...attributes}
            {...listeners}
          >
            <GripVertical className="h-4 w-4" />
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium truncate">
                {def ? t(def.labelKey) : step.transformId}
              </span>
              {hasError && (
                <Badge variant="destructive" className="text-[10px] px-1">
                  <AlertCircle className="h-3 w-3 mr-0.5" />
                  Error
                </Badge>
              )}
            </div>
          </div>

          <Switch
            checked={step.enabled}
            onCheckedChange={() => toggleStep(step.id)}
            onClick={(e) => e.stopPropagation()}
          />
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={(e) => {
              e.stopPropagation();
              duplicateStep(step.id);
            }}
          >
            <Copy className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-destructive"
            onClick={(e) => {
              e.stopPropagation();
              removeStep(step.id);
            }}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export function PipelineBuilder() {
  const t = useTranslations("workspace.pipeline");
  const steps = usePipelineStore((s) => s.steps);
  const reorderSteps = usePipelineStore((s) => s.reorderSteps);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = steps.findIndex((s) => s.id === active.id);
    const newIndex = steps.findIndex((s) => s.id === over.id);
    reorderSteps(arrayMove(steps, oldIndex, newIndex));
  }

  if (steps.length === 0) {
    return (
      <div className="text-center text-muted-foreground text-sm py-8">
        {t("empty")}
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={steps.map((s) => s.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-2">
          {steps.map((step) => (
            <SortableStep key={step.id} step={step} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
