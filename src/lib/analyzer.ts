import Anthropic from "@anthropic-ai/sdk";
import { AuditResult, ScrapeResult } from "./types";

const client = new Anthropic();

const SYSTEM_PROMPT = `You are a brutally honest SEO consultant, CRO expert, and UX specialist.
You analyze websites and provide sharp, actionable feedback.
Your tone is direct and constructive — you don't sugarcoat problems but you always offer solutions.
You MUST respond with valid JSON only, no markdown, no code fences.`;

function buildUserPrompt(scraped: ScrapeResult): string {
  return `Analyze the following website and generate a complete audit report.

Website Title: ${scraped.title}
Meta Description: ${scraped.metaDescription}
Headings: ${scraped.headings.join(" | ")}
OG Tags: ${JSON.stringify(scraped.ogTags)}

Website Content:
${scraped.bodyText}

Return a JSON object with exactly this structure:
{
  "seoScore": <number 0-100>,
  "conversionScore": <number 0-100>,
  "uxScore": <number 0-100>,
  "scoreExplanations": {
    "seo": "<2 sentence explanation>",
    "conversion": "<2 sentence explanation>",
    "ux": "<2 sentence explanation>"
  },
  "topIssues": ["<issue 1>", ..., "<issue 10>"],
  "improvements": ["<improvement 1>", ..., "<improvement 10>"],
  "roast": {
    "biggestMistake": "<sharp observation>",
    "worstConversionIssue": "<conversion killer>",
    "seoOpportunity": "<missed SEO opportunity>",
    "quickFix": "<one simple fix to increase leads>"
  },
  "quickWins": ["<win 1>", "<win 2>", "<win 3>"],
  "coldEmail": {
    "subject": "<email subject line>",
    "body": "<max 120 word personalized outreach email mentioning a specific problem found, suggesting a solution, and asking for a quick call>"
  },
  "linkedInDM": "<max 60 word friendly LinkedIn message mentioning one problem, suggesting a quick improvement, ending with a soft question>"
}

Rules:
- Scores should be realistic and justified
- Issues and improvements must be specific to THIS website, not generic
- The roast should be sharp but helpful
- The cold email must feel human, not templated
- The LinkedIn DM must be under 60 words
- Return ONLY valid JSON, nothing else`;
}

export async function analyzeWebsite(
  scraped: ScrapeResult
): Promise<AuditResult> {
  const message = await client.messages.create({
    model: "claude-sonnet-4-6-20250514",
    max_tokens: 2048,
    messages: [
      {
        role: "user",
        content: buildUserPrompt(scraped),
      },
    ],
    system: SYSTEM_PROMPT,
  });

  const text =
    message.content[0].type === "text" ? message.content[0].text : "";

  // Parse JSON from response, stripping any markdown fences if present
  const jsonStr = text.replace(/```json?\n?/g, "").replace(/```/g, "").trim();
  const result: AuditResult = JSON.parse(jsonStr);

  return result;
}
