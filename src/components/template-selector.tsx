"use client";

import React from "react";
import { useResume } from "@/context/resume-context";
import { cn } from "@/lib/utils";
import { Check, LayoutTemplate } from "lucide-react";

export function TemplateSelector() {
    const { selectedTemplate, setSelectedTemplate } = useResume();

    return (
        <div className="space-y-3">
            <h3 className="text-lg font-semibold font-serif text-primary flex items-center gap-2">
                <LayoutTemplate className="h-5 w-5" />
                Resume Template
            </h3>
            <div className="grid grid-cols-1 gap-3">
                <button
                    onClick={() => setSelectedTemplate("classic")}
                    className={cn(
                        "group relative flex items-center justify-between rounded-md border p-4 text-left shadow-sm hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all",
                        selectedTemplate === "classic" ? "border-primary bg-primary/5 ring-1 ring-primary" : "bg-white"
                    )}
                >
                    <div className="flex flex-col">
                        <span className="font-serif font-bold text-lg">Classic</span>
                        <span className="text-sm text-muted-foreground">Elegant serif typography, traditional layout.</span>
                    </div>
                    {selectedTemplate === "classic" && <Check className="h-5 w-5 text-primary" />}
                </button>

                <button
                    onClick={() => setSelectedTemplate("modern")}
                    className={cn(
                        "group relative flex items-center justify-between rounded-md border p-4 text-left shadow-sm hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all",
                        selectedTemplate === "modern" ? "border-primary bg-primary/5 ring-1 ring-primary" : "bg-white"
                    )}
                >
                    <div className="flex flex-col">
                        <span className="font-sans font-bold text-lg">Modern</span>
                        <span className="text-sm text-muted-foreground">Clean sans-serif, bold headers, accent colors.</span>
                    </div>
                    {selectedTemplate === "modern" && <Check className="h-5 w-5 text-primary" />}
                </button>

                <button
                    onClick={() => setSelectedTemplate("minimal")}
                    className={cn(
                        "group relative flex items-center justify-between rounded-md border p-4 text-left shadow-sm hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all",
                        selectedTemplate === "minimal" ? "border-primary bg-primary/5 ring-1 ring-primary" : "bg-white"
                    )}
                >
                    <div className="flex flex-col">
                        <span className="font-mono font-medium text-lg tracking-tight">Minimal</span>
                        <span className="text-sm text-muted-foreground">Simple, high whitespace, no distractions.</span>
                    </div>
                    {selectedTemplate === "minimal" && <Check className="h-5 w-5 text-primary" />}
                </button>
            </div>
        </div>
    );
}
