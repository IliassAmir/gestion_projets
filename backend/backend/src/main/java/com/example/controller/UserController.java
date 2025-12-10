package com.example.controller;

import com.example.entity.User;
import com.example.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService us;

    @Autowired
    public UserController(UserService us){
        this.us = us;
    }

    // ---------------- Create ----------------
    @PostMapping
    public User createUser(@RequestBody User user){
        return us.createUser(user);
    }

    // ---------------- Read all ----------------
    @GetMapping
    public List<User> getAllUsers(){
        return us.getAllUsers();
    }

    // ---------------- Read by ID ----------------
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id){
        return us.getUserById(id);
    }

    // ---------------- Update ----------------
    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User user){
        return us.updateUser(id, user);
    }

    // ---------------- Delete ----------------
    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id){
        us.deleteUser(id);
    }
}
