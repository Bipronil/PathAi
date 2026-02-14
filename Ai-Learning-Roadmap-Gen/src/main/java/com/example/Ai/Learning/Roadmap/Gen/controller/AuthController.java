package com.example.Ai.Learning.Roadmap.Gen.controller;

import com.example.Ai.Learning.Roadmap.Gen.dto.LoginRequest;
import com.example.Ai.Learning.Roadmap.Gen.dto.RegisterRequest;
import com.example.Ai.Learning.Roadmap.Gen.model.User;
import com.example.Ai.Learning.Roadmap.Gen.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@CrossOrigin
@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    // Register API
    @PostMapping("/register")
    public User register(@RequestBody RegisterRequest request) {
        return userService.register(request);
    }

    // Login API
    @PostMapping("/login")
    public User login(@RequestBody LoginRequest request) {
        return userService.login(request);
    }
}
