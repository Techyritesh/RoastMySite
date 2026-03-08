import { NextRequest, NextResponse } from "next/server";
import { analyzeWebsite } from "@/lib/analyzer";
import { ScrapeResult } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const scraped: ScrapeResult = await req.json();

    if (!scraped.bodyText) {
      return NextResponse.json(
        { error: "No website content to analyze" },
        { status: 400 }
      );
    }

    const result = await analyzeWebsite(scraped);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "AI analysis failed. Please try again." },
      { status: 500 }
    );
  }
}
