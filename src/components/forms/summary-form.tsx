import React, { useState } from "react";
import { useResume } from "@/context/resume-context";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Wand2, Loader2 } from "lucide-react";
import { AIService } from "@/lib/ai-service";
import { cn } from "@/lib/utils";

export function SummaryForm() {
    const { resumeData, updateSummary } = useResume();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerateAI = async () => {
        setIsGenerating(true);
        try {
            // Use the first experience role or a generic fallback
            const jobTitle = resumeData.experience[0]?.role || "Professional";
            const summary = await AIService.generateSummary(jobTitle);
            updateSummary(summary);
        } catch (error) {
            console.error("AI Generation failed", error);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold font-serif text-primary">Professional Summary</h3>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleGenerateAI}
                    disabled={isGenerating}
                    className={cn("text-primary hover:text-primary/80 transition-all", isGenerating && "opacity-80")}
                >
                    {isGenerating ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Writing...
                        </>
                    ) : (
                        <>
                            <Wand2 className="mr-2 h-4 w-4" />
                            Auto-Write with AI
                        </>
                    )}
                </Button>
            </div>
            <div className="space-y-2">
                <Label htmlFor="summary">Summary</Label>
                <Textarea
                    id="summary"
                    value={resumeData.summary}
                    onChange={(e) => updateSummary(e.target.value)}
                    placeholder="Briefly describe your professional background and key achievements..."
                    className="h-32"
                />
            </div>
        </div>
    );
}
