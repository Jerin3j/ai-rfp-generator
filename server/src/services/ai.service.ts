import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const MODEL_NAME = "llama-3.3-70b-versatile"

export async function generateRFP(userText: string) {
  const completion = await groq.chat.completions.create({
    model: MODEL_NAME,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "user",
        content: `
          Convert the following into STRICT valid JSON. 
          
          Rules:
          1. rfp_text → human-readable, professional, sectioned RFP with headings, bullet points, line breaks.
          2. rfp_json → structured fields for database and UI.
          
          Template:
          
          {
            "rfp_text": "",
            "rfp_json": {
              "items": [],
              "budget": "",
              "delivery": "",
              "additional_requirements": []
            }
          }
          
          User Input: """${userText}"""
          `,
      },
    ],
    temperature: 0,
  });

  return JSON.parse(completion.choices[0].message.content);
}

export async function generateReplayEmail(vendorEmailBody: string) {
  try {
    // 1. Safety: Remove signatures & useless content
    const cleaned = vendorEmailBody
      .replace(/On .* wrote:.*/s, "") // remove threads
      .replace(/Sent from my .*/gi, "")
      .replace(/--[\s\S]*/g, "")      // remove signature part
      .trim();

    // 2. Reduce token usage (VERY IMPORTANT)
    const trimmed = cleaned.substring(0, 2000); // limit to 2000 chars max

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const prompt = `
      Extract ONLY the key purchase requirements mentioned by the vendor.
      DO NOT rewrite the entire email.
      DO NOT generate long output.
      Max 5 lines.

      Vendor email:
      ${trimmed}
    `;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant", // ❗smaller model = fewer tokens
      messages: [{ role: "user", content: prompt }],
      max_tokens: 300,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("AI error:", error);
    throw error;
  }
}
