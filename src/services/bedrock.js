import {
  BedrockRuntimeClient,
  InvokeModelWithResponseStreamCommand,
  InvokeModelCommand,
} from "@aws-sdk/client-bedrock-runtime";

const getClient = () => {
  const region = import.meta.env.VITE_AWS_REGION || "us-east-1";
  const accessKeyId = import.meta.env.VITE_AWS_ACCESS_KEY_ID;
  const secretAccessKey = import.meta.env.VITE_AWS_SECRET_ACCESS_KEY;
  const sessionToken = import.meta.env.VITE_AWS_SESSION_TOKEN;

  if (!accessKeyId || !secretAccessKey) {
    throw new Error(
      "AWS credentials not configured. Please set VITE_AWS_ACCESS_KEY_ID and VITE_AWS_SECRET_ACCESS_KEY in your .env file."
    );
  }

  const credentials = { accessKeyId, secretAccessKey };
  if (sessionToken) credentials.sessionToken = sessionToken;

  return new BedrockRuntimeClient({ region, credentials });
};

// Available Claude models on Bedrock
export const MODELS = {
  CLAUDE_3_5_SONNET: "anthropic.claude-3-5-sonnet-20241022-v2:0",
  CLAUDE_3_5_HAIKU: "anthropic.claude-3-5-haiku-20241022-v1:0",
  CLAUDE_3_SONNET: "anthropic.claude-3-sonnet-20240229-v1:0",
  CLAUDE_3_HAIKU: "anthropic.claude-3-haiku-20240307-v1:0",
};

/**
 * Invoke Claude on Bedrock with streaming response
 * @param {Array} messages - Chat message history [{role, content}]
 * @param {Object} options - Model options
 * @param {Function} onChunk - Callback called with each text chunk
 */
export async function invokeClaudeStream(messages, options = {}, onChunk) {
  const client = getClient();
  const {
    modelId = MODELS.CLAUDE_3_5_HAIKU,
    maxTokens = 1024,
    systemPrompt = "You are a helpful AI assistant.",
    temperature = 0.7,
  } = options;

  const payload = {
    anthropic_version: "bedrock-2023-05-31",
    max_tokens: maxTokens,
    temperature,
    system: systemPrompt,
    messages: messages.map(({ role, content }) => ({ role, content })),
  };

  const command = new InvokeModelWithResponseStreamCommand({
    modelId,
    contentType: "application/json",
    accept: "application/json",
    body: JSON.stringify(payload),
  });

  const response = await client.send(command);
  let fullText = "";

  for await (const event of response.body) {
    if (event.chunk?.bytes) {
      const chunk = JSON.parse(new TextDecoder().decode(event.chunk.bytes));
      if (chunk.type === "content_block_delta" && chunk.delta?.type === "text_delta") {
        fullText += chunk.delta.text;
        onChunk?.(chunk.delta.text, fullText);
      }
    }
  }

  return fullText;
}

/**
 * Invoke Claude on Bedrock without streaming
 * @param {Array} messages - Chat message history [{role, content}]
 * @param {Object} options - Model options
 */
export async function invokeClaude(messages, options = {}) {
  const client = getClient();
  const {
    modelId = MODELS.CLAUDE_3_5_HAIKU,
    maxTokens = 1024,
    systemPrompt = "You are a helpful AI assistant.",
    temperature = 0.7,
  } = options;

  const payload = {
    anthropic_version: "bedrock-2023-05-31",
    max_tokens: maxTokens,
    temperature,
    system: systemPrompt,
    messages: messages.map(({ role, content }) => ({ role, content })),
  };

  const command = new InvokeModelCommand({
    modelId,
    contentType: "application/json",
    accept: "application/json",
    body: JSON.stringify(payload),
  });

  const response = await client.send(command);
  const result = JSON.parse(new TextDecoder().decode(response.body));
  return result.content[0].text;
}
