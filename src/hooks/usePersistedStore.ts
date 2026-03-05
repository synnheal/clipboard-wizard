"use client";

import { useEffect } from "react";
import { usePipelineStore } from "@/stores/pipeline-store";
import { useTemplatesStore } from "@/stores/templates-store";
import { useSettingsStore } from "@/stores/settings-store";
import { checkAndMigrateStorage } from "@/lib/utils/storage";

export function usePersistedStore() {
  useEffect(() => {
    checkAndMigrateStorage();
    usePipelineStore.getState().loadMacrosFromStorage();
    useTemplatesStore.getState().loadTemplatesFromStorage();
    useSettingsStore.getState().loadSettingsFromStorage();
  }, []);
}
