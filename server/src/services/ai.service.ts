import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function generateRFP(userText: string) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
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
