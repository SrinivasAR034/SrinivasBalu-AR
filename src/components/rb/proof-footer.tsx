"use client";

import React from "react";
import { useProject } from "@/context/project-context";
import { ArrowRight, Lock } from "lucide-react";
import { useRouter } from "next/navigation";

export function ProofFooter() {
    const { canProceed, goToNextStep, currentStepId } = useProject();
    const router = useRouter();

    if (currentStepId === "proof") return null;

    return (
        <footer className="mt-auto border-t bg-background p-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${canProceed ? "bg-green-500" : "bg-orange-400"}`} />
                    <span className="text-sm font-medium text-muted-foreground">
                        {canProceed ? "Artifact Verified" : "Waiting for Artifact..."}
                    </span>
                </div>

                <button
                    onClick={goToNextStep}
                    disabled={!canProceed}
                    className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors
            ${canProceed
                            ? "bg-primary text-primary-foreground hover:bg-primary/90"
                            : "bg-muted text-muted-foreground cursor-not-allowed"
                        }`}
                >
                    Next Step
                    {canProceed ? <ArrowRight className="h-4 w-4" /> : <Lock className="h-3 w-3" />}
                </button>
            </div>
        </footer>
    );
}
