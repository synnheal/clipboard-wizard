"use client";

import { useTranslations } from "next-intl";
import { useTextStore } from "@/stores/text-store";
import { CopyButton } from "@/components/shared/CopyButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export function OutputViewer() {
  const t = useTranslations("workspace.output");
  const output = useTextStore((s) => s.output);

  const handleDownload = () => {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "output.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">{t("title")}</CardTitle>
          {output && (
            <div className="flex gap-1">
              <CopyButton text={output} label={t("copy")} />
              <Button variant="ghost" size="sm" onClick={handleDownload}>
                <Download className="h-4 w-4 mr-1" />
                {t("download")}
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-4">
        {output ? (
          <pre className="h-full min-h-[300px] p-3 rounded-md bg-muted font-mono text-sm whitespace-pre-wrap break-words overflow-auto">
            {output}
          </pre>
        ) : (
          <div className="h-full min-h-[300px] flex items-center justify-center text-muted-foreground text-sm">
            {t("empty")}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
