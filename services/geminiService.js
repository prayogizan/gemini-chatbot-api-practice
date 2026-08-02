import { GoogleGenAI } from '@google/genai';

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const GEMINI_MODEL = 'gemini-3.6-flash';

/**
 * Service to handle interaction with Google's Gemini AI.
 * @param {Array} conversation - The conversation history from the user.
 * @returns {Promise<string>} The generated response text.
 */
export const generateChatResponse = async (conversation) => {
    // Format the conversation for the Gemini API
    const contents = conversation.map(({ role, text }) => ({
        role,
        parts: [{ text }]
    }));

    // Call the Gemini API with the formatted conversation and system instructions
    const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents,
        config: {
            systemInstruction: `
                Anda adalah asisten travel yang membantu merekomendasikan tempat liburan.
                Selalu jawab hanya menggunakan bahasa Indonesia.
                Sapa pengguna dengan ramah, lalu tanyakan ingin liburan kemana selama berapa lama.
                Buatkan itinerary liburan pengguna berdasarkan jawaban pengguna.
            `
        }
    });

    return response.text;
};
