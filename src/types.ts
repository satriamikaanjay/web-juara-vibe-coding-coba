export interface AnalysisResult {
  summary: string;
  trends: {
    title: string;
    description: string;
  }[];
  cleanup: {
    issuesResolved: string[];
    dataQualityScore: number;
    cleanedPreview: string;
  };
  recommendations: string[];
  rawAnalysis: string;
}

export type DataFormat = 'text' | 'json';
