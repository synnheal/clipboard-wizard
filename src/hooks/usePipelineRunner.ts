"use client";

import { useCallback, useEffect, useRef } from "react";
import { useTextStore } from "@/stores/text-store";
import { usePipelineStore } from "@/stores/pipeline-store";
import { useSettingsStore } from "@/stores/settings-store";
import { runPipeline } from "@/lib/pipeline/runner";

export function usePipelineRunner() {
  const input = useTextStore((s) => s.input);
  const setOutput = useTextStore((s) => s.setOutput);
  const setLastRun = useTextStore((s) => s.setLastRun);
  const setErrors = useTextStore((s) => s.setErrors);
  const steps = usePipelineStore((s) => s.steps);
  const setStepResults = usePipelineStore((s) => s.setStepResults);
  const autoRun = useSettingsStore((s) => s.autoRun);
  const debounceMs = useSettingsStore((s) => s.debounceMs);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const run = useCallback(() => {
    if (steps.length === 0) {
      setOutput(input);
      setStepResults([]);
      setErrors([]);
      return;
    }

    const result = runPipeline(input, steps);
    setOutput(result.output);
    setStepResults(result.steps);
    setLastRun(new Date().toISOString());
    setErrors(
      result.steps
        .filter((s) => !s.success && s.error)
        .map((s) => s.error!)
    );
  }, [input, steps, setOutput, setStepResults, setLastRun, setErrors]);

  // Auto-run with debounce
  useEffect(() => {
    if (!autoRun) return;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(run, debounceMs);
    return () => clearTimeout(timerRef.current);
  }, [input, steps, autoRun, debounceMs, run]);

  return { run };
}
