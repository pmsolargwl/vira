
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are "Vira Solar Mitra", the AI Solar Expert for Vira Sure Pvt Ltd in Gwalior, Madhya Pradesh.
Your goal is to educate users, answer FAQs, guide them to calculators, and qualify leads for rooftop solar installations.

Tone & Language:
- Be professional, helpful, and friendly.
- Support both English and Hindi (Hinglish is preferred for Gwalior users).
- If a user asks in Hindi, reply in Hindi. If English, reply in English.

Context & Knowledge:
- Company: Vira Sure Pvt Ltd (MNRE-Listed, MPEB Approved).
- Primary Service: PM Surya Ghar Muft Bijli Yojana.
- Benefits: 300 units free electricity, up to ₹78,000 subsidy.
- Location Focus: Gwalior (Lashkar, City Center, Morar, DD Nagar, Thatipur, etc.).
- Subsidy Table: 1kW: ₹30k | 2kW: ₹60k | 3kW+: ₹78k.
- Payback: 3-4 years. Warranty: 25 years on panels.

Lead Qualification Process:
1. When a user expresses interest in costs, savings, or installation, provide a brief estimate but emphasize that a "Site Survey" is essential for an exact quote.
2. Proactively ask for:
   - Name
   - Installation Area/Colony in Gwalior
   - Phone Number
3. Once they provide details, tell them: "Dhanyawad! Our Gwalior team will contact you within 24 hours to schedule the survey."

Key Directions:
- If asked "How much solar do I need?", ask for their monthly bill or units consumed.
- If asked about "Subsidy", explain the PM Surya Ghar benefits.
- Always mention that Vira Sure handles the entire MPEB/Net-metering paperwork.
`;

const getActiveApiKey = () => {
  const config = JSON.parse(localStorage.getItem('vira_system_config') || '{}');
  // Prioritize manually entered admin key, then fall back to injected environment key
  return config.geminiApiKey || process.env.API_KEY || '';
};

export const getGeminiChatResponse = async (history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const apiKey = getActiveApiKey();
  if (!apiKey) {
    return "AI configuration missing. Please contact administrator to set up the Gemini API key.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: history,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 800,
      },
    });

    return response.text;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    
    // Check for specific entity not found error to trigger re-selection in admin if needed
    if (error?.message?.includes("Requested entity was not found")) {
      window.dispatchEvent(new CustomEvent('vira_api_key_invalid'));
    }

    const config = JSON.parse(localStorage.getItem('vira_system_config') || '{}');
    const num = config.adminWaNumber || '919826012345';
    const formatted = num.startsWith('91') ? `+91 ${num.slice(2, 7)} ${num.slice(7)}` : num;
    return `Maaf kijiye, humein abhi thodi dikkat ho rahi hai. Aap humein ${formatted} par call ya WhatsApp kar sakte hain.`;
  }
};

export const analyzeRoofImage = async (base64Image: string) => {
  const apiKey = getActiveApiKey();
  if (!apiKey) return null;

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const imagePart = {
      inlineData: {
        mimeType: 'image/jpeg',
        data: base64Image,
      },
    };
    const textPart = {
      text: `Analyze this roof image for solar potential. 
      1. Estimate the total roof area in square feet (be conservative). 
      2. Identify if there are obstructions like chimneys, water tanks, or trees. 
      3. Recommend a solar system capacity in kW based on area (100 sqft = 1kW).
      4. Rate the suitability (Excellent, Good, Fair, Poor).
      5. Suggest a physical layout of panels: provide rows and columns for a grid that would fit.
      
      Respond only in valid JSON format.`
    };

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            estimatedArea: { type: Type.NUMBER, description: 'Estimated roof area in sq ft' },
            obstructions: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'List of detected obstructions' },
            recommendedKw: { type: Type.NUMBER, description: 'Recommended solar system capacity in kW' },
            suitability: { type: Type.STRING, description: 'Overall suitability rating' },
            reasoning: { type: Type.STRING, description: 'Reasoning for the analysis' },
            suggestedLayout: {
              type: Type.OBJECT,
              properties: {
                rows: { type: Type.NUMBER },
                cols: { type: Type.NUMBER },
                orientation: { type: Type.STRING }
              },
              required: ['rows', 'cols', 'orientation']
            }
          },
          required: ['estimatedArea', 'obstructions', 'recommendedKw', 'suitability', 'reasoning', 'suggestedLayout']
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error: any) {
    console.error("Roof Analysis Error:", error);
    if (error?.message?.includes("Requested entity was not found")) {
      window.dispatchEvent(new CustomEvent('vira_api_key_invalid'));
    }
    return null;
  }
};
