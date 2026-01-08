import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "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"
});

async function test() {
  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: "Say hello in one short line"
  });

  console.log(response.output_text);
}

test();