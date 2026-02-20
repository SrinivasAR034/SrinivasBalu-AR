"use client";

import React, { useState } from "react";
import { useProject } from "@/context/project-context";
import { CheckCircle, Circle, Copy, ExternalLink, Github, Globe, CheckSquare, Square, ShieldCheck, AlertCircle } from "lucide-react";
import { StepHeader } from "@/components/rb/step-header";
import { cn } from "@/lib/utils";

const CHECKLIST_ITEMS = [
    "All form sections save to localStorage",
    "Live preview updates in real-time",
    "Template switching preserves data",
    "Color theme persists after refresh",
    "ATS score calculates correctly",
    "Score updates live on edit",
    "Export buttons work (copy/download)",
    "Empty states handled gracefully",
    "Mobile responsive layout works",
    "No console errors on any page"
];

export default function Page() {
    const { steps, proofLinks, updateProofLinks, checklist, toggleChecklistItem, isShipped } = useProject();
    const [copied, setCopied] = useState(false);

    const projectSteps = steps.filter((s) => s.id !== "proof");

    const handleCopy = () => {
        if (!isShipped) return;

        const submissionText = `
Project 3: AI Resume Builder - Final Submission
------------------------------------------
Lovable Project: ${proofLinks.lovable}
GitHub Repository: ${proofLinks.github}
Live Deployment: ${proofLinks.deploy}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist

Status: SHIPPED
------------------------------------------
`.trim();

        navigator.clipboard.writeText(submissionText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="max-w-5xl pb-20 mx-auto">
            <StepHeader
                title="Proof of Work"
                description="Verify your progress and submit your final build."
            />

            {/* Shipped Status Banner */}
            <div className={cn(
                "mb-8 rounded-lg border p-6 flex items-center gap-4 transition-all duration-500",
                isShipped ? "bg-green-50 border-green-200" : "bg-slate-50 border-slate-200"
            )}>
                <div className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full shrink-0 transition-colors",
                    isShipped ? "bg-green-100 text-green-600" : "bg-slate-200 text-slate-500"
                )}>
                    {isShipped ? <ShieldCheck className="h-6 w-6" /> : <AlertCircle className="h-6 w-6" />}
                </div>
                <div>
                    <h2 className={cn("text-lg font-bold", isShipped ? "text-green-800" : "text-slate-800")}>
                        {isShipped ? "Project 3 Shipped Successfully." : "Project In Progress"}
                    </h2>
                    <p className={cn("text-sm", isShipped ? "text-green-700" : "text-slate-500")}>
                        {isShipped
                            ? "All systems go. Ready for final submission."
                            : "Complete all steps, pass the checklist, and provide proof links to ship."}
                    </p>
                </div>
                {isShipped && (
                    <div className="ml-auto">
                        <span className="inline-flex items-center rounded-full bg-green-200 px-3 py-1 text-xs font-bold uppercase tracking-wide text-green-800">
                            Shipped
                        </span>
                    </div>
                )}
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
                {/* Left Column: Progress & Checklist */}
                <div className="space-y-8">
                    {/* 1. Step Completion */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs text-slate-600">1</span>
                            Build Steps
                        </h3>
                        <div className="rounded-lg border bg-card overflow-hidden">
                            {projectSteps.map((step, index) => (
                                <div
                                    key={step.id}
                                    className={cn(
                                        "flex items-center justify-between border-b p-3 last:border-0",
                                        step.status === "completed" ? "bg-slate-50/50" : ""
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-mono text-muted-foreground">
                                            {(index + 1).toString().padStart(2, '0')}
                                        </span>
                                        <span className={cn("text-sm font-medium", step.status === "completed" ? "text-slate-700" : "text-slate-500")}>
                                            {step.title}
                                        </span>
                                    </div>
                                    {step.status === "completed" ? (
                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                    ) : (
                                        <Circle className="h-4 w-4 text-slate-200" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 2. Validation Checklist */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs text-slate-600">2</span>
                            Validation Checklist
                        </h3>
                        <div className="rounded-lg border bg-card p-4 space-y-2">
                            {CHECKLIST_ITEMS.map((item, index) => (
                                <button
                                    key={index}
                                    onClick={() => toggleChecklistItem(index)}
                                    className="flex w-full items-start gap-3 p-2 rounded-md hover:bg-slate-50 text-left group transition-colors"
                                >
                                    <div className={cn("mt-0.5 transition-colors", checklist[index] ? "text-green-500" : "text-slate-300 group-hover:text-slate-400")}>
                                        {checklist[index] ? <CheckSquare className="h-5 w-5" /> : <Square className="h-5 w-5" />}
                                    </div>
                                    <span className={cn("text-sm", checklist[index] ? "text-slate-700" : "text-slate-500")}>
                                        {item}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Artifacts & Submission */}
                <div className="space-y-8">
                    {/* 3. Artifact Links */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs text-slate-600">3</span>
                            Artifacts
                        </h3>
                        <div className="space-y-4 rounded-lg border bg-card p-6">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Lovable Project Link
                                </label>
                                <div className="relative">
                                    <ExternalLink className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <input
                                        type="url"
                                        placeholder="https://lovable.dev/..."
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-9 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                        value={proofLinks.lovable}
                                        onChange={(e) => updateProofLinks({ lovable: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    GitHub Repository
                                </label>
                                <div className="relative">
                                    <Github className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <input
                                        type="url"
                                        placeholder="https://github.com/..."
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-9 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                        value={proofLinks.github}
                                        onChange={(e) => updateProofLinks({ github: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Deployed URL
                                </label>
                                <div className="relative">
                                    <Globe className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <input
                                        type="url"
                                        placeholder="https://ai-resume-builder.vercel.app"
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-9 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                        value={proofLinks.deploy}
                                        onChange={(e) => updateProofLinks({ deploy: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 4. Final Export */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs text-slate-600">4</span>
                            Submission
                        </h3>
                        <div className="rounded-lg border bg-slate-50 p-6 flex flex-col items-center justify-center text-center space-y-4">
                            {!isShipped && (
                                <p className="text-xs text-muted-foreground">
                                    Complete all requirements above to convert to shipped status.
                                </p>
                            )}
                            <button
                                onClick={handleCopy}
                                disabled={!isShipped}
                                className={cn(
                                    "flex w-full items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-bold transition-all shadow-sm",
                                    isShipped
                                        ? "bg-slate-900 text-white hover:bg-slate-800 hover:scale-[1.02]"
                                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                                )}
                            >
                                {copied ? (
                                    <>
                                        <CheckCircle className="h-4 w-4" />
                                        Copied to Clipboard
                                    </>
                                ) : (
                                    <>
                                        <Copy className="h-4 w-4" />
                                        Copy Final Submission
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
