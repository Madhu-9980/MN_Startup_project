package com.example.demo.controller;

import com.example.demo.model.PrimaryUser;
import com.example.demo.repository.PrimaryUserRepository;
import com.example.demo.service.PrimaryUserService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000","https://agrisoftaruk.netlify.app/"})
public class UserController {

    @Autowired
    private PrimaryUserRepository userRepository;

    @Autowired
    private PrimaryUserService userService;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    @GetMapping("/profile")
    public ResponseEntity<Map<String, Object>> getUserProfile(HttpServletRequest request) {
        try {
            Long userId = (Long) request.getAttribute("userId");
            
            if (userId == null) {
                return ResponseEntity.status(401)
                    .body(Map.of("message", "User not authenticated"));
            }
            
            Optional<PrimaryUser> userOpt = userRepository.findById(userId);
            
            if (userOpt.isEmpty()) {
                return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
            }

            PrimaryUser user = userOpt.get();
            
            // Return user profile data (excluding sensitive information)
            Map<String, Object> profileData = Map.of(
                "id", user.getId(),
                "username", user.getUsername(),
                "email", user.getEmail(),
                "phone", user.getPhone(),
                "role", user.getRole()
            );
            
            return ResponseEntity.ok(profileData);
        } catch (Exception e) {
            return ResponseEntity.status(500)
                .body(Map.of("message", "Failed to fetch profile data"));
        }
    }

    @PutMapping("/profile")
    public ResponseEntity<Map<String, Object>> updateUserProfile(
            HttpServletRequest request,
            @RequestBody Map<String, String> updateData) {
        try {
            Long userId = (Long) request.getAttribute("userId");
            
            if (userId == null) {
                return ResponseEntity.status(401)
                    .body(Map.of("message", "User not authenticated"));
            }
            
            Optional<PrimaryUser> userOpt = userRepository.findById(userId);
            
            if (userOpt.isEmpty()) {
                return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
            }

            PrimaryUser user = userOpt.get();
            
            // Update username if provided
            if (updateData.containsKey("username") && !updateData.get("username").trim().isEmpty()) {
                String newUsername = updateData.get("username").trim();
                
                // Check if new username is already taken by another user
                Optional<PrimaryUser> existingUser = userRepository.findByUsername(newUsername);
                if (existingUser.isPresent() && !existingUser.get().getId().equals(userId)) {
                    return ResponseEntity.status(409)
                        .body(Map.of("message", "Username already taken"));
                }
                
                user.setUsername(newUsername);
            }
            
            // Update email if provided
            if (updateData.containsKey("email") && !updateData.get("email").trim().isEmpty()) {
                String newEmail = updateData.get("email").trim();
                
                // Check if new email is already taken by another user
                Optional<PrimaryUser> existingUser = userRepository.findByEmail(newEmail);
                if (existingUser.isPresent() && !existingUser.get().getId().equals(userId)) {
                    return ResponseEntity.status(409)
                        .body(Map.of("message", "Email already registered"));
                }
                
                user.setEmail(newEmail);
            }
            
            // Update phone if provided
            if (updateData.containsKey("phone") && !updateData.get("phone").trim().isEmpty()) {
                user.setPhone(updateData.get("phone").trim());
            }
            
            // Save updated user
            userRepository.save(user);
            
            // Return updated profile data
            Map<String, Object> profileData = Map.of(
                "id", user.getId(),
                "username", user.getUsername(),
                "email", user.getEmail(),
                "phone", user.getPhone(),
                "role", user.getRole()
            );
            
            return ResponseEntity.ok(profileData);
        } catch (Exception e) {
            return ResponseEntity.status(500)
                .body(Map.of("message", "Failed to update profile"));
        }
    }

    @PostMapping("/update-language-preferences")
    @CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000","https://agrisoftaruk.netlify.app/"},
                 allowedHeaders = "*", 
                 methods = {RequestMethod.POST, RequestMethod.OPTIONS})
    public ResponseEntity<Map<String, Object>> updateLanguagePreferences(
            HttpServletRequest request,
            @RequestBody Map<String, String> languageData) {
        try {
            Long userId = (Long) request.getAttribute("userId");
            
            if (userId == null) {
                return ResponseEntity.status(401)
                    .body(Map.of("message", "User not authenticated"));
            }
            
            String websiteLanguage = languageData.get("websiteLanguage");
            String voiceLanguage = languageData.get("voiceLanguage");
            
            if (websiteLanguage == null || websiteLanguage.trim().isEmpty()) {
                return ResponseEntity.badRequest()
                    .body(Map.of("message", "Website language is required"));
            }
            
            if (voiceLanguage == null || voiceLanguage.trim().isEmpty()) {
                return ResponseEntity.badRequest()
                    .body(Map.of("message", "Voice language is required"));
            }
            
            Optional<PrimaryUser> userOpt = userRepository.findById(userId);
            
            if (userOpt.isEmpty()) {
                return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
            }
            
            PrimaryUser user = userOpt.get();
            
            // Update language preferences
            user.setWebsiteLanguage(websiteLanguage.trim());
            user.setVoiceLanguage(voiceLanguage.trim());
            
            userRepository.save(user);
            
            // Return updated user data using HashMap to handle null values
            Map<String, Object> userData = new HashMap<>();
            userData.put("id", user.getId());
            userData.put("username", user.getUsername());
            userData.put("email", user.getEmail());
            userData.put("phone", user.getPhone());
            userData.put("role", user.getRole());
            userData.put("profilePicture", user.getProfilePicture()); // Can be null
            userData.put("websiteLanguage", user.getWebsiteLanguage());
            userData.put("voiceLanguage", user.getVoiceLanguage());
            userData.put("isFirstTimeLogin", false); // After setting voice language, no longer first time
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Language preferences updated successfully");
            response.put("user", userData);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            System.err.println("Error updating language preferences: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(500)
                .body(Map.of("message", "Failed to update language preferences"));
        }
    }

    @PostMapping("/change-password")
    public ResponseEntity<Map<String, String>> changePassword(
            HttpServletRequest request,
            @RequestBody Map<String, String> passwordData) {
        try {
            Long userId = (Long) request.getAttribute("userId");
            
            if (userId == null) {
                return ResponseEntity.status(401)
                    .body(Map.of("message", "User not authenticated"));
            }
            
            String currentPassword = passwordData.get("currentPassword");
            String newPassword = passwordData.get("newPassword");
            
            if (currentPassword == null || currentPassword.trim().isEmpty()) {
                return ResponseEntity.badRequest()
                    .body(Map.of("message", "Current password is required"));
            }
            
            if (newPassword == null || newPassword.trim().isEmpty()) {
                return ResponseEntity.badRequest()
                    .body(Map.of("message", "New password is required"));
            }
            
            if (newPassword.length() < 6) {
                return ResponseEntity.badRequest()
                    .body(Map.of("message", "New password must be at least 6 characters long"));
            }
            
            Optional<PrimaryUser> userOpt = userRepository.findById(userId);
            
            if (userOpt.isEmpty()) {
                return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
            }
            
            PrimaryUser user = userOpt.get();
            
            // Verify current password
            if (!userService.checkPassword(currentPassword, user.getPassword())) {
                return ResponseEntity.status(401)
                    .body(Map.of("message", "Current password is incorrect"));
            }
            
            // Update password
            user.setPassword(passwordEncoder.encode(newPassword));
            userRepository.save(user);
            
            return ResponseEntity.ok(Map.of("message", "Password changed successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(500)
                .body(Map.of("message", "Failed to change password"));
        }
    }
}