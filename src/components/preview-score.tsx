"use client";

import React from "react";
import { useResume } from "@/context/resume-context";
import { Lightbulb, CheckCircle, AlertCircle, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export function PreviewScore() {
    const { atsScore, suggestions } = useResume();

    // Determine color based on score
    const getScoreColor = (score: number) => {
        if (score >= 71) return "text-green-600 stroke-green-600";
        if (score >= 41) return "text-amber-500 stroke-amber-500";
        return "text-red-500 stroke-red-500";
    };

    const getScoreLabel = (score: number) => {
        if (score >= 71) return "Strong Resume";
        if (score >= 41) return "Getting There";
        return "Needs Work";
    };

    const percentage = atsScore;
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;
    const colorClass = getScoreColor(atsScore);

    return (
        <div className="bg-white rounded-xl border shadow-sm p-6 space-y-6">
            <h3 className="font-semibold text-slate-900 border-b pb-4">ATS Analysis</h3>

            <div className="flex items-center gap-6">
                {/* Circular Progress */}
                <div className="relative h-24 w-24 shrink-0 flex items-center justify-center">
                    <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
                        {/* Background Circle */}
                        <circle
                            className="text-slate-100 stroke-current"
                            strokeWidth="8"
                            fill="transparent"
                            r={radius}
                            cx="50"
                            cy="50"
                        />
                        {/* Progress Circle */}
                        <circle
                            className={cn("transition-all duration-1000 ease-out", colorClass)}
                            strokeWidth="8"
                            strokeLinecap="round"
                            fill="transparent"
                            r={radius}
                            cx="50"
                            cy="50"
                            style={{
                                strokeDasharray: circumference,
                                strokeDashoffset: strokeDashoffset,
                            }}
                        />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className={cn("text-2xl font-bold", colorClass.split(" ")[0])}>
                            {atsScore}
                        </span>
                    </div>
                </div>

                {/* Score Text */}
                <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Score</span>
                    <span className={cn("text-lg font-bold", colorClass.split(" ")[0])}>
                        {getScoreLabel(atsScore)}
                    </span>
                    <span className="text-xs text-slate-500 mt-1">
                        {suggestions.length > 0 ? `${suggestions.length} improvements needed` : "Optimized"}
                    </span>
                </div>
            </div>

            {/* Checklist */}
            <div className="space-y-3">
                <h4 className="font-medium text-sm text-slate-700">Improvement Checklist</h4>
                {suggestions.length > 0 ? (
                    <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
                        {suggestions.map((suggestion, index) => (
                            <div key={index} className="flex items-start gap-2.5 text-sm text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                <Lightbulb className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                                <span>{suggestion}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center gap-3 text-sm text-green-700 bg-green-50 p-3 rounded-lg border border-green-100">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <div>
                            <span className="font-semibold">All set!</span>
                            <p className="text-xs mt-1">Your resume meets all our ATS criteria.</p>
                        </div>
                    </div>
                )}
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400 pt-4 border-t">
                <AlertCircle className="h-3 w-3" />
                Updates live as you edit
            </div>
        </div>
    );
}
