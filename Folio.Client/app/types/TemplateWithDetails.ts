export type TemplateWithDetails = {
  id: string;
  name: string;
  description: string;
  laplacianVarianceThreshold: number;
  schema: string;
  rules: TemplateRule[];
  tokens: TemplateToken[];
  createdAt: string;
  updatedAt: string;
}

export type TemplateRule = {
  id: string;
  identifier: string;
  text: string;
  isActive: boolean;
}

export type TemplateToken = {
  id: string;
  createdAt: string;
  name: string;
  tokenHash: string;
  isActive: true;
}
