// import { FileMinus, FilePen, FilePlus2, FolderPlus, Send, Sparkles } from "lucide-react";
// import React, { useState } from "react";
// import { AnimatePresence, motion } from "motion/react";

// const FILE_EVENT_TYPES = new Set([
//   "file_created",
//   "file_updated",
//   "file_deleted",
//   "folder_created",
// ]);

// const TOOL_META = {
//   folder_created: {
//     icon: FolderPlus,
//     color: "text-sky-400",
//     label: "Created folder",
//   },
//   file_created: {
//     icon: FilePlus2,
//     color: "text-emerald-400",
//     label: "Created file",
//   },
//   file_updated: {
//     icon: FilePen,
//     color: "text-amber-400",
//     label: "Updated file",
//   },
//   file_deleted: {
//     icon: FileMinus,
//     color: "text-red-400",
//     label: "Deleted file",
//   },
// };

// const ToolBadge = ({ toolType, detail }) => {
//   const meta = TOOL_META[toolType];
//   if (!meta) return null;

//   const Icon = meta.icon;
//   const name =
//     detail?.file?.name ||
//     detail?.folder?.name ||
//     detail?.name ||
//     "";

//   return (
//     <motion.div
//       layout
//       initial={{ opacity: 0, y: 6 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -4 }}
//       className="flex items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1.5 text-xs text-zinc-300"
//     >
//       <Icon size={14} className={`shrink-0 ${meta.color}`} />
//       <span className="font-medium">{meta.label}</span>
//       {name && (
//         <span className="truncate font-mono text-[11px] text-zinc-400">
//           {name}
//         </span>
//       )}
//     </motion.div>
//   );
// };

// function AiChatBot({ projectId, history = [], onFileEvent, onTreeRefresh }) {
//   const [messages, setMessages] = useState([]);
//   const [message, setMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const onEvent = (toolType, data) => {
//     if (!(toolType in TOOL_META)) return;

//     setMessages((prev) => [
//       ...prev,
//       {
//         id: crypto.randomUUID(),
//         role: "tool",
//         toolType,
//         detail: data,
//       },
//     ]);
//     onFileEvent?.({ type: toolType, payload: data });
//     onTreeRefresh?.(data);
//   };

//   const handleChat = async () => {
//     const trimmed = message.trim();
//     if (!trimmed || isLoading) return;

//     const baseUrl = (import.meta.env.VITE_BACKEND_URL || "").replace(/\/+$/, "");
//     const url = `${baseUrl}/api/ai/chat`;

//     const userMsgId = crypto.randomUUID();
//     const assistantMsgId = crypto.randomUUID();

//     const conversationHistory =
//       history.length > 0
//         ? history
//         : messages
//             .filter((m) => m.content && (m.role === "user" || m.role === "assistant"))
//             .map((m) => ({ role: m.role, content: m.content }));

//     setMessage("");
//     setIsLoading(true);
//     setMessages((prev) => [
//       ...prev,
//       { id: userMsgId, role: "user", content: trimmed },
//       { id: assistantMsgId, role: "assistant", content: "" },
//     ]);

//     let hasFileChanges = false;

//     try {
//       const response = await fetch(url, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "text/event-stream",
//         },
//         credentials: "include",
//         body: JSON.stringify({
//           projectId,
//           message: trimmed,
//           history: conversationHistory,
//         }),
//       });

//       if (!response.ok) {
//         let msg = `AI request failed (${response.status})`;
//         try {
//           const errData = await response.json();
//           msg = errData?.message || msg;
//         } catch {
//           // ignore non-JSON error body
//         }
//         throw new Error(msg);
//       }

//       if (!response.body) {
//         throw new Error("AI streaming is not supported");
//       }

//       const reader = response.body.getReader();
//       const decoder = new TextDecoder();
//       let buffer = "";

//       try {
//         while (true) {
//           const { value, done } = await reader.read();
//           if (done) break;

//           buffer += decoder.decode(value, { stream: true });
//           const events = buffer.split("\n\n");
//           buffer = events.pop() || "";

//           for (const eventText of events) {
//             if (!eventText.trim()) continue;

//             let eventType = "message";
//             let dataText = "";

//             for (const rawLine of eventText.split("\n")) {
//               const line = rawLine.trimEnd();
//               if (line.startsWith("event:")) {
//                 eventType = line.slice(6).trim();
//               } else if (line.startsWith("data:")) {
//                 dataText += line.slice(5).trim();
//               }
//             }

//             if (!dataText) continue;

//             let data;
//             try {
//               data = JSON.parse(dataText);
//             } catch {
//               data = { content: dataText };
//             }

//             if (eventType === "error") {
//               throw new Error(
//                 data?.message || data?.messages || data?.content || "Stream error"
//               );
//             }

//             if (FILE_EVENT_TYPES.has(eventType)) {
//               hasFileChanges = true;
//               onEvent(eventType, data);
//               continue;
//             }

//             if (eventType === "done") {
//               if (hasFileChanges) {
//                 onTreeRefresh?.({ type: "done", payload: data });
//               }
//               continue;
//             }

//             if (eventType === "message") {
//               const chunk =
//                 typeof data === "string"
//                   ? data
//                   : data?.content ?? data?.delta ?? data?.token ?? "";

//               if (chunk) {
//                 setMessages((prev) =>
//                   prev.map((m) =>
//                     m.id === assistantMsgId ? { ...m, content: m.content + chunk } : m
//                   )
//                 );
//               }
//             }
//           }
//         }
//       } finally {
//         reader.releaseLock();
//       }
//     } catch (error) {
//       console.error("Chat API Error:", error.message);
//       setMessages((prev) =>
//         prev.map((m) =>
//           m.id === assistantMsgId
//             ? { ...m, content: m.content || `Error: ${error.message}` }
//             : m
//         )
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleChat();
//     }
//   };

//   return (
//     <div className="flex w-80 shrink-0 flex-col border border-white/[0.06] bg-[#111113]/90 backdrop-blur-xl">
//       <div className="flex h-10 shrink-0 items-center gap-2 border-b border-white/[0.06] px-3">
//         <Sparkles size={14} className="text-sky-400" />
//         <span className="text-xs font-semibold tracking-wider text-zinc-300">
//           VertexAI Chat
//         </span>
//       </div>

//       <div className="flex-1 space-y-3 overflow-y-auto p-3">
//         {messages.length === 0 && (
//           <div className="mt-10 text-center">
//             <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.02]">
//               <Sparkles size={32} className="text-sky-400" />
//             </div>
//             <p className="text-sm font-medium text-zinc-400">
//               What do you want to build today?
//             </p>
//             <p className="mt-1 text-sm text-zinc-400">
//               Ask me to create or modify files or code.
//             </p>
//           </div>
//         )}

//         <AnimatePresence initial={false}>
//           {messages.map((msg, i) => {
//             if (msg.role === "tool") {
//               return (
//                 <ToolBadge
//                   key={msg.id || i}
//                   toolType={msg.toolType}
//                   detail={msg.detail}
//                 />
//               );
//             }

//             if (msg.role === "user") {
//               return (
//                 <div
//                   key={msg.id || i}
//                   className="ml-6 rounded-lg bg-sky-500/20 px-3 py-2 text-[13px] whitespace-pre-wrap text-sky-100"
//                 >
//                   {msg.content}
//                 </div>
//               );
//             }

//             if (!msg.content && !isLoading) return null;

//             return (
//               <div
//                 key={msg.id || i}
//                 className="mr-4 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-[13px] whitespace-pre-wrap text-zinc-200"
//               >
//                 {msg.content || "Thinking..."}
//               </div>
//             );
//           })}
//         </AnimatePresence>
//       </div>

//       <div className="border-t border-white/[0.06] p-3">
//         <div className="flex items-end gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] p-2 transition-colors focus-within:border-sky-400/40">
//           <textarea
//             onChange={(e) => setMessage(e.target.value)}
//             onKeyDown={handleKeyDown}
//             value={message}
//             placeholder="Ask AI to build something..."
//             rows={2}
//             disabled={isLoading}
//             className="flex-1 resize-none bg-transparent text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600"
//           />
//           <motion.button
//             type="button"
//             onClick={handleChat}
//             disabled={isLoading || !message.trim()}
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-gradient-to-b from-sky-500 to-sky-600 text-white shadow-[0_1px_0_rgba(255,255,255,0.2)_inset] transition-opacity hover:from-sky-400 hover:to-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
//           >
//             <Send size={16} />
//           </motion.button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AiChatBot;
import {
  FileMinus,
  FilePen,
  FilePlus2,
  FolderPlus,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const FILE_EVENT_TYPES = new Set([
  "file_created",
  "file_updated",
  "file_deleted",
  "folder_created",
]);

const TOOL_META = {
  folder_created: {
    icon: FolderPlus,
    color: "text-sky-400",
    label: "Created folder",
  },
  file_created: {
    icon: FilePlus2,
    color: "text-emerald-400",
    label: "Created file",
  },
  file_updated: {
    icon: FilePen,
    color: "text-amber-400",
    label: "Updated file",
  },
  file_deleted: {
    icon: FileMinus,
    color: "text-red-400",
    label: "Deleted file",
  },
};

const ToolBadge = ({ toolType, detail }) => {
  const meta = TOOL_META[toolType];
  if (!meta) return null;

  const Icon = meta.icon;
  const name =
    detail?.file?.name || detail?.folder?.name || detail?.name || "";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      className="flex items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1.5 text-xs text-zinc-300"
    >
      <Icon size={14} className={`shrink-0 ${meta.color}`} />
      <span className="shrink-0 font-medium">{meta.label}</span>
      {name && (
        <span className="truncate font-mono text-[11px] text-zinc-400">
          {name}
        </span>
      )}
    </motion.div>
  );
};

function AiChatBot({
  projectId,
  history = [],
  onFileEvent,
  onTreeRefresh,
  onClose,
}) {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onEvent = (toolType, data) => {
    if (!(toolType in TOOL_META)) return;

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: "tool",
        toolType,
        detail: data,
      },
    ]);
    onFileEvent?.({ type: toolType, payload: data });
    onTreeRefresh?.(data);
  };

  const handleChat = async () => {
    const trimmed = message.trim();
    if (!trimmed || isLoading) return;

    const baseUrl = (import.meta.env.VITE_BACKEND_URL || "").replace(
      /\/+$/,
      ""
    );
    const url = `${baseUrl}/api/ai/chat`;

    const userMsgId = crypto.randomUUID();
    const assistantMsgId = crypto.randomUUID();

    const conversationHistory =
      history.length > 0
        ? history
        : messages
            .filter(
              (m) => m.content && (m.role === "user" || m.role === "assistant")
            )
            .map((m) => ({ role: m.role, content: m.content }));

    setMessage("");
    setIsLoading(true);
    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: "user", content: trimmed },
      { id: assistantMsgId, role: "assistant", content: "" },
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
          history: conversationHistory,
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

            let data;
            try {
              data = JSON.parse(dataText);
            } catch {
              data = { content: dataText };
            }

            if (eventType === "error") {
              throw new Error(
                data?.message ||
                  data?.messages ||
                  data?.content ||
                  "Stream error"
              );
            }

            if (FILE_EVENT_TYPES.has(eventType)) {
              hasFileChanges = true;
              onEvent(eventType, data);
              continue;
            }

            if (eventType === "done") {
              if (hasFileChanges) {
                onTreeRefresh?.({ type: "done", payload: data });
              }
              continue;
            }

            if (eventType === "message") {
              const chunk =
                typeof data === "string"
                  ? data
                  : data?.content ?? data?.delta ?? data?.token ?? "";

              if (chunk) {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantMsgId
                      ? { ...m, content: m.content + chunk }
                      : m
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
    <div className="flex h-full w-full shrink-0 flex-col border-l border-white/[0.06] bg-[#111113]/90 backdrop-blur-xl md:w-80 lg:w-96">
      <div className="flex h-10 shrink-0 items-center justify-between border-b border-white/[0.06] px-3">
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-sky-400" />
          <span className="text-xs font-semibold tracking-wider text-zinc-300">
            VertexAI Chat
          </span>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI chat"
            className="cursor-pointer rounded p-1 text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-200"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3">
        {messages.length === 0 && (
          <div className="mt-8 px-2 text-center sm:mt-10">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.02]">
              <Sparkles size={28} className="text-sky-400" />
            </div>
            <p className="text-sm font-medium text-zinc-400">
              What do you want to build today?
            </p>
            <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
              Ask me to create or modify files or code.
            </p>
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((msg, i) => {
            if (msg.role === "tool") {
              return (
                <ToolBadge
                  key={msg.id || i}
                  toolType={msg.toolType}
                  detail={msg.detail}
                />
              );
            }

            if (msg.role === "user") {
              return (
                <div
                  key={msg.id || i}
                  className="ml-4 rounded-lg bg-sky-500/20 px-3 py-2 text-[13px] whitespace-pre-wrap break-words text-sky-100 sm:ml-6"
                >
                  {msg.content}
                </div>
              );
            }

            if (!msg.content && !isLoading) return null;

            return (
              <div
                key={msg.id || i}
                className="mr-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-[13px] whitespace-pre-wrap break-words text-zinc-200 sm:mr-4"
              >
                {msg.content || "Thinking..."}
              </div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="shrink-0 border-t border-white/[0.06] p-2.5 sm:p-3">
        <div className="flex items-end gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] p-2 transition-colors focus-within:border-sky-400/40">
          <textarea
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            value={message}
            placeholder="Ask AI to build something..."
            rows={2}
            disabled={isLoading}
            className="min-w-0 flex-1 resize-none bg-transparent text-[13px] text-zinc-200 outline-none placeholder:text-zinc-600"
          />
          <motion.button
            type="button"
            onClick={handleChat}
            disabled={isLoading || !message.trim()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Send message"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md bg-gradient-to-b from-sky-500 to-sky-600 text-white shadow-[0_1px_0_rgba(255,255,255,0.2)_inset] transition-opacity hover:from-sky-400 hover:to-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send size={16} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export default AiChatBot;