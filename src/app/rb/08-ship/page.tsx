import React from "react";
import { StepHeader } from "@/components/rb/step-header";

export default function Page() {
    return (
        <div className="max-w-3xl">
            <StepHeader
                title="08. Ship"
                description="Deploy the application to production."
            />
            <div className="prose max-w-none">
                <div className="space-y-6 text-slate-700">
                    <p>
                        Your AI Resume Builder is ready to go live! Follow these steps to deploy:
                    </p>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="rounded-lg border p-4 bg-white shadow-sm">
                            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                                ▲ Vercel (Recommended)
                            </h3>
                            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600">
                                <li>Push your code to GitHub.</li>
                                <li>Log in to Vercel and click "Add New Project".</li>
                                <li>Import your <code>ai-resume-builder</code> repo.</li>
                                <li>Keep default settings (Next.js preset).</li>
                                <li>Click <strong>Deploy</strong>.</li>
                            </ol>
                        </div>

                        <div className="rounded-lg border p-4 bg-white shadow-sm">
                            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                                ⚡ Netlify
                            </h3>
                            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600">
                                <li>Push your code to GitHub.</li>
                                <li>Log in to Netlify and "Import from Git".</li>
                                <li>Select your repository.</li>
                                <li>Build command: <code>npm run build</code></li>
                                <li>Output directory: <code>.next</code></li>
                                <li>Click <strong>Deploy Site</strong>.</li>
                            </ol>
                        </div>
                    </div>

                    <div className="rounded-md bg-blue-50 p-4 border border-blue-200">
                        <h4 className="font-semibold text-blue-900 mb-1">Pre-flight Checklist</h4>
                        <ul className="list-disc pl-5 text-sm text-blue-800 space-y-1">
                            <li>Verify <code>localStorage</code> persistence works in production build.</li>
                            <li>Test proper PDF printing (Ctrl+P / Cmd+P) styles.</li>
                            <li>Ensure exact ATS scoring logic (0-100).</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
