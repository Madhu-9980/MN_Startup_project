package com.example.demo.controller;

import com.example.demo.model.PrimaryUser;
import com.example.demo.repository.PrimaryUserRepository;
import com.example.demo.service.PrimaryUserService;
import com.example.demo.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000","https://agrisoftaruk.netlify.app/"})
public class AuthController {

    @Autowired
    private PrimaryUserService userService;

    @Autowired
    private PrimaryUserRepository userRepository;
    
    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> registerUser(@RequestBody PrimaryUser registerRequest) {
        try {
            String response = userService.registerUser(registerRequest);
            Map<String, String> jsonResponse = Map.of("message", response);
            return ResponseEntity.ok(jsonResponse);
        } catch (RuntimeException e) {
            Map<String, String> errorResponse = Map.of("message", e.getMessage());
            
            // Return different status codes based on error type
            if (e.getMessage().contains("already taken") || e.getMessage().contains("already registered")) {
                return ResponseEntity.status(409).body(errorResponse); // Conflict
            } else if (e.getMessage().contains("required") || e.getMessage().contains("must be")) {
                return ResponseEntity.badRequest().body(errorResponse); // Bad Request
            } else {
                return ResponseEntity.status(500).body(errorResponse); // Internal Server Error
            }
        }
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> loginData) {
        try {
            String username = loginData.get("username");
            String password = loginData.get("password");

            // Validate input
            if (username == null || username.trim().isEmpty()) {
                Map<String, Object> errorResponse = Map.of("message", "Username is required");
                return ResponseEntity.badRequest().body(errorResponse);
            }
            
            if (password == null || password.trim().isEmpty()) {
                Map<String, Object> errorResponse = Map.of("message", "Password is required");
                return ResponseEntity.badRequest().body(errorResponse);
            }

            System.out.println("Login attempt for username: " + username);

            Optional<PrimaryUser> userOpt = userRepository.findByUsername(username.trim());

            if (userOpt.isEmpty()) {
                System.out.println("User not found: " + username);
                Map<String, Object> errorResponse = Map.of("message", "User does not exist. Please check your username or register first.");
                return ResponseEntity.status(404).body(errorResponse);
            }

            PrimaryUser user = userOpt.get();
            System.out.println("User found: " + user.getUsername() + ", ID: " + user.getId());
            
            if (!userService.checkPassword(password, user.getPassword())) {
                System.out.println("Password check failed for user: " + username);
                Map<String, Object> errorResponse = Map.of("message", "Incorrect password. Please try again.");
                return ResponseEntity.status(401).body(errorResponse);
            }

            // Login successful - generate JWT token and return user data
            String token = jwtUtil.generateToken(user.getUsername(), user.getId());
            String concatenatedId = user.getId() + user.getUsername();
            
            System.out.println("Login successful for user: " + username + ", Token generated");
            
            // Create user data map with null-safe values
            Map<String, Object> userData = new HashMap<>();
            userData.put("id", user.getId());
            userData.put("concatenatedId", concatenatedId);
            userData.put("username", user.getUsername());
            userData.put("email", user.getEmail());
            userData.put("phone", user.getPhone());
            userData.put("role", user.getRole());
            userData.put("profilePicture", user.getProfilePicture()); // Can be null
            userData.put("websiteLanguage", user.getWebsiteLanguage()); // Can be null
            userData.put("voiceLanguage", user.getVoiceLanguage()); // Can be null
            userData.put("isFirstTimeLogin", user.getVoiceLanguage() == null);
            
            Map<String, Object> successResponse = new HashMap<>();
            successResponse.put("message", "Login successful");
            successResponse.put("token", token);
            successResponse.put("user", userData);
            
            return ResponseEntity.ok(successResponse);
        } catch (Exception e) {
            System.err.println("Login error: " + e.getMessage());
            e.printStackTrace();
            Map<String, Object> errorResponse = Map.of("message", "Internal server error during login");
            return ResponseEntity.status(500).body(errorResponse);
        }
    }
}
