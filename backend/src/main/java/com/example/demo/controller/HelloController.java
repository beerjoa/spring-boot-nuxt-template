package com.example.demo.controller;

import java.time.LocalDateTime;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.common.response.ApiResponse;
import com.example.demo.dto.HelloResponse;

@RestController
public class HelloController {
    
    @GetMapping("/api/hello")
    public ApiResponse<HelloResponse> hello() {
        return ApiResponse.success(
            new HelloResponse("Hello from Spring Boot!", LocalDateTime.now().toString())
        );
    }
}
