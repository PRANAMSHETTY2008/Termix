
import OpenAI from "openai";
import "dotenv/config";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function askAI(prompt: string): Promise<string> {
  const response = await openai.responses.create({
    model: "gpt-5.4-mini",
    input: prompt,
  });

  return response.output_text;
}
