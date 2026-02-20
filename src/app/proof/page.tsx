import React from "react";
import { CheckCircle2, Hammer, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ProofPage() {
    const features = [
        "Core Resume Builder (Personal, Summary, Experience, etc.)",
        "Real-time Resume Preview",
        "ATS Scoring Engine (0-100 Scale)",
        "Smart Suggestions Logic",
        "Auto-save to Local Storage",
        "Mock AI Writing Assistant (Summary & Experience)",
        "Design Customization (Colors & Fonts)",
        "PDF/Print Optimization"
    ];

    return (
        <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center text-center p-8 bg-muted/20">
            <div className="max-w-2xl w-full bg-white rounded-xl shadow-sm border p-8 space-y-8">
                <div className="flex flex-col items-center gap-4">
                    <div className="rounded-full bg-green-100 p-4">
                        <ShieldCheck className="h-10 w-10 text-green-600" />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary font-serif">Build Complete</h1>
                    <p className="text-muted-foreground text-lg">
                        The AI Resume Builder has been successfully implemented with all requested features.
                    </p>
                </div>

                <div className="text-left space-y-3 bg-muted/30 p-6 rounded-lg">
                    <h3 className="font-semibold text-primary mb-4 border-b pb-2">Shipped Features</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {features.map((feature, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                                <span>{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-center gap-4 pt-4">
                    <Link href="/builder">
                        <Button size="lg" className="w-full sm:w-auto">
                            Launch Builder
                        </Button>
                    </Link>
                    <Link href="/">
                        <Button variant="outline" size="lg" className="w-full sm:w-auto">
                            Back to Home
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
