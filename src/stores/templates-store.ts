"use client";

import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import type { Template, TemplateVariable } from "@/types/templates";
import { getStorageItem, setStorageItem } from "@/lib/utils/storage";

const TEMPLATES_KEY = "clipboard-wizard-templates";

interface TemplatesState {
  templates: Template[];
  activeTemplateId: string | null;
  setActiveTemplate: (id: string | null) => void;
  addTemplate: (name: string, content: string, variables: TemplateVariable[]) => Template;
  updateTemplate: (id: string, updates: Partial<Pick<Template, "name" | "content" | "variables">>) => void;
  deleteTemplate: (id: string) => void;
  duplicateTemplate: (id: string) => void;
  loadTemplatesFromStorage: () => void;
}

export const useTemplatesStore = create<TemplatesState>((set, get) => ({
  templates: [],
  activeTemplateId: null,

  setActiveTemplate: (id) => set({ activeTemplateId: id }),

  addTemplate: (name, content, variables) => {
    const now = new Date().toISOString();
    const template: Template = {
      id: uuidv4(),
      name,
      content,
      variables,
      createdAt: now,
      updatedAt: now,
    };
    const templates = [...get().templates, template];
    set({ templates, activeTemplateId: template.id });
    setStorageItem(TEMPLATES_KEY, templates);
    return template;
  },

  updateTemplate: (id, updates) => {
    const templates = get().templates.map((t) =>
      t.id === id
        ? { ...t, ...updates, updatedAt: new Date().toISOString() }
        : t
    );
    set({ templates });
    setStorageItem(TEMPLATES_KEY, templates);
  },

  deleteTemplate: (id) => {
    const state = get();
    const templates = state.templates.filter((t) => t.id !== id);
    set({
      templates,
      activeTemplateId:
        state.activeTemplateId === id ? null : state.activeTemplateId,
    });
    setStorageItem(TEMPLATES_KEY, templates);
  },

  duplicateTemplate: (id) => {
    const template = get().templates.find((t) => t.id === id);
    if (!template) return;
    const now = new Date().toISOString();
    const dup: Template = {
      ...template,
      id: uuidv4(),
      name: `${template.name} (copy)`,
      createdAt: now,
      updatedAt: now,
    };
    const templates = [...get().templates, dup];
    set({ templates, activeTemplateId: dup.id });
    setStorageItem(TEMPLATES_KEY, templates);
  },

  loadTemplatesFromStorage: () => {
    const templates = getStorageItem<Template[]>(TEMPLATES_KEY, []);
    set({ templates });
  },
}));
