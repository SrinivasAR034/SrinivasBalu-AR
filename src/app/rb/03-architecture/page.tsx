import React from "react";
import { StepHeader } from "@/components/rb/step-header";

export default function Page() {
    return (
        <div className="max-w-3xl">
            <StepHeader
                title="03. System Architecture"
                description="Design the high-level architecture of the system."
            />
            <div className="prose max-w-none">
                <p>
                    Define the tech stack (Next.js, Tailwind, etc.) and how components interact.
                    Draw a diagram showing the flow from user input to final resume generation.
                </p>
            </div>
        </div>
    );
}
