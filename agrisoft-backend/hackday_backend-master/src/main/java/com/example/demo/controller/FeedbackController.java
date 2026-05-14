package com.example.demo.controller;

import com.example.demo.model.Feedback;
import com.example.demo.service.FeedbackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    @Autowired
    private FeedbackService feedbackService;

    @PostMapping("/submit")
    public ResponseEntity<Map<String, String>> submitFeedback(@RequestBody Feedback feedbackRequest) {
        try {
            String response = feedbackService.submitFeedback(feedbackRequest);
            Map<String, String> jsonResponse = Map.of("message", response);
            return ResponseEntity.ok(jsonResponse);
        } catch (RuntimeException e) {
            Map<String, String> errorResponse = Map.of("message", e.getMessage());
            
            // Return different status codes based on error type
            if (e.getMessage().contains("required") || e.getMessage().contains("must be") || 
                e.getMessage().contains("cannot exceed") || e.getMessage().contains("valid email") ||
                e.getMessage().contains("Rating must be") || e.getMessage().contains("Name must be") ||
                e.getMessage().contains("Name cannot exceed") || e.getMessage().contains("Name is required")) {
                return ResponseEntity.badRequest().body(errorResponse); // Bad Request
            } else {
                return ResponseEntity.status(500).body(errorResponse); // Internal Server Error
            }
        }
    }

    @GetMapping
    public ResponseEntity<List<Feedback>> getAllFeedback() {
        List<Feedback> feedback = feedbackService.getAllFeedback();
        return ResponseEntity.ok(feedback);
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<List<Feedback>> getFeedbackByEmail(@PathVariable String email) {
        List<Feedback> feedback = feedbackService.getFeedbackByEmail(email);
        return ResponseEntity.ok(feedback);
    }

    @GetMapping("/category/{about}")
    public ResponseEntity<List<Feedback>> getFeedbackByCategory(@PathVariable String about) {
        List<Feedback> feedback = feedbackService.getFeedbackByCategory(about);
        return ResponseEntity.ok(feedback);
    }

    @GetMapping("/name/{name}")
    public ResponseEntity<List<Feedback>> getFeedbackByName(@PathVariable String name) {
        List<Feedback> feedback = feedbackService.getFeedbackByName(name);
        return ResponseEntity.ok(feedback);
    }
}