import React from "react";
import { StepHeader } from "@/components/rb/step-header";

export default function Page() {
    return (
        <div className="max-w-3xl">
            <StepHeader
                title="05. Low Level Design"
                description="Detail component specifications and database schema."
            />
            <div className="prose max-w-none">
                <p>
                    Design the database schema (Users, Resumes, Templates).
                    Specify the props and state for key React components.
                </p>
            </div>
        </div>
    );
}
