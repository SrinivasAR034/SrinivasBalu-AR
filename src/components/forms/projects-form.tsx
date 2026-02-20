"use client";

import React, { useState } from "react";
import { analyzeBulletPoints } from "@/lib/utils";
import { useResume } from "@/context/resume-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { TagInput } from "@/components/ui/tag-input";
import { Plus, Trash2, ChevronDown, ChevronUp, Github, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProjectsForm() {
    const { resumeData, addProject, updateProject, removeProject } = useResume();
    const { projects } = resumeData;
    const [expandedBlocks, setExpandedBlocks] = useState<string[]>([]);

    const toggleBlock = (id: string) => {
        setExpandedBlocks(prev =>
            prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
        );
    };

    // Description character limit
    const MAX_CHARS = 200;

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold font-serif text-primary">Projects</h3>
                <Button variant="outline" size="sm" onClick={() => {
                    addProject();
                    // Optional: auto-expand new item? 
                    // Need ID of new item but addProject is void. 
                    // User can expand manually.
                }}>
                    <Plus className="mr-2 h-4 w-4" /> Add
                </Button>
            </div>

            <div className="space-y-4">
                {projects.map((proj) => {
                    const isExpanded = expandedBlocks.includes(proj.id);
                    return (
                        <div key={proj.id} className="rounded-md border bg-white shadow-sm overflow-hidden">
                            {/* Header / Trigger */}
                            <div
                                className="flex items-center justify-between p-4 cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors"
                                onClick={() => toggleBlock(proj.id)}
                            >
                                <div className="font-medium text-slate-900">
                                    {proj.title || "Untitled Project"}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10 z-10"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeProject(proj.id);
                                        }}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                    {isExpanded ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                                </div>
                            </div>

                            {/* Content */}
                            {isExpanded && (
                                <div className="p-4 space-y-4 border-t">
                                    <div className="space-y-2">
                                        <Label>Project Title</Label>
                                        <Input
                                            value={proj.title}
                                            onChange={(e) => updateProject(proj.id, "title", e.target.value)}
                                            placeholder="My Awesome App"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Tech Stack</Label>
                                        <TagInput
                                            tags={proj.techStack || []}
                                            setTags={(tags) => updateProject(proj.id, "techStack", tags)}
                                            placeholder="React, Node.js, AWS..."
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label className="flex items-center gap-2">
                                                <Globe className="h-3 w-3" /> Live URL (Optional)
                                            </Label>
                                            <Input
                                                value={proj.liveUrl || ""}
                                                onChange={(e) => updateProject(proj.id, "liveUrl", e.target.value)}
                                                placeholder="https://myapp.com"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="flex items-center gap-2">
                                                <Github className="h-3 w-3" /> GitHub URL (Optional)
                                            </Label>
                                            <Input
                                                value={proj.githubUrl || ""}
                                                onChange={(e) => updateProject(proj.id, "githubUrl", e.target.value)}
                                                placeholder="github.com/username/repo"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <Label>Description</Label>
                                            <span className={cn("text-xs", (proj.description?.length || 0) > MAX_CHARS ? "text-red-500 font-bold" : "text-slate-500")}>
                                                {proj.description?.length || 0}/{MAX_CHARS}
                                            </span>
                                        </div>
                                        <Textarea
                                            value={proj.description}
                                            onChange={(e) => updateProject(proj.id, "description", e.target.value)}
                                            placeholder="What did you build and what technologies did you use?"
                                            className="min-h-[100px]"
                                        />
                                        {/* Guidance Logic */}
                                        {proj.description && (
                                            <div className="space-y-1">
                                                {analyzeBulletPoints(proj.description).some(res => !res.hasActionVerb) && (
                                                    <p className="text-xs text-amber-600 flex items-center gap-1">
                                                        <span>💡</span>
                                                        Start with a strong action verb.
                                                    </p>
                                                )}
                                                {!analyzeBulletPoints(proj.description).some(res => res.hasNumbers) && (
                                                    <p className="text-xs text-blue-600 flex items-center gap-1">
                                                        <span>📊</span>
                                                        Add measurable impact (numbers).
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
