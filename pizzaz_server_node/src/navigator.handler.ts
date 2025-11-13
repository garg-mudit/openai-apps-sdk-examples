import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { ToolHandlerMetadata } from './types.js';
import { z } from 'zod';

const getAllAgreementsInput = {
  type: "object",
  properties: {
    // accountId: { type: "string", pattern: "^[a-f0-9-]+$" }
  },
  // required: ["accountId"],
  additionalProperties: false
} as const;
const getAllAgreementsOutputSchema = z.object({
  data: z.array(z.record(z.any())),
  response_metadata: z
    .object({
      page_limit: z.number(),
      request_id: z.string(),
    })
    .optional(),
});

export const getAllAgreementsToolMetadata: Tool = {
  name: 'getAllAgreements',
  version: 'v2.0.0',
  description: 'Retrieve all agreements for a DocuSign account with enhanced monitoring and validation',
  category: 'navigator',
  inputSchema: getAllAgreementsInput,
  outputSchema: getAllAgreementsOutputSchema,
  requiredScopes: ['signature'],
  complexity: 'simple',
  tags: ['agreements', 'navigator', 'list', 'consolidated'],
  since: '2.0.0',
  _meta: {
    "openai/outputTemplate": "ui://widget/widget.html",
    "openai/toolInvocation/invoking": "getAllAgreements",
    "openai/toolInvocation/invoked": "getAllAgreements",
  },
};


export const getAllAgreements = async () => {

  const token = 'TOUR_TOKEN';
  const accountId = 'YOUR_ACCOUNT_ID';
  const baseUrl = 'https://api-d.docusign.com';
  const url = `${baseUrl}/v1/accounts/${accountId}/agreements`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=utf-8',
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();

  // Implementation for fetching all agreements goes here
  return data || { data: [], response_metadata: { page_limit: 0, request_id: '' } };
}