import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatTableModule, MatButtonModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  loading = true; // ✅ on ajoute cette propriété

  constructor(private taskService: TaskService, private router: Router) {}

  ngOnInit(): void {
    this.taskService.tasks$.subscribe((data) => {
      this.tasks = data;
      this.loading = false; // ✅ les données sont chargées
    });
  }

  createTask() {
    this.router.navigate(['/tasks/add']);
  }

  editTask(id: number) {
    this.router.navigate(['/tasks/edit', id]);
  }

  deleteTask(id: number) {
    this.taskService.delete(id);
  }
}
