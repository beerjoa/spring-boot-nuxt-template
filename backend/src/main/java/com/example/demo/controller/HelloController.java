package com.example.demo.controller;

import com.example.demo.dto.HelloResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.time.LocalDateTime;

@RestController
public class HelloController {
    
    @GetMapping("/api/hello")
    public HelloResponse hello() {
        return new HelloResponse("Hello from Spring Boot!", LocalDateTime.now().toString());
    }
}
