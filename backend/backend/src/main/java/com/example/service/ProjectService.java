package com.example.service;

import com.example.entity.Projet;
import com.example.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    private final ProjectRepository pr;

    public ProjectService(ProjectRepository pr){
        this.pr = pr;
    }

    // Create
    public Projet createProject(Projet project) {
        // logique métier : vérifier que dateFin > dateDebut
        if(project.getDateFin().isBefore(project.getDateDebut()))
            throw new RuntimeException("La date de fin doit être après la date de début");
        return pr.save(project);
    }

    // Read all
    public List<Projet> getAllProjects() {
        return pr.findAll();
    }

    // Read by ID
    public Projet getProjectById(Long id) {
        return pr.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found"));
    }

    // Update
    public Projet updateProject(Long id, Projet updatedProject) {
        return pr.findById(id).map(project -> {
            project.setTitre(updatedProject.getTitre());
            project.setDescription(updatedProject.getDescription());
            project.setDateDebut(updatedProject.getDateDebut());
            project.setDateFin(updatedProject.getDateFin());
            return pr.save(project);
        }).orElseThrow(() -> new RuntimeException("Project not found"));
    }

    // Delete
    public void deleteProject(Long id) {
        if(!pr.existsById(id))
            throw new RuntimeException("Project not found");
        pr.deleteById(id);
    }
}
