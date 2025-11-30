import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { selectBudgetOption, selectionDestinationInput } from "../constants/options";
import { GoogleGenAI } from "@google/genai";

function CreateTrip() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const generateTrip = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({
        apiKey: import.meta.env.VITE_GEMINI_API_KEY,
      });

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Generate a Travel Plan for:
                Location: ${formData.location || "Delhi, India"},
                Days: ${formData.noOfDays || 3},
                Type: ${formData.options || "City Lights"},
                Budget: ${formData.budget || "Budget Friendly"}.
                Return only JSON with hotels, itinerary, and budget tips.`,
              },
            ],
          },
        ],
        config: {}, // Keep empty
      });

      let resultText =
        response?.candidates?.[0]?.content?.parts?.[0]?.text || "";

      console.log("🟢 Raw AI Response:", resultText);

      // Remove ```json wrapping if present
      resultText = resultText.trim();
      if (resultText.startsWith("```")) {
        resultText = resultText.replace(/```(json)?/g, "").trim();
        resultText = resultText.replace(/```$/, "").trim();
      }

      try {
        const json = JSON.parse(resultText);
        console.log("✅ Parsed JSON Result:", json);
        // Navigate to the show-trips page and pass the parsed JSON via router state
        setLoading(false);
        navigate("/show-trips", { state: { trip: json } });
        return;
      } catch (err) {
        console.error("❌ JSON Parse Failed:", err);
      }
    } catch (err) {
      console.error("❌ API Call Error:", err);
    }
    setLoading(false);
  };

  return (
    <div className="px-9 lg:px-56 xl:px-72 md:px-16 mt-10">
      <h2 className="font-bold text-3xl text-black">
        Tell us your travel preferences
      </h2>

      {/* Destination */}
      <div className="mt-10">
        <h2 className="font-bold text-xl">What is your destination?</h2>
        <Input
          placeholder="Travel location"
          onChange={(e) => handleInputChange("location", e.target.value)}
        />
      </div>

      {/* Days */}
      <div className="mt-10">
        <h2 className="font-bold text-xl">How many days?</h2>
        <Input
          type="number"
          placeholder="eg. 3"
          onChange={(e) => handleInputChange("noOfDays", e.target.value)}
        />
      </div>

      {/* Budget */}
      <div className="mt-10">
        <h2 className="font-bold text-xl">Budget?</h2>
        <div className="grid grid-cols-3 gap-5 mt-5">
          {selectBudgetOption.map((b, i) => (
            <div
              key={i}
              className={`p-4 border rounded-lg cursor-pointer ${
                formData.budget === b.title ? "shadow-lg border-black" : ""
              }`}
              onClick={() => handleInputChange("budget", b.title)}
            >
              <h2 className="text-3xl">{b.icon}</h2>
              <h2 className="font-bold text-lg">{b.title}</h2>
              <h2 className="text-sm text-gray-600">{b.dis}</h2>
            </div>
          ))}
        </div>
      </div>

      {/* Traveling With */}
      <div className="mt-10">
        <h2 className="font-bold text-xl">Who are you traveling with?</h2>
        <div className="grid grid-cols-3 gap-5 mt-5">
          {selectionDestinationInput.map((opt, i) => (
            <div
              key={i}
              className={`p-4 border rounded-lg cursor-pointer ${
                formData.options === opt.title ? "shadow-lg border-black" : ""
              }`}
              onClick={() => handleInputChange("options", opt.title)}
            >
              <h2 className="text-3xl">{opt.icon}</h2>
              <h2 className="font-bold text-lg">{opt.title}</h2>
              <h2 className="text-sm text-gray-600">{opt.dis}</h2>
            </div>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <div className="my-10 flex justify-end">
        <Button onClick={generateTrip} disabled={loading}>
          {loading ? "Generating..." : "Generate Trip"}
        </Button>
      </div>
    </div>
  );
}

export default CreateTrip;
