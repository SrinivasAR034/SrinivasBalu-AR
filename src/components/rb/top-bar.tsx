"use client";

import React from "react";
import { useProject } from "@/context/project-context";
import { CheckCircle, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export function TopBar() {
    const { currentStepIndex, totalSteps, steps, currentStepId } = useProject();
    const currentStep = steps.find((s) => s.id === currentStepId);

    return (
        <header className="flex h-16 items-center justify-between border-b bg-background px-6">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 font-semibold text-lg">
                    <span className="text-primary">AI Resume Builder</span>
                </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Project 3</span>
                <span className="text-muted-foreground/50">—</span>
                <span className="font-medium text-foreground">
                    Step {currentStepIndex} of {totalSteps}
                </span>
            </div>

            <div className="flex items-center gap-2">
                <StatusBadge status={currentStep?.status || "pending"} />
            </div>
        </header>
    );
}

function StatusBadge({ status }: { status: "pending" | "in-progress" | "completed" }) {
    if (status === "completed") {
        return (
            <div className="flex items-center gap-1.5 rounded-full bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-500">
                <CheckCircle className="h-3.5 w-3.5" />
                Completed
            </div>
        );
    }
    if (status === "in-progress") {
        return (
            <div className="flex items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-500">
                <Clock className="h-3.5 w-3.5" />
                In Progress
            </div>
        );
    }
    return (
        <div className="flex items-center gap-1.5 rounded-full bg-slate-500/10 px-2.5 py-0.5 text-xs font-medium text-slate-500">
            <Circle className="h-3.5 w-3.5" />
            Pending
        </div>
    );
}
