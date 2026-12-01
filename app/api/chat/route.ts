import { getChatReply } from "@/lib/chat/answer";
import {
  MAX_CHAT_INPUT_LENGTH,
  MAX_SESSION_ID_LENGTH,
} from "@/lib/chat/constants";

function errorResponse(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("Request body must be valid JSON.");
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return errorResponse("Request body must be a JSON object.");
  }

  const { chatInput, sessionId } = body as Record<string, unknown>;

  if (typeof chatInput !== "string" || chatInput.trim() === "") {
    return errorResponse("chatInput is required.");
  }
  const question = chatInput.trim();
  if (question.length > MAX_CHAT_INPUT_LENGTH) {
    return errorResponse(
      `chatInput must be ${MAX_CHAT_INPUT_LENGTH} characters or fewer.`,
    );
  }

  if (typeof sessionId !== "string" || sessionId.trim() === "") {
    return errorResponse("sessionId is required.");
  }
  if (sessionId.trim().length > MAX_SESSION_ID_LENGTH) {
    return errorResponse(
      `sessionId must be ${MAX_SESSION_ID_LENGTH} characters or fewer.`,
    );
  }

  try {
    const reply = await getChatReply(question, sessionId.trim());
    return Response.json({ reply });
  } catch (error) {
    console.error("Chat reply failed:", error);
    return errorResponse(
      "The assistant is unavailable right now. Please try again.",
      502,
    );
  }
}
