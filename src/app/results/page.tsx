"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AuditResult } from "@/lib/types";
import ScoreCard from "@/components/dashboard/ScoreCard";
import IssuesList from "@/components/dashboard/IssuesList";
import Suggestions from "@/components/dashboard/Suggestions";
import RoastSection from "@/components/dashboard/RoastSection";
import OutreachSection from "@/components/dashboard/OutreachSection";
import QuickWins from "@/components/dashboard/QuickWins";

export default function ResultsPage() {
  const [result, setResult] = useState<AuditResult | null>(null);
  const [url, setUrl] = useState("");
  const router = useRouter();

  useEffect(() => {
    const stored = sessionStorage.getItem("auditResult");
    const storedUrl = sessionStorage.getItem("auditUrl");
    if (!stored) {
      router.push("/");
      return;
    }
    setResult(JSON.parse(stored));
    setUrl(storedUrl || "");
  }, [router]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-2 border-orange-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <main className="min-h-screen py-10 px-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Audit Results</h1>
          <p className="text-gray-400 text-sm mt-1 break-all">{url}</p>
        </div>
        <button
          onClick={() => router.push("/")}
          className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-sm font-medium"
        >
          Roast Another Site
        </button>
      </div>

      {/* Scores */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <ScoreCard
          label="SEO Score"
          score={result.seoScore}
          explanation={result.scoreExplanations.seo}
        />
        <ScoreCard
          label="Conversion Score"
          score={result.conversionScore}
          explanation={result.scoreExplanations.conversion}
        />
        <ScoreCard
          label="UX Score"
          score={result.uxScore}
          explanation={result.scoreExplanations.ux}
        />
      </div>

      {/* Roast */}
      <div className="mb-10">
        <RoastSection roast={result.roast} />
      </div>

      {/* Quick Wins */}
      <div className="mb-10">
        <QuickWins wins={result.quickWins} />
      </div>

      {/* Issues + Suggestions */}
      <div className="grid lg:grid-cols-2 gap-6 mb-10">
        <IssuesList issues={result.topIssues} />
        <Suggestions improvements={result.improvements} />
      </div>

      {/* Outreach */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-6">Outreach Templates</h2>
        <OutreachSection
          coldEmail={result.coldEmail}
          linkedInDM={result.linkedInDM}
        />
      </div>
    </main>
  );
}
