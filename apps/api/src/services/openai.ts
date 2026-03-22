import { env } from "../config/env.js";

type JsonSchema = Record<string, unknown>;

export async function createStructuredCompletion<T>(prompt: string, schema: JsonSchema): Promise<T | null> {
  if (!env.OPENAI_API_KEY) {
    return null;
  }

  const response = await fetch(`${env.OPENAI_BASE_URL}/responses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: env.OPENAI_MODEL,
      input: prompt,
      text: {
        format: {
          type: "json_schema",
          name: "job_agent_payload",
          schema
        }
      }
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed with status ${response.status}`);
  }

  const data = (await response.json()) as {
    output_text?: string;
  };

  if (!data.output_text) {
    return null;
  }

  return JSON.parse(data.output_text) as T;
}
