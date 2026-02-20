import React from "react";
import { StepHeader } from "@/components/rb/step-header";

export default function Page() {
    return (
        <div className="max-w-3xl">
            <StepHeader
                title="02. Market Research"
                description="Analyze competitors and identify your unique value proposition."
            />
            <div className="prose max-w-none">
                <p>
                    Research existing tools like Resume.io, Zety, and Rezi.
                    Identify what features they offer and where they fall short.
                </p>
            </div>
        </div>
    );
}
