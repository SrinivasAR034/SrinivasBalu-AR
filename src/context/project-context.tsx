"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export type StepId =
  | "01-problem"
  | "02-market"
  | "03-architecture"
  | "04-hld"
  | "05-lld"
  | "06-build"
  | "07-test"
  | "08-ship"
  | "proof";

export interface StepData {
  id: StepId;
  title: string;
  isLocked: boolean;
  status: "pending" | "in-progress" | "completed";
  artifact?: string; // The "Lovable link" or screenshot placeholder
}

// ...

interface ProofLinks {
  lovable: string;
  github: string;
  deploy: string;
}

interface ProjectContextType {
  currentStepId: StepId;
  steps: StepData[];
  markStepComplete: (stepId: StepId, artifact: string) => void;
  canProceed: boolean;
  goToNextStep: () => void;
  totalSteps: number;
  currentStepIndex: number;
  proofLinks: ProofLinks;
  updateProofLinks: (links: Partial<ProofLinks>) => void;
  checklist: boolean[];
  toggleChecklistItem: (index: number) => void;
  isShipped: boolean;
}

const STEPS: { id: StepId; title: string }[] = [
  { id: "01-problem", title: "Problem Statement" },
  { id: "02-market", title: "Market Research" },
  { id: "03-architecture", title: "Architecture" },
  { id: "04-hld", title: "High Level Design" },
  { id: "05-lld", title: "Low Level Design" },
  { id: "06-build", title: "Build" },
  { id: "07-test", title: "Test Checklist" },
  { id: "08-ship", title: "Ship" },
  { id: "proof", title: "Proof of Submission" },
];

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [steps, setSteps] = useState<StepData[]>(() => {
    // Initial state
    return STEPS.map((s, i) => ({
      ...s,
      isLocked: i > 0, // Lock all except first
      status: "pending",
    }));
  });

  const [proofLinks, setProofLinks] = useState<ProofLinks>({ lovable: "", github: "", deploy: "" });
  const [checklist, setChecklist] = useState<boolean[]>(new Array(10).fill(false));

  // Load steps
  useEffect(() => {
    const savedSteps = localStorage.getItem("rb_project_steps");
    if (savedSteps) {
      try {
        const parsed = JSON.parse(savedSteps);
        setSteps(prev => prev.map(p => {
          const found = parsed.find((s: StepData) => s.id === p.id);
          return found ? { ...p, ...found } : p;
        }));
      } catch (e) { console.error("Failed to parse steps", e); }
    }

    const savedProof = localStorage.getItem("rb_final_submission");
    if (savedProof) {
      try {
        const parsedItems = JSON.parse(savedProof);
        if (parsedItems.proofLinks) setProofLinks(parsedItems.proofLinks);
        if (parsedItems.checklist) setChecklist(parsedItems.checklist);
      } catch (e) {
        console.error("Failed to parse proof", e);
      }
    }
  }, []);

  // Save steps
  useEffect(() => {
    localStorage.setItem("rb_project_steps", JSON.stringify(steps));
  }, [steps]);

  // Save proof & checklist
  useEffect(() => {
    localStorage.setItem("rb_final_submission", JSON.stringify({ proofLinks, checklist }));
  }, [proofLinks, checklist]);

  const currentStepId = (pathname?.split("/").pop() as StepId) || "01-problem";
  const currentStepIndex = STEPS.findIndex((s) => s.id === currentStepId) + 1;

  // Logic for "Shipped" status
  // 1. All steps completed? (We ignore checking 'proof' step itself in 'steps' array if it's there? user: "Show all 8 steps")
  // The steps array has 9 items including "proof". Let's assume steps 1-8 need to be "completed".
  const stepsCompleted = steps.slice(0, 8).every(s => s.status === "completed");

  // 2. All 10 checklist items checked?
  const checklistCompleted = checklist.every(Boolean);

  // 3. All 3 proof links present?
  const proofCompleted = !!(proofLinks.lovable && proofLinks.github && proofLinks.deploy);

  const isShipped = stepsCompleted && checklistCompleted && proofCompleted;

  const currentStepData = steps.find((s) => s.id === currentStepId);
  const canProceed = currentStepData?.status === "completed" && !!currentStepData.artifact;

  const markStepComplete = (stepId: StepId, artifact: string) => {
    setSteps((prev) => {
      const newSteps = [...prev];
      const index = newSteps.findIndex((s) => s.id === stepId);
      if (index === -1) return prev;
      newSteps[index] = { ...newSteps[index], status: "completed", artifact };
      if (index + 1 < newSteps.length) {
        newSteps[index + 1] = { ...newSteps[index + 1], isLocked: false };
      }
      return newSteps;
    });
  };

  const goToNextStep = () => {
    const index = STEPS.findIndex((s) => s.id === currentStepId);
    if (index !== -1 && index + 1 < STEPS.length) {
      router.push(`/rb/${STEPS[index + 1].id}`);
    }
  };

  const updateProofLinks = (links: Partial<ProofLinks>) => {
    setProofLinks(prev => ({ ...prev, ...links }));
  };

  const toggleChecklistItem = (index: number) => {
    setChecklist(prev => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  return (
    <ProjectContext.Provider
      value={{
        currentStepId,
        steps,
        markStepComplete,
        canProceed,
        goToNextStep,
        totalSteps: 8,
        currentStepIndex: Math.min(currentStepIndex, 8),
        proofLinks,
        updateProofLinks,
        checklist,
        toggleChecklistItem,
        isShipped
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error("useProject must be used within a ProjectProvider");
  }
  return context;
}
