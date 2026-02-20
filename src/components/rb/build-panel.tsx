"use client";

import React, { useState } from "react";
import { useProject } from "@/context/project-context";
import { Copy, ExternalLink, Check, AlertTriangle, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function BuildPanel() {
    const { currentStepId, markStepComplete, canProceed } = useProject();
    const [copied, setCopied] = useState(false);

    // Placeholder content for now - in real app, this would change based on step
    const promptContent = `Build step ${currentStepId}: \n\nCreate a new feature that...`;

    const handleCopy = () => {
        navigator.clipboard.writeText(promptContent);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSuccess = () => {
        markStepComplete(currentStepId, "manual-success");
    };

    const handleScreenshot = () => {
        // In a real app, this would open a file picker
        const url = prompt("Enter screenshot URL (simulated):", "https://example.com/screenshot.png");
        if (url) {
            markStepComplete(currentStepId, url);
        }
    };

    return (
        <div className="flex h-full flex-col bg-slate-50/50">
            <div className="flex items-center justify-between border-b px-4 py-3">
                <h3 className="font-semibold text-sm">Build Instructions</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                            Copy This Into Lovable
                        </label>
                        <button
                            onClick={handleCopy}
                            className="text-xs flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
                        >
                            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                            {copied ? "Copied" : "Copy"}
                        </button>
                    </div>
                    <textarea
                        className="w-full h-48 rounded-md border bg-white p-3 text-sm font-mono text-muted-foreground resize-none focus:outline-none focus:ring-1 focus:ring-primary/20"
                        value={promptContent}
                        readOnly
                    />
                </div>

                <a
                    href="https://lovable.dev" /* Hypothetical link */
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-black/90 transition-colors"
                >
                    <ExternalLink className="h-4 w-4" />
                    Build in Lovable
                </a>

                <div className="pt-6 border-t space-y-3">
                    <p className="text-xs font-medium text-muted-foreground text-center">
                        Did it build successfully?
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                        <button
                            onClick={handleSuccess}
                            className="flex items-center justify-center gap-2 rounded-md border bg-white px-3 py-2 text-sm font-medium hover:bg-green-50 hover:text-green-600 hover:border-green-200 transition-colors"
                        >
                            <Check className="h-4 w-4" />
                            It Worked
                        </button>
                        <button
                            className="flex items-center justify-center gap-2 rounded-md border bg-white px-3 py-2 text-sm font-medium hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
                        >
                            <AlertTriangle className="h-4 w-4" />
                            Error
                        </button>
                    </div>

                    <button
                        onClick={handleScreenshot}
                        className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed bg-transparent px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-slate-100 transition-colors"
                    >
                        <ImageIcon className="h-4 w-4" />
                        Add Screenshot Proof
                    </button>
                </div>
            </div>
        </div>
    );
}
