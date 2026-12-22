import "dotenv/config";
import llm from "./utils/llm"; // update to match your actual file name/path

const res = await llm.invoke("Reply with: OK");
console.log(res.content);