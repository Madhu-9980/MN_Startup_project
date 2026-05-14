package com.example.demo.service;


import com.example.demo.model.PrimaryUser;
import com.example.demo.repository.PrimaryUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Primary;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.Optional;
import java.util.Set;

@Service
public class PrimaryUserService {

    @Autowired
    private PrimaryUserRepository primaryUserRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    public Optional<PrimaryUser> getUserById(Long id) {
        return primaryUserRepository.findById(id);
    }

    public String registerUser(PrimaryUser registerRequest) {
        // Validate input fields
        if (registerRequest.getUsername() == null || registerRequest.getUsername().trim().isEmpty()) {
            throw new RuntimeException("Username is required");
        }
        
        if (registerRequest.getEmail() == null || registerRequest.getEmail().trim().isEmpty()) {
            throw new RuntimeException("Email is required");
        }
        
        if (registerRequest.getPhone() == null || registerRequest.getPhone().trim().isEmpty()) {
            throw new RuntimeException("Phone number is required");
        }
        
        if (registerRequest.getPassword() == null || registerRequest.getPassword().trim().isEmpty()) {
            throw new RuntimeException("Password is required");
        }
        
        if (registerRequest.getPassword().length() < 6) {
            throw new RuntimeException("Password must be at least 6 characters long");
        }
        
        if (registerRequest.getRole() == null || registerRequest.getRole().trim().isEmpty()) {
            throw new RuntimeException("Role selection is required");
        }

        // Check if username already exists
        if (primaryUserRepository.findByUsername(registerRequest.getUsername().trim()).isPresent()) {
            throw new RuntimeException("Username '" + registerRequest.getUsername() + "' is already taken. Please choose a different username.");
        }
        
        // Check if email already exists
        if (primaryUserRepository.findByEmail(registerRequest.getEmail().trim()).isPresent()) {
            throw new RuntimeException("Email '" + registerRequest.getEmail() + "' is already registered. Please use a different email or try logging in.");
        }

        // Create new user
        PrimaryUser user = new PrimaryUser();
        user.setUsername(registerRequest.getUsername().trim());
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword())); // Hash password
        user.setEmail(registerRequest.getEmail().trim());
        user.setPhone(registerRequest.getPhone().trim());
        user.setRole(registerRequest.getRole().trim());
        
        primaryUserRepository.save(user);
        return "Registration successful! You can now log in with your credentials.";
    }
    
    public boolean checkPassword(String rawPassword, String encodedPassword) {
        return passwordEncoder.matches(rawPassword, encodedPassword);
    }
}
