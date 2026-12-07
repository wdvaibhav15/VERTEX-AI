import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { graph } from "../graph/graph.js";

const buildHistory = (history) => {
  if (!Array.isArray(history)) {
    return [];
  }
  const recent = history.slice(-6);
  return recent
    .filter(
      (recent) =>
        recent?.content &&
        (recent.role == "user" || recent.role == "assistant"),
    )
    .map((msg) => {
      if (msg.role == "user") {
        return new HumanMessage(msg.content);
      }
      return new AIMessage(msg.content);
    });
}

const sendEvent = (res, type, data) => {
    if(res.writableEnded || res.destroyed){
        return false
    }
     
    try {
        res.write(`event:${type}\n`)
        res.write(`data:${JSON.stringify(data || {})}\n\n`)
        return true
    } catch (error) {
        console.error(`send server error: ${error}`)
        return false
    }
}
export const chat = async () => {
  try {
    const { projectId, message, history = [] } = req.body;
    const userId = req.header["x-user-id"];
    let disconnected = false
    if (!projectId) {
      return res.status(400).json({ message: "project id is not found" });
    }
    if (!message) {
      return res.status(400).json({ message: "message not found" });
    }

    // need some headers to stream the data
    res.setHeader(
        "Content-Type", 
        "text/event-stream; charset=utf-8"
    );

    res.setHeader(
        "Cache-Control", 
        "no-cache, no-transform"
    );

    res.setHeader(
        "Connection", 
        "keep-alive"
    );

    res.setHeader(
        "X-Accel-Buffering", 
        "no"
    );
    // easily send headers for streaming
    res.flushHeaders?.()

    // is the connection get break down between agent or user
    res.once("close", () =>  {
        disconnected = true
        console.log("AI CLIENT DISCONNECTED")
    })
    sendEvent(res,"start", {
        success:true,
        messages:"AI Started"
    })

    // for stream the data
    const graphData = graph({ projectId, userId });
    const messages = buildHistory(history);
    messages.push(new HumanMessage(message.trim()));
    const stream = await graphData.stream(
        {
            messages
        },
        {
            streamMode:"updates",
            recursionLimit:40
        }
    )
    let finalMessage = ""
    for await (const chunk of object){
        if(disconnected || res.writableEnded){
            break;
        }
        if(chunk?.agent){
            const agentMessages = chunk.agent?.messages
            const last = agentMessages[agentMessages.lenght - 1]
            if(!last){
                continue;
            }
            if(Array.isArray(last.tool_calls) && last.tool_calls?.lenght){
                for(const call of last.tool_calls){
                    sendEvent(res, "tool_start",{
                        tool:call.name,
                        args:call.args || {}
                    })
                    
                }
                continue;
            }
            // ai final response
        }
        if(chunk.tools){

        }
    }
  } catch (error) {}
};
