import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center py-24 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-6xl font-serif">
        Build a Resume That Gets Read.
      </h1>
      <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
        Create a professional, ATS-friendly resume in minutes. Intelligent, clean, and designed for impact.
      </p>
      <div className="mt-10 flex items-center justify-center gap-x-6">
        <Link
          href="/builder"
          className="rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary flex items-center gap-2"
        >
          Start Building <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/proof" className="text-sm font-semibold leading-6 text-foreground">
          View Proof <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
