"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError("");

    try {
      // Step 1: Scrape
      const scrapeRes = await fetch("/api/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      if (!scrapeRes.ok) {
        const data = await scrapeRes.json();
        throw new Error(data.error || "Failed to fetch website");
      }

      const scraped = await scrapeRes.json();

      // Step 2: Analyze
      const analyzeRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(scraped),
      });

      if (!analyzeRes.ok) {
        const data = await analyzeRes.json();
        throw new Error(data.error || "Analysis failed");
      }

      const result = await analyzeRes.json();

      // Store result and navigate
      sessionStorage.setItem("auditResult", JSON.stringify(result));
      sessionStorage.setItem("auditUrl", url.trim());
      router.push("/results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <div className="mb-4 inline-block rounded-full bg-orange-500/10 px-4 py-1.5 text-sm text-orange-400 border border-orange-500/20">
        AI-Powered Website Audits
      </div>

      <h1 className="text-5xl md:text-7xl font-bold max-w-4xl leading-tight mb-6">
        Your Website Might Be{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
          Losing Customers.
        </span>
        <br />
        This AI Will Tell You Why.
      </h1>

      <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10">
        Paste any URL and get a brutally honest audit with SEO, conversion, and
        UX scores — plus actionable fixes in seconds.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-xl"
      >
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://yourwebsite.com"
          className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-lg"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold text-lg hover:from-orange-600 hover:to-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Roasting...
            </span>
          ) : (
            "Roast My Site"
          )}
        </button>
      </form>

      {error && (
        <p className="mt-4 text-red-400 text-sm max-w-md">{error}</p>
      )}

      <p className="mt-6 text-gray-600 text-sm">
        Free to use &bull; No signup required &bull; Results in seconds
      </p>
    </section>
  );
}
