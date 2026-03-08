export interface AuditResult {
  seoScore: number;
  conversionScore: number;
  uxScore: number;
  scoreExplanations: {
    seo: string;
    conversion: string;
    ux: string;
  };
  topIssues: string[];
  improvements: string[];
  roast: {
    biggestMistake: string;
    worstConversionIssue: string;
    seoOpportunity: string;
    quickFix: string;
  };
  quickWins: string[];
  coldEmail: {
    subject: string;
    body: string;
  };
  linkedInDM: string;
}

export interface ScrapeResult {
  title: string;
  metaDescription: string;
  headings: string[];
  bodyText: string;
  ogTags: Record<string, string>;
}
