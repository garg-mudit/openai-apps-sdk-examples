import { z } from 'zod';

export interface ToolHandlerMetadata {
  name: string;
  version: string;
  description: string;
  category: string;
  inputSchema: z.ZodSchema;
  outputSchema?: z.ZodSchema;
  requiredScopes: string[];
  complexity: 'simple' | 'moderate' | 'complex';
  tags: string[];
  since?: string;
  deprecated?: boolean;
  deprecationMessage?: string;
  _meta?: Record<string, string>;
}