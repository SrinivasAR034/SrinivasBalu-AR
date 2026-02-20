import React from "react";
import { StepHeader } from "@/components/rb/step-header";

export default function Page() {
    return (
        <div className="max-w-3xl">
            <StepHeader
                title="01. The Problem"
                description="Define the core problem your AI Resume Builder solves."
            />
            <div className="prose max-w-none">
                <p>
                    Analyze the current market gap in resume building tools. Why do users struggle with existing solutions?
                    Focus on formatting issues, ATS compliance, and lack of AI-driven content optimization.
                </p>

                <h3>Key Questions to Answer:</h3>
                <ul>
                    <li>Who is the target audience?</li>
                    <li>What are the top 3 pain points?</li>
                    <li>How does value-based resume scanning work?</li>
                </ul>
            </div>
        </div>
    );
}
