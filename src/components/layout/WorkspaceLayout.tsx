"use client";

import { useTranslations } from "next-intl";
import { InputEditor } from "@/components/editor/InputEditor";
import { OutputViewer } from "@/components/editor/OutputViewer";
import { DiffToggle } from "@/components/editor/DiffToggle";
import { TransformPicker } from "@/components/transforms/TransformPicker";
import { PipelineBuilder } from "@/components/pipeline/PipelineBuilder";
import { StepEditor } from "@/components/pipeline/StepEditor";
import { RunBar } from "@/components/pipeline/RunBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { useClipboard } from "@/hooks/useClipboard";
import { usePipelineRunner } from "@/hooks/usePipelineRunner";
import { useTextStore } from "@/stores/text-store";

export function WorkspaceLayout() {
  const t = useTranslations();
  const { read, copy } = useClipboard();
  const { run } = usePipelineRunner();
  const setInput = useTextStore((s) => s.setInput);
  const output = useTextStore((s) => s.output);

  useKeyboardShortcuts({
    onPaste: async () => {
      const text = await read();
      if (text) setInput(text);
    },
    onRun: run,
    onCopyOutput: () => {
      if (output) copy(output);
    },
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Left — Input */}
      <div className="lg:col-span-1">
        <InputEditor />
      </div>

      {/* Center — Transforms & Pipeline */}
      <div className="lg:col-span-1 space-y-4">
        <Tabs defaultValue="transforms">
          <TabsList className="w-full">
            <TabsTrigger value="transforms" className="flex-1">
              {t("transforms.title")}
            </TabsTrigger>
            <TabsTrigger value="pipeline" className="flex-1">
              {t("workspace.pipeline.title")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="transforms" className="mt-3">
            <TransformPicker />
          </TabsContent>

          <TabsContent value="pipeline" className="mt-3 space-y-3">
            <RunBar />
            <PipelineBuilder />
            <StepEditor />
          </TabsContent>
        </Tabs>
      </div>

      {/* Right — Output */}
      <div className="lg:col-span-1 space-y-4">
        <OutputViewer />
        <DiffToggle />
      </div>
    </div>
  );
}
