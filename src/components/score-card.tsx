"use client";

import React from "react";
import { useResume } from "@/context/resume-context";
import { Gauge, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

export function ScoreCard() {
    const { atsScore, suggestions } = useResume();

    // Determine color based on score
    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-green-600 bg-green-50 border-green-200";
        if (score >= 50) return "text-orange-600 bg-orange-50 border-orange-200";
        return "text-red-600 bg-red-50 border-red-200";
    };

    const scoreColorClass = getScoreColor(atsScore);

    const getProgressBarColor = (score: number) => {
        if (score >= 80) return "bg-green-600";
        if (score >= 50) return "bg-orange-600";
        return "bg-red-600";
    };

    const handleFix = (suggestion: string) => {
        const text = suggestion.toLowerCase();
        let targetId = "";

        if (text.includes("full name")) targetId = "fullName";
        else if (text.includes("email")) targetId = "email";
        else if (text.includes("phone")) targetId = "phone";
        else if (text.includes("linkedin")) targetId = "linkedin";
        else if (text.includes("github")) targetId = "github";
        // Sections
        else if (text.includes("experience")) targetId = "experience-section"; // Would need to add this ID to ExperienceForm
        else if (text.includes("project")) targetId = "projects-section"; // Would need to add this ID to ProjectsForm
        else if (text.includes("summary")) targetId = "summary";

        if (targetId) {
            const element = document.getElementById(targetId);
            if (element) {
                element.scrollIntoView({ behavior: "smooth", block: "center" });
                element.focus();
                // Add a temporary highlight effect?
                element.classList.add("ring-2", "ring-primary", "ring-offset-2");
                setTimeout(() => element.classList.remove("ring-2", "ring-primary", "ring-offset-2"), 2000);
            }
        }
    };

    return (
        <div className="mb-6 rounded-lg border bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-md">
            <div className="flex items-center justify-between border-b pb-4 mb-4">
                <h3 className="font-serif font-bold text-slate-800 flex items-center gap-2">
                    <Gauge className="h-5 w-5 text-slate-500" />
                    ATS Readiness Score
                </h3>
                <div className={cn("flex items-center gap-1 rounded-full px-3 py-1 border text-sm font-bold transition-colors duration-300", scoreColorClass)}>
                    {atsScore}/100
                </div>
            </div>

            <div className="space-y-3">
                <h4 className="text-sm font-semibold text-slate-700">Top 3 Improvements</h4>
                {suggestions.length > 0 ? (
                    suggestions.map((suggestion, index) => (
                        <button
                            key={index}
                            onClick={() => handleFix(suggestion)}
                            className="flex w-full items-start gap-2 text-sm text-slate-600 p-2 rounded-md bg-slate-50 border border-slate-100 hover:bg-slate-100 hover:border-slate-200 transition-all text-left outline-none focus:ring-2 focus:ring-primary/20"
                        >
                            <Lightbulb className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                            <span>{suggestion}</span>
                        </button>
                    ))
                ) : (
                    <div className="flex items-start gap-2 text-sm text-green-700 p-2 rounded-md bg-green-50 border border-green-100">
                        <img src="https://api.iconify.design/lucide:party-popper.svg" alt="Success" className="h-4 w-4 mt-0.5 shrink-0" />
                        <span>Excellent! Your resume is optimized for ATS.</span>
                    </div>
                )}
            </div>

            <div className="mt-4 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                    className={cn("h-full transition-all duration-1000 ease-out", getProgressBarColor(atsScore))}
                    style={{ width: `${atsScore}%` }}
                />
            </div>
        </div>
    );
}
