"use client";

import { useClipboard } from "@/hooks/useClipboard";
import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  text: string;
  label?: string;
  variant?: "default" | "outline" | "ghost" | "secondary";
  size?: "default" | "sm" | "lg" | "icon";
}

export function CopyButton({
  text,
  label,
  variant = "outline",
  size = "sm",
}: CopyButtonProps) {
  const { copy, isCopied } = useClipboard();

  return (
    <Button variant={variant} size={size} onClick={() => copy(text)}>
      {isCopied ? (
        <Check className="h-4 w-4" />
      ) : (
        <Copy className="h-4 w-4" />
      )}
      {label && <span className="ml-1">{label}</span>}
    </Button>
  );
}
