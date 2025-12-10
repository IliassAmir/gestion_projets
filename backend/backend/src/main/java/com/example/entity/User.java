package com.example.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Column;
import jakarta.persistence.OneToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.FetchType;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumType;

import lombok.Data;               // pour getters/setters, equals, hashCode, toString
import lombok.NoArgsConstructor;   // constructeur sans arguments
import lombok.AllArgsConstructor;  // constructeur avec tous les champs
import lombok.Builder;            // pour builder pattern


import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;


import java.util.List;
import java.util.ArrayList;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "users")
@Entity

public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotEmpty
    @Size(min = 2)
    private String nom;

    @NotEmpty
    @Email
    @Column(unique=true)
    String email;

    @NotEmpty
    @Size(min = 6)
    String password;

    @NotNull
    @Enumerated(EnumType.STRING)
    private Role role;

    @OneToMany(mappedBy="assignedUser",cascade=CascadeType.ALL)
    private List<Task> tasks =  new ArrayList<>();

    public User(Long id, String nom,String email,String password,List<Task> tasks){
      this.id=id;
      this.nom=nom;
      this.email=email;
      this.password=password;
      this.tasks=tasks;
    }



}
