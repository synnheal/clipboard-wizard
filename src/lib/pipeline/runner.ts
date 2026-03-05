import type { PipelineStep, PipelineResult, StepResult } from "@/types/pipeline";
import { getTransform } from "@/lib/transforms";

export function runPipeline(
  input: string,
  steps: PipelineStep[]
): PipelineResult {
  const results: StepResult[] = [];
  let current = input;
  let allSuccess = true;
  const startTime = performance.now();

  for (const step of steps) {
    if (!step.enabled) {
      results.push({
        stepId: step.id,
        input: current,
        output: current,
        success: true,
        duration: 0,
      });
      continue;
    }

    const transform = getTransform(step.transformId);
    if (!transform) {
      const result: StepResult = {
        stepId: step.id,
        input: current,
        output: current,
        success: false,
        error: `Transform "${step.transformId}" not found`,
        duration: 0,
      };
      results.push(result);
      allSuccess = false;
      break;
    }

    const stepStart = performance.now();
    try {
      const output = transform.apply(current, step.options);
      const duration = performance.now() - stepStart;
      results.push({
        stepId: step.id,
        input: current,
        output,
        success: true,
        duration,
      });
      current = output;
    } catch (err) {
      const duration = performance.now() - stepStart;
      results.push({
        stepId: step.id,
        input: current,
        output: current,
        success: false,
        error: err instanceof Error ? err.message : "Unknown error",
        duration,
      });
      allSuccess = false;
      break;
    }
  }

  return {
    output: current,
    steps: results,
    totalDuration: performance.now() - startTime,
    success: allSuccess,
  };
}
