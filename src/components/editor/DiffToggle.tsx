"use client";

import { useState } from "react";
import { useTextStore } from "@/stores/text-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

export function DiffToggle() {
  const [showDiff, setShowDiff] = useState(false);
  const input = useTextStore((s) => s.input);
  const output = useTextStore((s) => s.output);

  if (!showDiff) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <Switch checked={showDiff} onCheckedChange={setShowDiff} />
        <span className="text-muted-foreground">Diff</span>
      </div>
    );
  }

  const inputLines = input.split("\n");
  const outputLines = output.split("\n");
  const maxLen = Math.max(inputLines.length, outputLines.length);

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">Diff view</CardTitle>
          <div className="flex items-center gap-2">
            <Switch checked={showDiff} onCheckedChange={setShowDiff} />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <pre className="font-mono text-xs overflow-auto max-h-[200px]">
          {Array.from({ length: maxLen }).map((_, i) => {
            const inp = inputLines[i] ?? "";
            const out = outputLines[i] ?? "";
            const changed = inp !== out;
            return (
              <div
                key={i}
                className={
                  changed
                    ? "bg-yellow-100 dark:bg-yellow-900/30"
                    : ""
                }
              >
                {out || " "}
              </div>
            );
          })}
        </pre>
      </CardContent>
    </Card>
  );
}
