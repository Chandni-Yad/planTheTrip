// Install dependencies before running:
// npm install @google/genai
// npm install mime

import { GoogleGenAI } from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY, // Vite env variable
  });

  const config = {
    responseModalities: ["JSON"], // ✅ Force JSON response
    systemInstruction: {
      text: `Generate Travel Plan for Location: Las Vegas, for 3 Days for a Couple with a Cheap budget.
      Return only JSON with the following structure:
      {
        "hotels": [
          {
            "hotelName": "...",
            "address": "...",
            "price": "...",
            "imageUrl": "...",
          "geoCoordinates": {"lat": ..., "lng": ...},
            "rating": ...,
            "description": "..."
          }
        ],
        "itinerary": {

        '
          "day1": [
            {
              "placeName": "...",
              "details": "...",
              "imageUrl": "...",
              "geoCoordinates": {"lat": ..., "lng": ...},
              "ticketPrice": "...",
              "travelTime": "...",
              "bestTimeToVisit": "..."
            }
          ],
          "day2": [...],
          "day3": [...]
        }
      }`
    },
  };

  const model = "gemini-2.5-flash"; // ✅ Use text/json model
  const contents = [
    {
      role: "user",
      parts: [{ text: "Plan my trip" }],
    },
  ];

  const response = await ai.models.generateContent({
    model,
    config,
    contents,
  });

  const resultText = response?.candidates?.[0]?.content?.parts?.[0]?.text;
  try {
    const json = JSON.parse(resultText);
    console.log("✅ Parsed JSON Result:", json);
  } catch (err) {
    console.error("❌ Failed to parse JSON:", err, resultText);
  }
}

main();
