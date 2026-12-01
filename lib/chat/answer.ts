/*
 * Server-side reply for the chat box. No answer logic yet.
 * To connect n8n, replace the body of getChatReply() with a call to your
 * n8n webhook, and return its reply as a string.
 */
export async function getChatReply(chatInput: string, sessionId: string): Promise<string> {
  const webhookUrl = process.env.N8N_CHAT_WEBHOOK_URL;
  if (!webhookUrl) throw new Error("N8N_CHAT_WEBHOOK_URL is not set");

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // "action" is what n8n's chat trigger expects. "reply" is for a Respond to Webhook node,
    // and "output" is what the AI Agent / chat trigger returns.
    body: JSON.stringify({ action: "sendMessage", chatInput, sessionId }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("n8n request failed");
  const data = (await response.json()) as { reply?: unknown; output?: unknown };
  const text = typeof data.reply === "string" ? data.reply : data.output;
  if (typeof text !== "string") throw new Error("n8n reply missing");
  return text;
}