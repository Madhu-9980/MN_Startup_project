package com.example.demo.controller;

import com.example.demo.model.NewsletterSubscription;
import com.example.demo.service.NewsletterSubscriptionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/newsletter")
public class NewsletterController {

    @Autowired
    private NewsletterSubscriptionService newsletterService;

    @PostMapping("/subscribe")
    public ResponseEntity<Map<String, String>> subscribeToNewsletter(@RequestBody NewsletterSubscription subscriptionRequest) {
        try {
            String response = newsletterService.subscribeToNewsletter(subscriptionRequest);
            Map<String, String> jsonResponse = Map.of("message", response);
            return ResponseEntity.ok(jsonResponse);
        } catch (RuntimeException e) {
            Map<String, String> errorResponse = Map.of("message", e.getMessage());
            
            // Return different status codes based on error type
            if (e.getMessage().contains("already subscribed")) {
                return ResponseEntity.status(409).body(errorResponse); // Conflict
            } else if (e.getMessage().contains("required") || e.getMessage().contains("valid email")) {
                return ResponseEntity.badRequest().body(errorResponse); // Bad Request
            } else {
                return ResponseEntity.status(500).body(errorResponse); // Internal Server Error
            }
        }
    }

    @PostMapping("/unsubscribe")
    public ResponseEntity<Map<String, String>> unsubscribeFromNewsletter(@RequestBody Map<String, String> unsubscribeRequest) {
        try {
            String email = unsubscribeRequest.get("email");
            String response = newsletterService.unsubscribe(email);
            Map<String, String> jsonResponse = Map.of("message", response);
            return ResponseEntity.ok(jsonResponse);
        } catch (RuntimeException e) {
            Map<String, String> errorResponse = Map.of("message", e.getMessage());
            
            if (e.getMessage().contains("not found")) {
                return ResponseEntity.status(404).body(errorResponse); // Not Found
            } else if (e.getMessage().contains("required")) {
                return ResponseEntity.badRequest().body(errorResponse); // Bad Request
            } else {
                return ResponseEntity.status(500).body(errorResponse); // Internal Server Error
            }
        }
    }

    @GetMapping("/subscriptions")
    public ResponseEntity<List<NewsletterSubscription>> getAllSubscriptions() {
        List<NewsletterSubscription> subscriptions = newsletterService.getAllSubscriptions();
        return ResponseEntity.ok(subscriptions);
    }
}