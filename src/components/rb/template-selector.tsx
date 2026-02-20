"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

type TemplateType = "classic" | "modern" | "minimal";

const TEMPLATES = [
    {
        id: "classic",
        name: "Classic",
        description: "Traditional & Elegant",
        // Visual sketch of Classic (Top header, single col)
        sketch: (
            <div className="w-full h-full flex flex-col gap-1 p-2 bg-white">
                <div className="h-4 w-3/4 bg-slate-200 rounded-sm mb-1 mx-auto" />
                <div className="h-1 w-full bg-slate-200 rounded-sm" />
                <div className="space-y-1 mt-1">
                    <div className="h-1 w-full bg-slate-100" />
                    <div className="h-1 w-2/3 bg-slate-100" />
                </div>
            </div>
        )
    },
    {
        id: "modern",
        name: "Modern",
        description: "Bold & Visual",
        // Visual sketch of Modern (Left sidebar, right content)
        sketch: (
            <div className="w-full h-full flex bg-white">
                <div className="w-1/3 h-full bg-slate-200 flex flex-col gap-1 p-1">
                    <div className="h-3 w-8 bg-slate-300 rounded-full mb-1" />
                    <div className="h-1 w-full bg-slate-300" />
                    <div className="h-1 w-full bg-slate-300" />
                </div>
                <div className="w-2/3 h-full p-1 flex flex-col gap-1">
                    <div className="h-2 w-16 bg-slate-100 mb-1" />
                    <div className="h-1 w-full bg-slate-50" />
                    <div className="h-1 w-full bg-slate-50" />
                    <div className="h-1 w-full bg-slate-50" />
                </div>
            </div>
        )
    },
    {
        id: "minimal",
        name: "Minimal",
        description: "Clean & Simple",
        // Visual sketch of Minimal (Sans serif, whitespace, no rules)
        sketch: (
            <div className="w-full h-full flex flex-col gap-2 p-2 bg-white">
                <div className="h-5 w-1/2 bg-slate-100 mb-2" />
                <div className="space-y-1">
                    <div className="h-1.5 w-full bg-slate-50" />
                    <div className="h-1.5 w-full bg-slate-50" />
                    <div className="h-1.5 w-2/3 bg-slate-50" />
                </div>
            </div>
        )
    },
] as const;

interface TemplateSelectorProps {
    selectedTemplate: TemplateType;
    onSelect: (template: TemplateType) => void;
}

export function TemplateSelector({ selectedTemplate, onSelect }: TemplateSelectorProps) {
    return (
        <div className="grid grid-cols-3 gap-4">
            {TEMPLATES.map((template) => {
                const isSelected = selectedTemplate === template.id;
                return (
                    <button
                        key={template.id}
                        onClick={() => onSelect(template.id)}
                        className={cn(
                            "group relative flex flex-col items-start gap-2 rounded-lg border-2 p-1 transition-all hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/50",
                            isSelected
                                ? "border-blue-600 bg-blue-50/10"
                                : "border-transparent bg-slate-50/50 hover:border-slate-200"
                        )}
                    >
                        <div className={cn(
                            "relative aspect-[210/297] w-full overflow-hidden rounded-md border shadow-sm transition-all",
                            isSelected ? "border-blue-600 ring-1 ring-blue-600 shadow-md" : "border-slate-200 group-hover:border-slate-300"
                        )}>
                            {template.sketch}
                            {isSelected && (
                                <div className="absolute inset-0 flex items-center justify-center bg-blue-600/10">
                                    <div className="rounded-full bg-blue-600 p-1 shadow-sm">
                                        <Check className="h-3 w-3 text-white" />
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="flex flex-col items-start px-1 text-left">
                            <span className={cn("text-xs font-semibold", isSelected ? "text-blue-700" : "text-slate-900")}>
                                {template.name}
                            </span>
                            <span className="text-[10px] text-muted-foreground">{template.description}</span>
                        </div>
                    </button>
                );
            })}
        </div>
    );
}
