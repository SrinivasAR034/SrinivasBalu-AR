"use client";

import { useResume } from "@/context/resume-context";
import { ResumePreview } from "@/components/resume-preview";
import { Button } from "@/components/ui/button";
import { Printer, Copy, AlertTriangle, Edit } from "lucide-react";
import Link from "next/link";
import { generatePlainText } from "@/lib/utils";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toaster";
import { PreviewScore } from "@/components/preview-score";

export default function PreviewPage() {
  const { resumeData, selectedTemplate, setSelectedTemplate } = useResume();
  const [copied, setCopied] = useState(false);

  const isClassic = selectedTemplate === "classic";
  const isModern = selectedTemplate === "modern";
  const isMinimal = selectedTemplate === "minimal";

  // Validation
  const hasName = !!resumeData.personalInfo.fullName;
  const hasContent = resumeData.experience.length > 0 || resumeData.projects.length > 0;
  const isComplete = hasName && hasContent;

  const { toast } = useToast();

  const handlePrint = () => {
    toast("PDF export ready! Check your downloads.", "success");
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handleCopyText = () => {
    const text = generatePlainText(resumeData);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto flex gap-8 justify-center items-start">
        {/* LEFT COLUMN: Resume Preview & Toolbar */}
        <div className="flex flex-col items-center flex-1">
          <div className="mb-8 flex flex-col w-full max-w-[210mm] gap-4 print:hidden">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold font-serif text-slate-900">Resume Preview</h1>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 bg-white rounded-md border p-1">
                  {/* Mini Template Switcher */}
                  <Button
                    variant={isClassic ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedTemplate("classic")}
                    className="text-xs"
                  >
                    Classic
                  </Button>
                  <Button
                    variant={isModern ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedTemplate("modern")}
                    className="text-xs"
                  >
                    Modern
                  </Button>
                  <Button
                    variant={isMinimal ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedTemplate("minimal")}
                    className="text-xs"
                  >
                    Minimal
                  </Button>
                </div>

                <Link href="/builder">
                  <Button variant="default">
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Resume
                  </Button>
                </Link>

                <Button onClick={handleCopyText} variant="outline">
                  <Copy className="mr-2 h-4 w-4" />
                  {copied ? "Copied!" : "Copy Text"}
                </Button>

                <Button onClick={handlePrint} variant="outline">
                  <Printer className="mr-2 h-4 w-4" />
                  Print / Save PDF
                </Button>
              </div>
            </div>

            {!isComplete && (
              <div className="w-full bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-md flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <div>
                  <p className="font-semibold text-sm">Your resume may look incomplete.</p>
                  <p className="text-xs text-amber-700">
                    {!hasName && "Missing Name. "}
                    {!hasContent && "Add at least one project or experience."}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="w-[210mm] min-h-[297mm] bg-white shadow-2xl print:shadow-none print:w-full print:min-h-0 print:p-0">
            <ResumePreview />
          </div>
        </div>

        {/* RIGHT COLUMN: ATS Score Sidebar */}
        <div className="hidden xl:block w-96 shrink-0 sticky top-8 print:hidden">
          <PreviewScore />
        </div>
      </div>

      <style jsx global>{`
        @media print {
          @page {
            margin: 0;
            size: auto;
          }
           body {
            background: white;
          }
          nav, header, footer, button, .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
