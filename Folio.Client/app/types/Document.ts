export type Document = {
  id: string;
  fileName: string;
  status: string;
  content: object;
  evaluations: Evalutaion[];
  templateName: string;
  createdAt: Date;
  exceptionMessage: string | null | undefined;
  inputTokenUsage: number;
  outputTokenUsage: number;
};

export type Evalutaion = {
  ruleIdentifier: string;
  ruleText: string;
  passed: boolean;
}
