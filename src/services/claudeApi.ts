// Claude API client supporting Claude 3.5 Sonnet / Claude 3.7 Sonnet / claude-sonnet-4-6 via /v1/messages format

export interface ClaudeMessagePayload {
  role: 'user' | 'assistant';
  content: string;
}

export interface ClaudeRequestOptions {
  apiKey: string;
  model?: string;
  systemPrompt?: string;
  messages: ClaudeMessagePayload[];
  maxTokens?: number;
  temperature?: number;
}

export async function sendClaudeMessage({
  apiKey,
  model = 'claude-3-7-sonnet-20250219',
  systemPrompt,
  messages,
  maxTokens = 2000,
  temperature = 0.7,
}: ClaudeRequestOptions): Promise<string> {
  if (!apiKey || apiKey.trim() === '') {
    throw new Error('No Anthropic API Key provided.');
  }

  const endpoint = 'https://api.anthropic.com/v1/messages';

  const body: any = {
    model: model || 'claude-3-7-sonnet-20250219',
    max_tokens: maxTokens,
    temperature,
    messages: messages.map(m => ({
      role: m.role,
      content: m.content
    }))
  };

  if (systemPrompt) {
    body.system = systemPrompt;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey.trim(),
      'anthropic-version': '2023-06-01',
      'dangerously-allow-browser': 'true' // standard Anthropic client flag for direct web calls
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    let errorDetail = '';
    try {
      const errJson = await response.json();
      errorDetail = errJson?.error?.message || response.statusText;
    } catch {
      errorDetail = response.statusText;
    }
    throw new Error(`Claude API Error (${response.status}): ${errorDetail}`);
  }

  const data = await response.json();
  if (data?.content && Array.isArray(data.content)) {
    return data.content
      .filter((block: any) => block.type === 'text')
      .map((block: any) => block.text)
      .join('\n');
  }

  return 'No response text received from Claude.';
}
