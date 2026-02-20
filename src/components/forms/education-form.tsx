"use client";

import React from "react";
import { useResume } from "@/context/resume-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";

export function EducationForm() {
    const { resumeData, addEducation, updateEducation, removeEducation } = useResume();
    const { education } = resumeData;

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold font-serif text-primary">Education</h3>
                <Button variant="outline" size="sm" onClick={addEducation}>
                    <Plus className="mr-2 h-4 w-4" /> Add
                </Button>
            </div>

            <div className="space-y-6">
                {education.map((edu) => (
                    <div key={edu.id} className="rounded-md border p-4 space-y-4 bg-muted/20">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label>School</Label>
                                <Input
                                    value={edu.school}
                                    onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                                    placeholder="University Name"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Degree</Label>
                                <Input
                                    value={edu.degree}
                                    onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                                    placeholder="B.S. Computer Science"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Year</Label>
                                <Input
                                    value={edu.year}
                                    onChange={(e) => updateEducation(edu.id, "year", e.target.value)}
                                    placeholder="2020"
                                />
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-destructive hover:text-destructive"
                                onClick={() => removeEducation(edu.id)}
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
