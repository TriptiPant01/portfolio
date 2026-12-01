"use client";

import { MessageCircle, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

/** Chat is not connected yet. It shows "Coming soon" and sends nothing. */
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {open && (
        <section
          id={panelId}
          aria-label="Chat"
          className="flex w-[min(20rem,calc(100vw-2rem))] flex-col gap-4 rounded-card border border-border bg-surface p-5 shadow-card"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-heading">Chat</h2>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              className="grid size-11 place-items-center rounded-full hover:bg-background"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <p className="text-sm">Coming soon. The chat assistant isn&apos;t connected yet.</p>
          <form className="flex gap-2" onSubmit={(event) => event.preventDefault()}>
            <input
              type="text"
              aria-label="Message"
              placeholder="Message"
              disabled
              className="min-h-11 min-w-0 flex-1 rounded-pill border border-border bg-background px-4 text-sm text-heading disabled:opacity-60"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled
              className="min-h-11 rounded-pill bg-primary px-4 text-sm font-semibold text-on-primary disabled:opacity-60"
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
