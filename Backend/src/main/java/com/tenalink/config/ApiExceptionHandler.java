package com.tenalink.config;

import com.tenalink.auth.exception.AuthenticationFailedException;
import com.tenalink.auth.exception.RegistrationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class ApiExceptionHandler {
    @ExceptionHandler(AuthenticationFailedException.class)
    ResponseEntity<Map<String, String>> authenticationFailed() {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("error", "Unauthorized", "message", "Invalid credentials"));
    }

    @ExceptionHandler(RegistrationException.class)
    ResponseEntity<Map<String, String>> registrationFailed(RegistrationException exception) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", "Bad Request", "message", exception.getMessage()));
    }
}
