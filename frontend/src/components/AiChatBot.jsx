
import { Send, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { motion } from "motion/react";

const FILE_EVENT_TYPES = new Set([
  "file_created",
  "file_updated",
  "file_deleted",
  "folder_created",
]);

function AiChat({ projectId, history = [], onFileEvent, onTreeRefresh }) {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const appendActivity = (msgId, label) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === msgId
          ? {
              ...m,
              activities: m.activities?.includes(label)
                ? m.activities
                : [...(m.activities || []), label],
            }
          : m
      )
    );
  };

  const handleChat = async () => {
    const trimmed = message.trim();
    if (!trimmed || isLoading) return;

    const baseUrl = (import.meta.env.VITE_BACKEND_URL || "").replace(/\/+$/, "");
    const url = `${baseUrl}/api/ai/chat`;

    const userMsgId = crypto.randomUUID();
    const assistantMsgId = crypto.randomUUID();

    setMessage("");
    setIsLoading(true);
    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: "user", content: trimmed },
      { id: assistantMsgId, role: "assistant", content: "", activities: [] },
    ]);

    let hasFileChanges = false;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream",
        },
        credentials: "include",
        body: JSON.stringify({
          projectId,
          message: trimmed,
          history,
        }),
      });

      if (!response.ok) {
        let msg = `AI request failed (${response.status})`;
        try {
          const errData = await response.json();
          msg = errData?.message || msg;
        } catch {
          // ignore non-JSON error body
        }
        throw new Error(msg);
      }

      if (!response.body) {
        throw new Error("AI streaming is not supported");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split("\n\n");
          buffer = events.pop() || "";

          for (const eventText of events) {
            if (!eventText.trim()) continue;

            let eventType = "message";
            let dataText = "";

            for (const rawLine of eventText.split("\n")) {
              const line = rawLine.trimEnd();
              if (line.startsWith("event:")) {
                eventType = line.slice(6).trim();
              } else if (line.startsWith("data:")) {
                dataText += line.slice(5).trim();
              }
            }

            if (!dataText) continue;

            let parsed;
            try {
              parsed = JSON.parse(dataText);
            } catch {
              parsed = { content: dataText };
            }

            if (eventType === "error") {
              throw new Error(parsed?.message || parsed?.content || "Stream error");
            }

            if (FILE_EVENT_TYPES.has(eventType)) {
              hasFileChanges = true;
              const itemName = parsed?.file?.name || parsed?.folder?.name || "";
              const actionLabel =
                eventType === "file_created"
                  ? `Created ${itemName || "file"}`
                  : eventType === "file_updated"
                  ? `Updated ${itemName || "file"}`
                  : eventType === "file_deleted"
                  ? `Deleted ${itemName || "file"}`
                  : `Created folder ${itemName || ""}`.trim();

              appendActivity(assistantMsgId, actionLabel);
              onFileEvent?.({ type: eventType, payload: parsed });
              onTreeRefresh?.(parsed);
              continue;
            }

            if (eventType === "tool_start" && parsed?.tool === "get_tree") {
              appendActivity(assistantMsgId, "Inspecting project tree...");
              continue;
            }

            if (eventType === "tool_result") {
              continue;
            }

            if (eventType === "done") {
              if (hasFileChanges) {
                onTreeRefresh?.({ type: "done", payload: parsed });
              }
              continue;
            }

            if (eventType === "message") {
              const chunk =
                typeof parsed === "string"
                  ? parsed
                  : parsed?.content ?? parsed?.delta ?? parsed?.token ?? "";

              if (chunk) {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantMsgId ? { ...m, content: m.content + chunk } : m
                  )
                );
              }
            }
          }
        }
      } finally {
        reader.releaseLock();
      }
    } catch (error) {
      console.error("Chat API Error:", error.message);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? { ...m, content: m.content || `Error: ${error.message}` }
            : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleChat();
    }
  };

  return (
    <div className="flex w-80 shrink-0 flex-col border border-white/[0.06] bg-[#111113]/90 backdrop-blur-xl">
      <div className="flex h-10 shrink-0 items-center gap-2 border-b border-white/[0.06] px-3">
        <Sparkles size={14} className="text-sky-400" />
        <span className="text-xs font-semibold tracking-wider text-zinc-300">
          VertexAI Chat
        </span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-3">
        {messages.length === 0 ? (
          <div className="mt-10 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.02]">
              <Sparkles size={32} className="text-sky-400" />
            </div>
            <p className="text-sm font-medium text-zinc-400">
              What do you want to build today?
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              Ask me to create or modify files or code.
            </p>
          </div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`rounded-lg px-3 py-2 text-[13px] whitespace-pre-wrap ${
                m.role === "user"
                  ? "ml-6 bg-sky-500/20 text-sky-100"
                  : "mr-4 border border-white/[0.06] bg-white/[0.03] text-zinc-200"
              }`}
            >
              {m.role === "assistant" && m.activities?.length > 0 && (
                <div className="mb-1.5 space-y-1">
                  {m.activities.map((act, idx) => (
                    <div
                      key={`${m.id}-act-${idx}`}
                      className="text-[11px] text-sky-300/90"
                    >
                      • {act}
                    </div>
                  ))}
                </div>
              )}
              {m.content ||
                (isLoading && m.role === "assistant" && !m.activities?.length
                  ? "Thinking..."
                  : "")}
            </div>
          ))
        )}
      </div>

      <div className="border-t border-white/[0.06] p-3">
        <div className="flex items-end gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] p-2 transition-colors focus-within:border-sky-400/40">
          <textarea
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            value={message}
            placeholder="Ask AI to build something..."
            rows={2}
            disabled={isLoading}
            className="flex-1 resize-none bg-transparent text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600"
          />
          <motion.button
            type="button"
            onClick={handleChat}
            disabled={isLoading || !message.trim()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-gradient-to-b from-sky-500 to-sky-600 text-white shadow-[0_1px_0_rgba(255,255,255,0.2)_inset] transition-opacity hover:from-sky-400 hover:to-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send size={16} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export default AiChat;