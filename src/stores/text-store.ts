"use client";

import { create } from "zustand";

interface TextState {
  input: string;
  output: string;
  lastRun: string | null;
  errors: string[];
  setInput: (input: string) => void;
  setOutput: (output: string) => void;
  setLastRun: (time: string) => void;
  setErrors: (errors: string[]) => void;
  clear: () => void;
}

export const useTextStore = create<TextState>((set) => ({
  input: "",
  output: "",
  lastRun: null,
  errors: [],
  setInput: (input) => set({ input }),
  setOutput: (output) => set({ output }),
  setLastRun: (time) => set({ lastRun: time }),
  setErrors: (errors) => set({ errors }),
  clear: () => set({ input: "", output: "", lastRun: null, errors: [] }),
}));
