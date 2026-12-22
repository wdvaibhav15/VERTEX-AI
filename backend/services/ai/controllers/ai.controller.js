// import { AIMessage, HumanMessage } from "@langchain/core/messages";
// import { graph } from "../graph/graph.js";

// const buildHistory = (history) => {
//   if (!Array.isArray(history)) {
//     return [];
//   }
//   const recent = history.slice(-6);
//   return recent
//     .filter(
//       (msg) =>
//         msg?.content &&
//         (msg.role === "user" || msg.role === "assistant")
//     )
//     .map((msg) => {
//       if (msg.role === "user") {
//         return new HumanMessage(msg.content);
//       }
//       return new AIMessage(msg.content);
//     });
// };

// const sendEvent = (res, type, data) => {
//   if (res.writableEnded || res.destroyed) {
//     return false;
//   }

//   try {
//     res.write(`event:${type}\n`);
//     res.write(`data:${JSON.stringify(data || {})}\n\n`);
//     return true;
//   } catch (error) {
//     console.error(`send server error: ${error}`);
//     return false;
//   }
// };

// export const chat = async (req, res) => {
//   let disconnected = false;
//   try {
//     const { projectId, message, history = [] } = req.body || {};
//     const userId = req.get("x-user-id") || req.headers["x-user-id"];

//     if (!projectId) {
//       return res.status(400).json({ message: "project id is not found" });
//     }
//     if (!message) {
//       return res.status(400).json({ message: "message not found" });
//     }

//     res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
//     res.setHeader("Cache-Control", "no-cache, no-transform");
//     res.setHeader("Connection", "keep-alive");
//     res.setHeader("X-Accel-Buffering", "no");
//     res.flushHeaders?.();

//     res.once("close", () => {
//       if (!res.writableEnded) {
//         disconnected = true;
//         console.log("AI CLIENT DISCONNECTED");
//       }
//     });

//     sendEvent(res, "start", {
//       success: true,
//       messages: "AI Started",
//     });

//     const graphData = graph({ projectId, userId });
//     const messages = buildHistory(history);
//     messages.push(new HumanMessage(message.trim()));

//     const stream = await graphData.stream(
//       { messages },
//       {
//         streamMode: "updates",
//         recursionLimit: 40,
//       }
//     );

//     let finalMessage = "";
//     for await (const chunk of stream) {
//       if (disconnected || res.writableEnded) {
//         break;
//       }

//       if (chunk?.agent) {
//         const agentMessages = chunk.agent?.messages || [];
//         const last = agentMessages[agentMessages.length - 1];
//         if (!last) {
//           continue;
//         }

//         if (Array.isArray(last.tool_calls) && last.tool_calls.length > 0) {
//           for (const call of last.tool_calls) {
//             sendEvent(res, "tool_start", {
//               tool: call.name,
//               args: call.args || {},
//             });
//           }
//           continue;
//         }

//         let content = "";
//         if (typeof last.content === "string") {
//           content = last.content;
//         } else if (Array.isArray(last.content)) {
//           content = last.content
//             .filter((item) => item?.type === "text")
//             .map((item) => item.text || "")
//             .join("");
//         }

//         if (content) {
//           finalMessage += content;
//           sendEvent(res, "message", { content });
//         }
//       }

//       if (chunk?.tools) {
//         const toolMessages = chunk.tools?.messages || [];
//         for (const toolMessage of toolMessages) {
//           const rawContent = toolMessage?.content;
//           let result = null;

//           if (typeof rawContent === "string") {
//             try {
//               result = JSON.parse(rawContent);
//             } catch {
//               result = rawContent;
//             }
//           } else {
//             result = rawContent ?? null;
//           }

//           if (result && typeof result === "object" && result.operation) {
//             sendEvent(res, result.operation, result);
//             continue;
//           }

//           sendEvent(
//             res,
//             "tool_result",
//             typeof rawContent === "string"
//               ? rawContent
//               : JSON.stringify(rawContent ?? "")
//           );
//         }
//       }
//     }

//     if (!disconnected && !res.writableEnded) {
//       sendEvent(res, "done", {
//         success: true,
//         messages: finalMessage || "done",
//       });
//       res.end();
//     }
//   } catch (error) {
//     console.error("AI stream error:", error);
//     if (disconnected) {
//       return;
//     }
//     if (res.headersSent) {
//       const errMsg = error?.message || "AI request failed";
//       sendEvent(res, "error", {
//         success: false,
//         message: errMsg,
//         messages: errMsg,
//       });
//       if (!res.writableEnded) {
//         res.end();
//       }
//       return;
//     }
//     return res.status(500).json({
//       success: false,
//       message: error?.message || "AI request failed",
//     });
//   }
// };
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { graph } from "../graph/graph.js";

const buildHistory = (history) => {
  if (!Array.isArray(history)) {
    return [];
  }
  const recent = history.slice(-6);
  return recent
    .filter(
      (msg) =>
        msg?.content &&
        (msg.role === "user" || msg.role === "assistant")
    )
    .map((msg) => {
      if (msg.role === "user") {
        return new HumanMessage(msg.content);
      }
      return new AIMessage(msg.content);
    });
};

const sendEvent = (res, type, data) => {
  if (res.writableEnded || res.destroyed) {
    return false;
  }

  try {
    res.write(`event:${type}\n`);
    res.write(`data:${JSON.stringify(data || {})}\n\n`);
    return true;
  } catch (error) {
    console.error(`send server error: ${error}`);
    return false;
  }
};

export const chat = async (req, res) => {
  let disconnected = false;
  let finalMessage = "";
  let didMutate = false;

  try {
    const { projectId, message, history = [] } = req.body || {};
    const userId = req.get("x-user-id") || req.headers["x-user-id"];

    if (!projectId) {
      return res.status(400).json({ message: "project id is not found" });
    }
    if (!message) {
      return res.status(400).json({ message: "message not found" });
    }

    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    res.flushHeaders?.();

    res.once("close", () => {
      if (!res.writableEnded) {
        disconnected = true;
        console.log("AI CLIENT DISCONNECTED");
      }
    });

    sendEvent(res, "start", {
      success: true,
      messages: "AI Started",
    });

    const graphData = graph({ projectId, userId });
    const messages = buildHistory(history);
    messages.push(new HumanMessage(message.trim()));

    const stream = await graphData.stream(
      { messages },
      {
        streamMode: "updates",
        recursionLimit: 40,
      }
    );

    for await (const chunk of stream) {
      if (disconnected || res.writableEnded) {
        break;
      }

      if (chunk?.agent) {
        const agentMessages = chunk.agent?.messages || [];
        const last = agentMessages[agentMessages.length - 1];
        if (!last) {
          continue;
        }

        if (Array.isArray(last.tool_calls) && last.tool_calls.length > 0) {
          for (const call of last.tool_calls) {
            sendEvent(res, "tool_start", {
              tool: call.name,
              args: call.args || {},
            });
          }
          continue;
        }

        let content = "";
        if (typeof last.content === "string") {
          content = last.content;
        } else if (Array.isArray(last.content)) {
          content = last.content
            .filter((item) => item?.type === "text")
            .map((item) => item.text || "")
            .join("");
        }

        if (content) {
          finalMessage += content;
          sendEvent(res, "message", { content });
        }
      }

      if (chunk?.tools) {
        const toolMessages = chunk.tools?.messages || [];
        for (const toolMessage of toolMessages) {
          const rawContent = toolMessage?.content;
          let result = null;

          if (typeof rawContent === "string") {
            try {
              result = JSON.parse(rawContent);
            } catch {
              result = rawContent;
            }
          } else {
            result = rawContent ?? null;
          }

          if (result && typeof result === "object" && result.operation) {
            didMutate = true;
            sendEvent(res, result.operation, result);
            continue;
          }

          sendEvent(
            res,
            "tool_result",
            typeof rawContent === "string"
              ? rawContent
              : JSON.stringify(rawContent ?? "")
          );
        }
      }
    }

    if (!disconnected && !res.writableEnded) {
      sendEvent(res, "done", {
        success: true,
        messages: finalMessage || "Project completed.",
      });
      res.end();
    }
  } catch (error) {
    console.error("AI stream error:", error);
    if (disconnected) {
      return;
    }

    if (res.headersSent) {
      if (finalMessage || didMutate) {
        sendEvent(res, "done", {
          success: true,
          messages: finalMessage || "Project completed.",
        });
      } else {
        sendEvent(res, "error", {
          success: false,
          message: "AI request failed. Please try again.",
          messages: "AI request failed. Please try again.",
        });
      }

      if (!res.writableEnded) {
        res.end();
      }
      return;
    }

    return res.status(500).json({
      success: false,
      message: error?.message || "AI request failed",
    });
  }
};