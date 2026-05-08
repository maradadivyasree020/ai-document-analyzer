package com.document.backend.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Map;

@Service
public class AIService {

    public Map askAI(String question) {

        try {

            String encodedQuestion =
                    URLEncoder.encode(
                            question,
                            StandardCharsets.UTF_8
                    );

            String url =
                    "http://127.0.0.1:8000/ask?q="
                            + encodedQuestion;

            RestTemplate restTemplate = new RestTemplate();

            return restTemplate.getForObject(
                    url,
                    Map.class
            );

        } catch (Exception e) {

            return Map.of(
                    "answer",
                    e.getMessage()
            );
        }
    }
}