export interface PipelineStep {
  id: string;
  transformId: string;
  options: Record<string, unknown>;
  enabled: boolean;
}

export interface StepResult {
  stepId: string;
  input: string;
  output: string;
  success: boolean;
  error?: string;
  duration: number;
}

export interface PipelineResult {
  output: string;
  steps: StepResult[];
  totalDuration: number;
  success: boolean;
}

export interface Macro {
  id: string;
  name: string;
  description?: string;
  steps: PipelineStep[];
  createdAt: string;
  updatedAt: string;
}
