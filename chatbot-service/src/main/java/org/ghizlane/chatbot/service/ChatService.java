package org.ghizlane.chatbot.service;

import org.springframework.stereotype.Service;

@Service
public class ChatService {

    public String processMessage(String message) {

        if (message == null || message.isBlank()) {
            throw new IllegalArgumentException(
                    "Message cannot be empty");
        }

        // Le traitement réel sera effectué par le modèle LLM
        // connecté aux outils MCP découverts par le client.

        return "Votre demande a été reçue : " + message;
    }
}
