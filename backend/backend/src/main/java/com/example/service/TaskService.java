package com.example.service;

import com.example.entity.Task;
import com.example.entity.TaskStatus;
import com.example.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository tr;

    public TaskService(TaskRepository tr){
        this.tr = tr;
    }

    // Create
    public Task createTask(Task task) {
        if (task.getStatus() == null) {
            task.setStatus(TaskStatus.TO_DO);
        }
        return tr.save(task);
    }

    // Read by ID
    public Task getTaskById(Long id){
        return tr.findById(id)
                 .orElseThrow(() -> new RuntimeException("Task not found"));
    }

    // Read all
    public List<Task> getAllTasks() {
        List<Task> tasks = tr.findAll();
        if(tasks.isEmpty()) {
            throw new RuntimeException("No tasks found");
        }
        return tasks;
    }

    // Update
    public Task updateTask(Long id, Task updatedTask) {
        return tr.findById(id).map(task -> {
            task.setTitre(updatedTask.getTitre());
            task.setDescription(updatedTask.getDescription());
            task.setStatus(updatedTask.getStatus());
            task.setProject(updatedTask.getProject());
            task.setAssignedUser(updatedTask.getAssignedUser());
            return tr.save(task);
        }).orElseThrow(() -> new RuntimeException("Task not found"));
    }

    // Delete
    public void deleteTask(Long id) {
        if(!tr.existsById(id)) {
            throw new RuntimeException("Task not found");
        }
        tr.deleteById(id);
    }
}
