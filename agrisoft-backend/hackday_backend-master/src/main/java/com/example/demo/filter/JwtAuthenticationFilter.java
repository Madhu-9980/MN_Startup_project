package com.example.demo.filter;

import com.example.demo.security.JwtUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        
        // Skip JWT validation for OPTIONS requests (CORS preflight)
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            System.out.println("Skipping JWT validation for OPTIONS request (CORS preflight)");
            filterChain.doFilter(request, response);
            return;
        }
        
        // Skip JWT validation for auth endpoints
        String path = request.getRequestURI();
        System.out.println("Request path: " + path + " Method: " + request.getMethod());
        
        if (path.startsWith("/api/auth/")) {
            System.out.println("Skipping JWT validation for auth endpoint");
            filterChain.doFilter(request, response);
            return;
        }
        
        // Check for protected user endpoints
        if (path.startsWith("/api/user/")) {
            System.out.println("Checking JWT for protected endpoint: " + path);
            String authHeader = request.getHeader("Authorization");
            System.out.println("Authorization header: " + authHeader);
            
            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                System.out.println("Missing or invalid Authorization header");
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.getWriter().write("{\"message\":\"Authorization header missing or invalid\"}");
                response.setContentType("application/json");
                return;
            }
            
            String token = authHeader.substring(7);
            System.out.println("Extracted token: " + token.substring(0, Math.min(token.length(), 20)) + "...");
            
            try {
                boolean isValid = jwtUtil.validateToken(token);
                boolean isExpired = jwtUtil.isTokenExpired(token);
                System.out.println("Token validation - isValid: " + isValid + ", isExpired: " + isExpired);
                
                if (!isValid || isExpired) {
                    System.out.println("Invalid or expired token");
                    response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                    response.getWriter().write("{\"message\":\"Invalid or expired token\"}");
                    response.setContentType("application/json");
                    return;
                }
                
                // Extract user information from token
                String username = jwtUtil.getUsernameFromToken(token);
                Long userId = jwtUtil.getUserIdFromToken(token);
                System.out.println("Token valid for username: " + username + ", user ID: " + userId);
                
                // Set Spring Security authentication context
                UsernamePasswordAuthenticationToken authToken = 
                    new UsernamePasswordAuthenticationToken(username, null, new ArrayList<>());
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authToken);
                
                // Also add user ID to request attributes for controllers
                request.setAttribute("userId", userId);
                
            } catch (Exception e) {
                System.err.println("JWT validation error: " + e.getMessage());
                e.printStackTrace();
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.getWriter().write("{\"message\":\"Token validation failed\"}");
                response.setContentType("application/json");
                return;
            }
        }
        
        filterChain.doFilter(request, response);
    }
}