package com.example.repository;

import com.example.entity.Projet;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Projet, Long> {
    Optional<Projet> findByEmail(String email);
}
