"use client";

import { useState, useCallback } from "react";
import { readClipboard, writeClipboard } from "@/lib/utils/clipboard";

export function useClipboard() {
  const [isReading, setIsReading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const read = useCallback(async (): Promise<string | null> => {
    setIsReading(true);
    try {
      const text = await readClipboard();
      return text;
    } catch {
      return null;
    } finally {
      setIsReading(false);
    }
  }, []);

  const copy = useCallback(async (text: string): Promise<boolean> => {
    try {
      await writeClipboard(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
      return true;
    } catch {
      return false;
    }
  }, []);

  return { read, copy, isReading, isCopied };
}
