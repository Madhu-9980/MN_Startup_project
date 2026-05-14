package com.example.demo.service;

import com.example.demo.model.NewsletterSubscription;
import com.example.demo.repository.NewsletterSubscriptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NewsletterSubscriptionService {

    @Autowired
    private NewsletterSubscriptionRepository newsletterRepository;

    public String subscribeToNewsletter(NewsletterSubscription subscriptionRequest) {
        // Validate email
        if (subscriptionRequest.getEmail() == null || subscriptionRequest.getEmail().trim().isEmpty()) {
            throw new RuntimeException("Email is required for newsletter subscription");
        }
        
        String email = subscriptionRequest.getEmail().trim().toLowerCase();
        
        // Validate email format
        if (!email.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$")) {
            throw new RuntimeException("Please enter a valid email address");
        }

        // Check if email already subscribed
        if (newsletterRepository.existsByEmail(email)) {
            throw new RuntimeException("Email '" + email + "' is already subscribed to our newsletter");
        }

        // Create new subscription
        NewsletterSubscription subscription = new NewsletterSubscription();
        subscription.setEmail(email);
        
        newsletterRepository.save(subscription);
        return "Thank you for subscribing to our newsletter! You'll receive updates at " + email;
    }

    public List<NewsletterSubscription> getAllSubscriptions() {
        return newsletterRepository.findAll();
    }

    public String unsubscribe(String email) {
        if (email == null || email.trim().isEmpty()) {
            throw new RuntimeException("Email is required for unsubscription");
        }
        
        String normalizedEmail = email.trim().toLowerCase();
        
        if (newsletterRepository.existsByEmail(normalizedEmail)) {
            newsletterRepository.findByEmail(normalizedEmail)
                .ifPresent(newsletterRepository::delete);
            return "Successfully unsubscribed from newsletter";
        } else {
            throw new RuntimeException("Email not found in our subscription list");
        }
    }
}