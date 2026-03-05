"use client";

import { useEffect } from "react";

interface ShortcutHandlers {
  onPaste?: () => void;
  onRun?: () => void;
  onCopyOutput?: () => void;
}

export function useKeyboardShortcuts(handlers: ShortcutHandlers) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const ctrl = e.ctrlKey || e.metaKey;

      // Ctrl+Enter — Run pipeline
      if (ctrl && e.key === "Enter") {
        e.preventDefault();
        handlers.onRun?.();
        return;
      }

      // Ctrl+Shift+C — Copy output
      if (ctrl && e.shiftKey && e.key === "C") {
        e.preventDefault();
        handlers.onCopyOutput?.();
        return;
      }

      // Ctrl+V — Paste (only when not in an input/textarea)
      if (ctrl && e.key === "v") {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== "INPUT" && tag !== "TEXTAREA") {
          e.preventDefault();
          handlers.onPaste?.();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlers]);
}
