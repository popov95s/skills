import { client } from "./client"

export type Message = { role: "user" | "assistant"; content: string }

export async function reply(history: Message[], userText: string): Promise<{ text: string; history: Message[] }> {
  const input = [...history, { role: "user" as const, content: userText }]
  const response = await client.responses.create({ model: "gpt-5", input })
  return { text: response.output_text, history: [...input, { role: "assistant", content: response.output_text }] }
}
