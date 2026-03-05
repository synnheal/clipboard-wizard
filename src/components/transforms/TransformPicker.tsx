"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { transformRegistry } from "@/lib/transforms";
import { TransformCard } from "./TransformCard";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CATEGORIES = ["all", "casing", "whitespace", "lines", "slugify"] as const;

export function TransformPicker() {
  const t = useTranslations("transforms");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");

  const filtered = transformRegistry.filter((tr) => {
    if (category !== "all" && tr.category !== category) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        tr.id.toLowerCase().includes(q) ||
        t(tr.labelKey).toLowerCase().includes(q) ||
        t(tr.descriptionKey).toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-3">
      <Input
        placeholder={t("search")}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="h-8 text-sm"
      />

      <Tabs value={category} onValueChange={setCategory}>
        <TabsList className="w-full h-8">
          {CATEGORIES.map((cat) => (
            <TabsTrigger key={cat} value={cat} className="text-xs flex-1">
              {cat === "all" ? t("title") : t(`categories.${cat}`)}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value={category} className="mt-2">
          <div className="grid gap-2">
            {filtered.map((tr) => (
              <TransformCard key={tr.id} transform={tr} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
