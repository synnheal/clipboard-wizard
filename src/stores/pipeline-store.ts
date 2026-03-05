"use client";

import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import type { PipelineStep, Macro, StepResult } from "@/types/pipeline";
import { getStorageItem, setStorageItem } from "@/lib/utils/storage";

const MACROS_KEY = "clipboard-wizard-macros";

interface PipelineState {
  steps: PipelineStep[];
  selectedStepId: string | null;
  stepResults: StepResult[];
  macros: Macro[];
  addStep: (transformId: string, options?: Record<string, unknown>) => void;
  removeStep: (stepId: string) => void;
  updateStepOptions: (stepId: string, options: Record<string, unknown>) => void;
  toggleStep: (stepId: string) => void;
  reorderSteps: (steps: PipelineStep[]) => void;
  duplicateStep: (stepId: string) => void;
  selectStep: (stepId: string | null) => void;
  setStepResults: (results: StepResult[]) => void;
  clearPipeline: () => void;
  loadMacro: (macro: Macro) => void;
  saveMacro: (name: string, description?: string) => Macro;
  deleteMacro: (macroId: string) => void;
  renameMacro: (macroId: string, name: string) => void;
  importMacros: (macros: Macro[]) => void;
  loadMacrosFromStorage: () => void;
}

export const usePipelineStore = create<PipelineState>((set, get) => ({
  steps: [],
  selectedStepId: null,
  stepResults: [],
  macros: [],

  addStep: (transformId, options = {}) =>
    set((state) => ({
      steps: [
        ...state.steps,
        { id: uuidv4(), transformId, options, enabled: true },
      ],
    })),

  removeStep: (stepId) =>
    set((state) => ({
      steps: state.steps.filter((s) => s.id !== stepId),
      selectedStepId:
        state.selectedStepId === stepId ? null : state.selectedStepId,
    })),

  updateStepOptions: (stepId, options) =>
    set((state) => ({
      steps: state.steps.map((s) =>
        s.id === stepId ? { ...s, options } : s
      ),
    })),

  toggleStep: (stepId) =>
    set((state) => ({
      steps: state.steps.map((s) =>
        s.id === stepId ? { ...s, enabled: !s.enabled } : s
      ),
    })),

  reorderSteps: (steps) => set({ steps }),

  duplicateStep: (stepId) =>
    set((state) => {
      const step = state.steps.find((s) => s.id === stepId);
      if (!step) return state;
      const idx = state.steps.indexOf(step);
      const newStep = { ...step, id: uuidv4() };
      const newSteps = [...state.steps];
      newSteps.splice(idx + 1, 0, newStep);
      return { steps: newSteps };
    }),

  selectStep: (stepId) => set({ selectedStepId: stepId }),

  setStepResults: (results) => set({ stepResults: results }),

  clearPipeline: () =>
    set({ steps: [], selectedStepId: null, stepResults: [] }),

  loadMacro: (macro) =>
    set({
      steps: macro.steps.map((s) => ({ ...s, id: uuidv4() })),
      selectedStepId: null,
      stepResults: [],
    }),

  saveMacro: (name, description) => {
    const state = get();
    const now = new Date().toISOString();
    const macro: Macro = {
      id: uuidv4(),
      name,
      description,
      steps: state.steps.map((s) => ({ ...s })),
      createdAt: now,
      updatedAt: now,
    };
    const macros = [...state.macros, macro];
    set({ macros });
    setStorageItem(MACROS_KEY, macros);
    return macro;
  },

  deleteMacro: (macroId) =>
    set((state) => {
      const macros = state.macros.filter((m) => m.id !== macroId);
      setStorageItem(MACROS_KEY, macros);
      return { macros };
    }),

  renameMacro: (macroId, name) =>
    set((state) => {
      const macros = state.macros.map((m) =>
        m.id === macroId
          ? { ...m, name, updatedAt: new Date().toISOString() }
          : m
      );
      setStorageItem(MACROS_KEY, macros);
      return { macros };
    }),

  importMacros: (macros) =>
    set((state) => {
      const all = [...state.macros, ...macros];
      setStorageItem(MACROS_KEY, all);
      return { macros: all };
    }),

  loadMacrosFromStorage: () => {
    const macros = getStorageItem<Macro[]>(MACROS_KEY, []);
    set({ macros });
  },
}));
