export type PostTemplateRequest = {
  name: string;
  description: string;
  laplacianVarianceThreshold: number;
  schema: object;
  rules: any[];
}
