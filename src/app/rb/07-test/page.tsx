import React from "react";
import { StepHeader } from "@/components/rb/step-header";

export default function Page() {
    return (
        <div className="max-w-3xl">
            <StepHeader
                title="07. Testing"
                description="Verify functionality and fix bugs."
            />
            <div className="prose max-w-none">
                <ul className="list-disc pl-5 space-y-2 text-slate-700">
                    <li>
                        <strong>Persistence Check:</strong> Fill out the form, refresh the page, and verify all data (including theme settings) remains intact.
                    </li>
                    <li>
                        <strong>ATS Scoring Logic:</strong>
                        <ul className="list-disc pl-5 mt-1 space-y-1 text-sm text-slate-600">
                            <li>Check that Summary &gt; 40 words increases score.</li>
                            <li>Add 2 projects to verify point increase.</li>
                            <li>Include numbers (e.g., "20%") in descriptions.</li>
                            <li>Verify the score normalizes to 100.</li>
                        </ul>
                    </li>
                    <li>
                        <strong>Live Preview:</strong>
                        <ul className="list-disc pl-5 mt-1 space-y-1 text-sm text-slate-600">
                            <li>Verify "Education" appears immediately after "Summary".</li>
                            <li>Ensure empty sections (like Skills) do not render headers.</li>
                            <li>Check strict/clean typography.</li>
                        </ul>
                    </li>
                    <li>
                        <strong>Responsiveness:</strong> Resize window to mobile view and ensure the builder panel stacks correctly above/below the preview.
                    </li>
                </ul>
            </div>
        </div>
    );
}
