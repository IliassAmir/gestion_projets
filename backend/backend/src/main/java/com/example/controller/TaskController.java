package com.example.controller;

import com.example.entity.Task;
import com.example.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = "http://localhost:4200")
public class TaskController {

    private final TaskService ts;

    @Autowired
    public TaskController(TaskService ts){
        this.ts = ts;
    }

    @PostMapping
    public Task createTask(@RequestBody Task task){
        return ts.createTask(task);
    }

    @GetMapping
    public List<Task> getAllTasks(){
        return ts.getAllTasks();
    }

    @GetMapping("/{id}")
    public Task getTaskById(@PathVariable Long id){
        return ts.getTaskById(id);
    }

    @PutMapping("/{id}")
    public Task updateTask(@PathVariable Long id, @RequestBody Task task){
        return ts.updateTask(id, task);
    }

    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable Long id){
        ts.deleteTask(id);
    }
}
