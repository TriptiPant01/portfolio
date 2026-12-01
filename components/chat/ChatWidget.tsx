"use client";

import { MessageCircle, X } from "lucide-react";
import {
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  MAX_CHAT_INPUT_LENGTH,
  MAX_SESSION_ID_LENGTH,
} from "@/lib/chat/constants";

type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

const WELCOME_MESSAGE =
  "Hi! Ask me about Tripti's projects, skills or experience.";

const NETWORK_ERROR = "Couldn't reach the assistant. Please try again.";
const GENERIC_ERROR = "Something went wrong. Please try again.";

function createSessionId(): string {
  const id =
    globalThis.crypto?.randomUUID?.() ??
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return id.slice(0, MAX_SESSION_ID_LENGTH);
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "welcome", role: "assistant", text: WELCOME_MESSAGE },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inFlight = useRef(false);
  const sessionIdRef = useRef<string | null>(null);
  const messageCounter = useRef(0);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, loading]);

  function nextId() {
    messageCounter.current += 1;
    return `message-${messageCounter.current}`;
  }

  async function send(text: string) {
    const question = text.trim();
    if (!question || inFlight.current) return;

    // Created here, not during render, so the page can still be prerendered.
    sessionIdRef.current ??= createSessionId();

    inFlight.current = true;
    setError(null);
    setLoading(true);
    setInput("");
    setMessages((previous) => [
      ...previous,
      { id: nextId(), role: "user", text: question },
    ]);

    try {
      let response: Response;
      try {
        response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chatInput: question,
            sessionId: sessionIdRef.current,
          }),
        });
      } catch {
        throw new Error(NETWORK_ERROR);
      }

      const data: unknown = await response.json().catch(() => null);
      const reply =
        typeof data === "object" && data !== null && "reply" in data
          ? (data as { reply: unknown }).reply
          : undefined;

      if (!response.ok || typeof reply !== "string") {
        const apiError =
          typeof data === "object" && data !== null && "error" in data
            ? (data as { error: unknown }).error
            : undefined;
        throw new Error(typeof apiError === "string" ? apiError : GENERIC_ERROR);
      }

      setMessages((previous) => [
        ...previous,
        { id: nextId(), role: "assistant", text: reply },
      ]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : GENERIC_ERROR);
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    // Let the IME finish composing text (e.g. Japanese or Chinese input) before Enter sends.
    if (event.key !== "Enter" || event.nativeEvent.isComposing || event.keyCode === 229) {
      return;
    }
    event.preventDefault();
    void send(input);
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {open && (
        <section
          id={panelId}
          aria-label="Ask about Tripti"
          className="flex h-[min(34rem,calc(100dvh-6rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card"
        >
          <header className="flex items-start justify-between gap-3 border-b border-border p-4">
            <div>
              <h2 className="text-base font-semibold text-heading">Ask about Tripti</h2>
              <p className="text-sm text-body">Portfolio assistant</p>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              className="grid size-11 shrink-0 place-items-center rounded-full text-heading hover:bg-background"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div
            ref={listRef}
            role="log"
            aria-live="polite"
            aria-label="Messages"
            className="flex flex-1 flex-col gap-3 overflow-y-auto p-4"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={
                  message.role === "user"
                    ? "max-w-[85%] self-end rounded-2xl bg-primary px-4 py-2 text-sm text-on-primary"
                    : "max-w-[85%] self-start rounded-2xl border border-border bg-background px-4 py-2 text-sm text-body"
                }
              >
                <p className="whitespace-pre-line">{message.text}</p>
              </div>
            ))}
            {loading && (
              <p className="self-start text-sm text-body" role="status">
                Typing…
              </p>
            )}
          </div>

          {error && (
            <p role="alert" className="px-4 pb-2 text-sm text-primary">
              {error}
            </p>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex gap-2 border-t border-border p-3"
          >
            <input
              ref={inputRef}
              type="text"
              aria-label="Message"
              placeholder="Ask a question"
              maxLength={MAX_CHAT_INPUT_LENGTH}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              className="min-h-11 min-w-0 flex-1 rounded-pill border border-border bg-background px-4 text-sm text-heading placeholder:text-body"
            />
            <button
              type="submit"
              disabled={loading || input.trim() === ""}
              className="min-h-11 rounded-pill bg-primary px-4 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              Send
            </button>
          </form>
        </section>
      )}

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close chat" : "Open chat"}
        onClick={() => setOpen((value) => !value)}
        className="grid size-14 place-items-center rounded-full bg-primary text-on-primary shadow-card transition-colors hover:bg-primary-hover"
      >
        {open ? <X size={22} aria-hidden="true" /> : <MessageCircle size={22} aria-hidden="true" />}
      </button>
    </div>
  );
}
