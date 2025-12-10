package com.example.service;

import com.example.entity.User;
import com.example.entity.Role;
import com.example.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository ur;

    public UserService(UserRepository ur) {
        this.ur = ur;
    }

    // Create
    public User createUser(User user) {
        // Vérifier que l'email n'existe pas déjà
        if (ur.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already in use");
        }
        // Mettre un rôle par défaut si null
        if (user.getRole() == null) {
            user.setRole(Role.DEV);
        }
        return ur.save(user);
    }

    // Read all
    public List<User> getAllUsers() {
        List<User> users = ur.findAll();
        if (users.isEmpty()) {
            throw new RuntimeException("No users found");
        }
        return users;
    }

    // Read by ID
    public User getUserById(Long id) {
        return ur.findById(id)
                 .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // Update
    public User updateUser(Long id, User updatedUser) {
        return ur.findById(id).map(user -> {
            user.setNom(updatedUser.getNom());
            user.setEmail(updatedUser.getEmail());
            user.setPassword(updatedUser.getPassword());
            user.setRole(updatedUser.getRole());
            return ur.save(user);
        }).orElseThrow(() -> new RuntimeException("User not found"));
    }

    // Delete
    public void deleteUser(Long id) {
        if (!ur.existsById(id)) {
            throw new RuntimeException("User not found");
        }
        ur.deleteById(id);
    }

    // Méthode utilitaire : chercher par email
    public User getUserByEmail(String email) {
        return ur.findByEmail(email)
                 .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
