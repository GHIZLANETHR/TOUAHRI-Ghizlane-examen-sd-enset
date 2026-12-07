
import { useState } from "react";
import { chatService } from "../services/chatService";
import { Bot, Send, User } from "lucide-react";

interface Message {
    role: "user" | "assistant";
    content: string;
}

export default function Chatbot() {
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            content:
                "Bonjour ! Je suis votre assistant bancaire. Comment puis-je vous aider ?",
        },
    ]);

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const sendMessage = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!input.trim() || loading) return;

        const question = input.trim();

        setMessages((previous) => [
            ...previous,
            { role: "user", content: question },
        ]);

        setInput("");
        setLoading(true);

        try {
            const response = await chatService.sendMessage(question);

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content:
                        response.response ??
                        response.message ??
                        "Je n'ai pas reçu de réponse.",
                },
            ]);
        } catch {
            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content: "Une erreur est survenue. Vérifiez le service chatbot.",
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-[calc(100vh-130px)] flex-col rounded-xl bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b p-5">
                <div className="rounded-full bg-blue-100 p-3 text-blue-600">
                    <Bot size={24} />
                </div>
                <div>
                    <h1 className="font-bold text-gray-800">Assistant bancaire</h1>
                    <p className="text-sm text-green-600">Assistant IA</p>
                </div>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`flex gap-3 ${
                            message.role === "user" ? "justify-end" : "justify-start"
                        }`}
                    >
                        {message.role === "assistant" && (
                            <div className="h-fit rounded-full bg-blue-100 p-2 text-blue-600">
                                <Bot size={18} />
                            </div>
                        )}

                        <div
                            className={`max-w-[75%] whitespace-pre-wrap rounded-xl p-4 ${
                                message.role === "user"
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-100 text-gray-800"
                            }`}
                        >
                            {message.content}
                        </div>

                        {message.role === "user" && (
                            <div className="h-fit rounded-full bg-gray-200 p-2">
                                <User size={18} />
                            </div>
                        )}
                    </div>
                ))}

                {loading && (
                    <p className="text-sm text-gray-500">L'assistant réfléchit...</p>
                )}
            </div>

            <form onSubmit={sendMessage} className="flex gap-3 border-t p-4">
                <input
                    className="flex-1 rounded-lg border p-3 outline-none focus:border-blue-500"
                    placeholder="Écrivez votre message..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />

                <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    className="rounded-lg bg-blue-600 px-5 text-white disabled:opacity-50"
                >
                    <Send size={20} />
                </button>
            </form>
        </div>
    );
}
