"use client";

import React from "react";
import { ProjectProvider } from "@/context/project-context";
import { TopBar } from "@/components/rb/top-bar";
import { BuildPanel } from "@/components/rb/build-panel";
import { ProofFooter } from "@/components/rb/proof-footer";

export default function RBLayout({ children }: { children: React.ReactNode }) {
    return (
        <ProjectProvider>
            <div className="flex h-screen w-full flex-col overflow-hidden bg-background font-sans text-foreground">
                <TopBar />

                <div className="flex flex-1 overflow-hidden">
                    {/* Main Workspace (70%) */}
                    <main className="flex h-full w-[70%] flex-col overflow-hidden">
                        <div className="flex flex-1 flex-col overflow-y-auto">
                            <div className="min-h-full p-8 md:p-12 lg:px-16 lg:py-12">
                                {/* Context Header Area could go here if separate from page content */}
                                {children}
                            </div>
                        </div>
                        <ProofFooter />
                    </main>

                    {/* Secondary Build Panel (30%) */}
                    <aside className="h-full w-[30%] border-l bg-slate-50/50">
                        <BuildPanel />
                    </aside>
                </div>
            </div>
        </ProjectProvider>
    );
}
