"use client";

import React, { useState } from "react";
import { useResume } from "@/context/resume-context";
import { TagInput } from "@/components/ui/tag-input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";

export function SkillsForm() {
    const { resumeData, updateSkills } = useResume();
    const { skills } = resumeData;
    const [isSuggesting, setIsSuggesting] = useState(false);

    const handleSuggestScores = () => {
        setIsSuggesting(true);
        setTimeout(() => {
            updateSkills("technical", ["TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"]);
            updateSkills("soft", ["Team Leadership", "Problem Solving"]);
            updateSkills("tools", ["Git", "Docker", "AWS"]);
            setIsSuggesting(false);
        }, 1000);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold font-serif text-primary">Skills</h3>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSuggestScores}
                    disabled={isSuggesting}
                >
                    {isSuggesting ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <Sparkles className="mr-2 h-4 w-4 text-amber-500" />
                    )}
                    Suggest Skills
                </Button>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <Label>Technical Skills</Label>
                        <span className="text-xs text-muted-foreground">{skills.technical.length} skills</span>
                    </div>
                    <TagInput
                        tags={skills.technical}
                        setTags={(tags) => updateSkills("technical", tags)}
                        placeholder="e.g. React, Python, SQL..."
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between">
                        <Label>Soft Skills</Label>
                        <span className="text-xs text-muted-foreground">{skills.soft.length} skills</span>
                    </div>
                    <TagInput
                        tags={skills.soft}
                        setTags={(tags) => updateSkills("soft", tags)}
                        placeholder="e.g. Communication, Leadership..."
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between">
                        <Label>Tools & Technologies</Label>
                        <span className="text-xs text-muted-foreground">{skills.tools.length} skills</span>
                    </div>
                    <TagInput
                        tags={skills.tools}
                        setTags={(tags) => updateSkills("tools", tags)}
                        placeholder="e.g. VS Code, Figma, Jira..."
                    />
                </div>
            </div>
        </div>
    );
}
