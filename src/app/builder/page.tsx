"use client";

import React, { useState } from "react";
import { useResume } from "@/context/resume-context";
import { ResumePreview } from "@/components/resume-preview";
import { PersonalInfoForm } from "@/components/forms/personal-info-form";
import { SummaryForm } from "@/components/forms/summary-form";
import { EducationForm } from "@/components/forms/education-form";
import { ExperienceForm } from "@/components/forms/experience-form";
import { ProjectsForm } from "@/components/forms/projects-form";
import { SkillsForm } from "@/components/forms/skills-form";
import { Button } from "@/components/ui/button";
import { Wand2 } from "lucide-react";
import { ScoreCard } from "@/components/score-card";
import { ThemeSettings } from "@/components/theme-settings";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TemplateSelector } from "@/components/rb/template-selector";
import { ColorPicker } from "@/components/rb/color-picker";

export default function BuilderPage() {
    const { loadSampleData, selectedTemplate, setSelectedTemplate, themeColor, setThemeColor } = useResume();

    return (
        <div className="flex h-[calc(100vh-3.5rem)] w-full overflow-hidden">
            {/* Left Panel: Form Sections */}
            <div className="w-1/2 border-r bg-background lg:w-[40%] flex flex-col">
                <Tabs defaultValue="content" className="w-full flex-1 flex flex-col">
                    <div className="border-b px-6 py-2 bg-muted/40">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="content">Content</TabsTrigger>
                            <TabsTrigger value="design">Design</TabsTrigger>
                        </TabsList>
                    </div>

                    <TabsContent value="content" className="flex-1 overflow-y-auto p-6 focus-visible:outline-none focus-visible:ring-0">
                        <ScoreCard />

                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-2xl font-bold font-serif">Resume Details</h2>
                            <Button variant="outline" size="sm" onClick={loadSampleData}>
                                <Wand2 className="mr-2 h-4 w-4" />
                                Load Sample
                            </Button>
                        </div>

                        <div className="space-y-8 pb-20">
                            <PersonalInfoForm />
                            <SummaryForm />
                            <ExperienceForm />
                            <EducationForm />
                            <ProjectsForm />
                            <SkillsForm />
                        </div>
                    </TabsContent>

                    <TabsContent value="design" className="flex-1 overflow-y-auto p-6 focus-visible:outline-none focus-visible:ring-0">
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold font-serif">Customize Design</h2>
                            <p className="text-sm text-muted-foreground">
                                Personalize your resume's look and feel.
                            </p>
                        </div>
                        <ThemeSettings />
                    </TabsContent>
                </Tabs>
            </div>

            {/* Right Panel: Live Preview */}
            <div className="flex-1 bg-muted/30 overflow-y-auto flex flex-col items-center">
                {/* Design Toolbar */}
                <div className="w-full max-w-[210mm] sticky top-0 z-10 p-4 bg-white/80 backdrop-blur-sm border-b mb-8 shadow-sm rounded-b-lg space-y-4">
                    <div className="space-y-2">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Choose Template</h3>
                        <TemplateSelector selectedTemplate={selectedTemplate} onSelect={setSelectedTemplate} />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Accent Color</h3>
                        <ColorPicker selectedColor={themeColor} onSelect={setThemeColor} />
                    </div>
                </div>

                {/* Preview Page */}
                <div className="w-[210mm] min-h-[297mm] origin-top scale-[0.6] lg:scale-[0.75] xl:scale-[0.85] shadow-2xl transition-transform duration-200 mb-16">
                    <ResumePreview />
                </div>
            </div>
        </div>
    );
}
