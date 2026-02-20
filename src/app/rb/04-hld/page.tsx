import React from "react";
import { StepHeader } from "@/components/rb/step-header";

export default function Page() {
    return (
        <div className="max-w-3xl">
            <StepHeader
                title="04. High Level Design"
                description="Plan the data flow and key modules."
            />
            <div className="prose max-w-none">
                <p>
                    Break down the application into modules (Authentication, Resume Builder, Payment, Dashboard).
                    Define the API endpoints required.
                </p>
            </div>
        </div>
    );
}
