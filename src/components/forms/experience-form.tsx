"use client";

import React, { useState } from "react";
import { useResume } from "@/context/resume-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Wand2, Loader2 } from "lucide-react";
import { AIService } from "@/lib/ai-service";
import { cn, analyzeBulletPoints } from "@/lib/utils";

export function ExperienceForm() {
    const { resumeData, addExperience, updateExperience, removeExperience } = useResume();
    const { experience } = resumeData;
    const [generatingId, setGeneratingId] = useState<string | null>(null);

    const handleEnhance = async (id: string, role: string, currentDesc: string) => {
        setGeneratingId(id);
        try {
            const enhanced = await AIService.enhanceExperience(role || "Professional", currentDesc);
            updateExperience(id, "description", enhanced);
        } catch (error) {
            console.error("AI Enhancement failed", error);
        } finally {
            setGeneratingId(null);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold font-serif text-primary">Experience</h3>
                <Button variant="outline" size="sm" onClick={addExperience}>
                    <Plus className="mr-2 h-4 w-4" /> Add
                </Button>
            </div>

            <div className="space-y-6">
                {experience.map((exp) => (
                    <div key={exp.id} className="rounded-md border p-4 space-y-4 bg-muted/20">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label>Company</Label>
                                <Input
                                    value={exp.company}
                                    onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                                    placeholder="Company Name"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Role</Label>
                                <Input
                                    value={exp.role}
                                    onChange={(e) => updateExperience(exp.id, "role", e.target.value)}
                                    placeholder="Job Title"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Duration</Label>
                                <Input
                                    value={exp.duration}
                                    onChange={(e) => updateExperience(exp.id, "duration", e.target.value)}
                                    placeholder="Jan 2020 - Present"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <Label>Description</Label>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className={cn("h-6 text-xs text-primary hover:text-primary/80 hover:bg-primary/5", generatingId === exp.id && "opacity-70 cursor-not-allowed")}
                                    onClick={() => handleEnhance(exp.id, exp.role, exp.description)}
                                    disabled={generatingId === exp.id}
                                >
                                    {generatingId === exp.id ? (
                                        <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                                    ) : (
                                        <Wand2 className="mr-1 h-3 w-3" />
                                    )}
                                    Enhance with AI
                                </Button>
                            </div>
                            <Textarea
                                value={exp.description}
                                onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                                placeholder="Describe your responsibilities and achievements..."
                                className="min-h-[120px]"
                            />
                            {/* Guidance Logic */}
                            {exp.description && (
                                <div className="space-y-1 mt-2">
                                    {analyzeBulletPoints(exp.description).some(res => !res.hasActionVerb) && (
                                        <p className="text-xs text-amber-600 flex items-center gap-1">
                                            <span>💡</span>
                                            Start with a strong action verb.
                                        </p>
                                    )}
                                    {!analyzeBulletPoints(exp.description).some(res => res.hasNumbers) && (
                                        <p className="text-xs text-blue-600 flex items-center gap-1">
                                            <span>📊</span>
                                            Add measurable impact (numbers).
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-destructive hover:text-destructive"
                                onClick={() => removeExperience(exp.id)}
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
