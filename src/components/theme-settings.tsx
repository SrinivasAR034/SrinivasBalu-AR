"use client";

import React from "react";
import { useResume } from "@/context/resume-context";
import { TemplateSelector } from "@/components/template-selector";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const THEME_COLORS = [
    { name: "Deep Red", value: "#8B0000" },
    { name: "Navy Blue", value: "#1e3a8a" },
    { name: "Emerald Green", value: "#059669" },
    { name: "Onyx Black", value: "#1f2937" },
    { name: "Royal Purple", value: "#7e22ce" },
    { name: "Burnt Orange", value: "#ea580c" },
];

export function ThemeSettings() {
    const { themeColor, setThemeColor, selectedTemplate, setSelectedTemplate } = useResume();

    return (
        <div className="space-y-6">
            <div className="space-y-3">
                <h3 className="text-lg font-semibold font-serif text-primary">Accent Color</h3>
                <div className="grid grid-cols-3 gap-3">
                    {THEME_COLORS.map((color) => (
                        <button
                            key={color.value}
                            onClick={() => setThemeColor(color.value)}
                            className={cn(
                                "group relative flex h-12 w-full items-center justify-center rounded-md border text-xs font-medium text-white shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2",
                                themeColor === color.value ? "ring-2 ring-primary ring-offset-2" : ""
                            )}
                            style={{ backgroundColor: color.value }}
                            title={color.name}
                        >
                            {themeColor === color.value && <Check className="h-4 w-4" />}
                        </button>
                    ))}
                </div>
            </div>

            <TemplateSelector />
        </div>
    );
}
