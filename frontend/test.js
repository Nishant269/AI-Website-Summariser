import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyCRFL1YFFHti6xJVrqDzxdNDIrV2L_RDQM".trim();

const genAI = new GoogleGenerativeAI(API_KEY);

async function test() {
  const model = genAI.getGenerativeModel({
  model: "gemini-pro"
});

  const result = await model.generateContent("Say hello in one line");
  console.log(result.response.text());
}

test();