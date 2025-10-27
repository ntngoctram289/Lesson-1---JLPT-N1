
import React, { useState, useRef, useEffect } from 'react';
import { generateChatResponse } from '../services/geminiService';
import type { ChatMessage } from '../types';
import Spinner from './Spinner';

const ChatbotSection: React.FC = () => {
    const initialMessage: ChatMessage = {
        role: 'model',
        parts: [{ text: "Chào bạn! Hãy hỏi tôi về ngữ pháp N1 Bài 1 (ví dụ: 'Cho tôi thêm ví dụ về Nをおいて' hoặc 'Giải thích lại Nとはいえ')." }]
    };

    const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatWindowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatWindowRef.current) {
            chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async () => {
        const trimmedInput = userInput.trim();
        if (!trimmedInput || isLoading) return;

        const newUserMessage: ChatMessage = { role: 'user', parts: [{ text: trimmedInput }] };
        const newMessages = [...messages, newUserMessage];
        setMessages(newMessages);
        setUserInput('');
        setIsLoading(true);

        try {
            const responseText = await generateChatResponse(newMessages);
            const modelMessage: ChatMessage = { role: 'model', parts: [{ text: responseText }] };
            setMessages(prev => [...prev, modelMessage]);
        } catch (error) {
            console.error("Chatbot error:", error);
            const errorMessage: ChatMessage = { role: 'model', parts: [{ text: "Xin lỗi, đã xảy ra lỗi. Vui lòng thử lại." }] };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    return (
        <section id="chatbot-section" className="mt-16 pt-8 border-t-4 border-dashed border-red-200">
            <h2 className="text-3xl font-bold text-red-600 mb-6 flex items-center">
                ✨ Trợ Lý Gemini
                <span className="ml-4 text-xl bg-red-100 text-red-700 px-3 py-1 rounded-full">Hỏi Đáp N1</span>
            </h2>
            <div ref={chatWindowRef} className="h-80 overflow-y-auto p-4 bg-gray-50 rounded-xl shadow-inner mb-4 flex flex-col space-y-3">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-xl max-w-xs sm:max-w-md text-sm shadow ${msg.role === 'user' ? 'bg-indigo-500 text-white' : 'bg-red-200 text-gray-800'}`}>
                            <div dangerouslySetInnerHTML={{ __html: msg.parts[0].text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />') }} />
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="p-3 rounded-xl max-w-xs sm:max-w-md text-sm shadow bg-red-200 text-gray-800">
                            <Spinner />
                        </div>
                    </div>
                )}
            </div>
            <div className="flex space-x-2">
                <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Nhập câu hỏi của bạn..."
                    className="flex-grow p-3 border border-gray-300 rounded-xl focus:ring-red-500 focus:border-red-500 transition duration-150"
                    disabled={isLoading}
                />
                <button
                    onClick={handleSendMessage}
                    disabled={isLoading || !userInput.trim()}
                    className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition duration-150 transform hover:scale-105 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? <Spinner /> : 'Gửi'}
                </button>
            </div>
        </section>
    );
};

export default ChatbotSection;
