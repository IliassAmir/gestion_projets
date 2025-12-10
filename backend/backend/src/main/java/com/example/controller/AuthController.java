package com.example.controller;

import com.example.entity.User;
import com.example.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public User login(@RequestBody LoginRequest request) {
        User user = userService.getUserByEmail(request.email);
        if(user.getPassword().equals(request.password)){
            return user; // plus tard, renvoyer un JWT
        }
        throw new RuntimeException("Email ou mot de passe incorrect");
    }

    public static class LoginRequest {
        public String email;
        public String password;
    }
}
