"use client";

import { useTranslations } from "next-intl";
import { useTextStore } from "@/stores/text-store";
import { useClipboard } from "@/hooks/useClipboard";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardPaste, X } from "lucide-react";

export function InputEditor() {
  const t = useTranslations("workspace.input");
  const input = useTextStore((s) => s.input);
  const setInput = useTextStore((s) => s.setInput);
  const { read } = useClipboard();

  const handlePaste = async () => {
    const text = await read();
    if (text) setInput(text);
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">{t("title")}</CardTitle>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" onClick={handlePaste}>
              <ClipboardPaste className="h-4 w-4 mr-1" />
              {t("paste")}
            </Button>
            {input && (
              <Button variant="ghost" size="sm" onClick={() => setInput("")}>
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-4">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("placeholder")}
          className="h-full min-h-[300px] resize-none font-mono text-sm"
        />
      </CardContent>
    </Card>
  );
}
