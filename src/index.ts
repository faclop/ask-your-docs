import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const response = await client.messages.create({
  model: "claude-haiku-5-5",
  max_tokens: 300,
  messages: [{ role: "user", content: "Say hello in one short sentence." }],
});

const block = response.content[0];
if (block.type === "text") console.log(block.text);