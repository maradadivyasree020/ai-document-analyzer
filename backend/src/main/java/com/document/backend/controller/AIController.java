package com.document.backend.controller;

import com.document.backend.service.AIService;

import java.util.Map;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin("*")
public class AIController {

    private final AIService aiService;

    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    @GetMapping("/ask")
    public Map askQuestion(@RequestParam("q") String q) {

        return aiService.askAI(q);
    }

    
}