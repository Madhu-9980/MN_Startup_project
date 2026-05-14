package com.example.demo.service;

import com.example.demo.model.Feedback;
import com.example.demo.repository.FeedbackRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FeedbackService {

    @Autowired
    private FeedbackRepository feedbackRepository;

    public String submitFeedback(Feedback feedbackRequest) {
        // Validate name
        if (feedbackRequest.getName() == null || feedbackRequest.getName().trim().isEmpty()) {
            throw new RuntimeException("Name is required to submit feedback");
        }
        
        if (feedbackRequest.getName().trim().length() < 2) {
            throw new RuntimeException("Name must be at least 2 characters long");
        }
        
        if (feedbackRequest.getName().trim().length() > 50) {
            throw new RuntimeException("Name cannot exceed 50 characters");
        }
        
        // Validate email
        if (feedbackRequest.getEmail() == null || feedbackRequest.getEmail().trim().isEmpty()) {
            throw new RuntimeException("Email is required to submit feedback");
        }
        
        // Validate about field
        if (feedbackRequest.getAbout() == null || feedbackRequest.getAbout().trim().isEmpty()) {
            throw new RuntimeException("Please specify what your feedback is about");
        }
        
        // Validate description
        if (feedbackRequest.getDescription() == null || feedbackRequest.getDescription().trim().isEmpty()) {
            throw new RuntimeException("Feedback description is required");
        }
        
        if (feedbackRequest.getDescription().trim().length() < 5) {
            throw new RuntimeException("Feedback description must be at least 5 characters long");
        }
        
        if (feedbackRequest.getDescription().trim().length() > 1000) {
            throw new RuntimeException("Feedback description cannot exceed 1000 characters");
        }

        String email = feedbackRequest.getEmail().trim().toLowerCase();
        
        // Validate email format
        if (!email.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$")) {
            throw new RuntimeException("Please enter a valid email address");
        }

        // Validate rating if provided
        if (feedbackRequest.getRating() != null && 
            (feedbackRequest.getRating() < 1 || feedbackRequest.getRating() > 5)) {
            throw new RuntimeException("Rating must be between 1 and 5");
        }

        // Create new feedback
        Feedback feedback = new Feedback();
        feedback.setName(feedbackRequest.getName().trim());
        feedback.setEmail(email);
        feedback.setAbout(feedbackRequest.getAbout().trim());
        feedback.setDescription(feedbackRequest.getDescription().trim());
        feedback.setRating(feedbackRequest.getRating());
        
        feedbackRepository.save(feedback);
        return "Thank you for your feedback! We appreciate your input and will use it to improve our services.";
    }

    public List<Feedback> getAllFeedback() {
        return feedbackRepository.findAll();
    }

    public List<Feedback> getFeedbackByEmail(String email) {
        return feedbackRepository.findByEmail(email.trim().toLowerCase());
    }

    public List<Feedback> getFeedbackByCategory(String about) {
        return feedbackRepository.findByAbout(about);
    }

    public List<Feedback> getFeedbackByName(String name) {
        return feedbackRepository.findByName(name.trim());
    }
}