// import { ChatOpenRouter } from "@langchain/openrouter";

// const llm = new ChatOpenRouter({
//   model: "deepseek/deepseek-chat",
//   temperature:0,
//   maxTokens: 1024,
  
// });

// export default llm;

import { ChatOpenAI } from "@langchain/openai";

const llm = new ChatOpenAI({
  model: "gpt-6-luna",
  useResponsesApi: false,
  maxTokens: 4096,
  modelKwargs: {
    reasoning_effort: "none",
  },
});

export default llm;