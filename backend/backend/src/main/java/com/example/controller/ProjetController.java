package com.example.controller;

import com.example.entity.Projet;
import com.example.service.ProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/projects")
@CrossOrigin(origins = "http://localhost:4200")
public class ProjetController {

    private final ProjectService ps;

    @Autowired
    public ProjetController(ProjectService ps){
        this.ps = ps;
    }

    @PostMapping
    public Projet createProject(@RequestBody Projet project){
        return ps.createProject(project);
    }

    @GetMapping
    public List<Projet> getAllProjects(){
        return ps.getAllProjects();
    }

    @GetMapping("/{id}")
    public Projet getProjectById(@PathVariable Long id){
        return ps.getProjectById(id);
    }

    @PutMapping("/{id}")
    public Projet updateProject(@PathVariable Long id, @RequestBody Projet project){
        return ps.updateProject(id, project);
    }

    @DeleteMapping("/{id}")
    public void deleteProject(@PathVariable Long id){
        ps.deleteProject(id);
    }
}
