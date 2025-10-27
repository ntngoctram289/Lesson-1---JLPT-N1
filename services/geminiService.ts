
import { GoogleGenAI, Modality } from "@google/genai";
import type { ChatMessage } from '../types';

let ai: GoogleGenAI | null = null;

const getAI = () => {
    if (!ai) {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable not set");
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
};

export const generateChatResponse = async (history: ChatMessage[]): Promise<string> => {
    const aiInstance = getAI();
    const systemPrompt = "Bạn là Trợ lý Gemini, một gia sư tiếng Nhật N1 thân thiện. Nhiệm vụ của bạn là giải thích, cung cấp thêm ví dụ, hoặc trả lời các câu hỏi liên quan đến từ vựng và ngữ pháp N1 Bài 1 (実績, 人柄, Nをおいて, Nとはいえ, V-てからというもの, Nであれ, V-るべく, v.v.). Hãy trả lời bằng tiếng Việt, giải thích rõ ràng, và luôn dùng giọng điệu khuyến khích.";

    try {
        const response = await aiInstance.models.generateContent({
            model: "gemini-2.5-flash",
            contents: history,
            config: {
                systemInstruction: systemPrompt
            }
        });

        return response.text;
    } catch (error) {
        console.error("Gemini Chat API Error:", error);
        return "Xin lỗi, đã xảy ra lỗi trong quá trình kết nối. Vui lòng thử lại.";
    }
};

export const generateTtsAudio = async (text: string): Promise<string | null> => {
    const aiInstance = getAI();
    try {
        const response = await aiInstance.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: text }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: "Kore" }
                    }
                }
            }
        });
        
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

        if (!base64Audio) {
            console.error("TTS response did not contain audio data.");
            return null;
        }
        return base64Audio;
    } catch (error) {
        console.error("Gemini TTS API Error:", error);
        return null;
    }
};
