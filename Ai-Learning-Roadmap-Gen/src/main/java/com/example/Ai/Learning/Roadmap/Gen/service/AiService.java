package com.example.Ai.Learning.Roadmap.Gen.service;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import org.springframework.stereotype.Service;

@Service
public class AiService {

    private final Client client;

    public AiService() {
        // The client automatically reads the GOOGLE_API_KEY environment variable
        client = new Client();
    }

    public String generateRoadmap(String topic, String duration) {
        String prompt = "Create a learning roadmap for: " + topic +
                ". The duration should be: " + duration + ".";

        GenerateContentResponse response =
                client.models.generateContent("gemini-2.5-flash", prompt, null);

        return response.text();
    }
}
