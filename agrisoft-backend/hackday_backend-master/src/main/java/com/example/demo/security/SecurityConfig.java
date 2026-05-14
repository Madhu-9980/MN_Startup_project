package com.example.demo.security;

import com.example.demo.filter.JwtAuthenticationFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityCustomizer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            // 1. Disable CSRF
            .csrf(csrf -> csrf.disable())

            // 2. Apply the detailed CORS configuration defined below
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))

            // 3. Set session management to stateless, essential for JWT/API-based security
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

            // 4. Define authorization rules
            .authorizeHttpRequests(auth -> auth
                    // Public endpoints for login and registration
                    .requestMatchers("/api/auth/**").permitAll()
                    // Public endpoints for newsletter, reports, and feedback
                    .requestMatchers("/api/newsletter/**").permitAll()
                    .requestMatchers("/api/reports/**").permitAll()
                    .requestMatchers("/api/feedback/**").permitAll()
                    // Allow OPTIONS requests for all endpoints (CORS preflight)
                    .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                    // Protected user endpoints require authentication
                    .requestMatchers("/api/user/**").authenticated()
                    // All other requests must be authenticated
                    .anyRequest().authenticated()
            )
            
            // 5. Add JWT authentication filter
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        
        // 5. Specify allowed origins for your React app
        configuration.setAllowedOrigins(List.of("http://localhost:5173", "http://localhost:3000","https://agrisoftaruk.netlify.app/"));
        
        // 6. Allow all methods and headers, as seen in your working example
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("*"));
        
        // 7. Explicitly set exposed headers for response
        configuration.setExposedHeaders(List.of("Access-Control-Allow-Origin", "Access-Control-Allow-Credentials"));
        
        // 8. Allow credentials (cookies, auth headers), which is crucial for auth
        configuration.setAllowCredentials(true);
        
        // 9. Set max age for preflight cache
        configuration.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration); // Apply this configuration to all paths

        return source;
    }

    @Bean
    public WebSecurityCustomizer webSecurityCustomizer() {
        // 8. Tell Spring Security to completely ignore OPTIONS pre-flight requests
        // This is a key improvement to prevent CORS issues before authentication kicks in.
        return web -> web.ignoring().requestMatchers(HttpMethod.OPTIONS, "/**");
    }
    
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}