import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-task-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-details.component.html',
  styleUrls: ['./task-details.component.css']
})
export class TaskDetailsComponent implements OnInit {

  task$!: Observable<Task | undefined>;  // Observable pour le template

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.params['id'];
    this.task$ = this.taskService.getById(id);
  }

  back(): void {
    this.router.navigate(['/tasks']);
  }

    editTask(taskId?: number): void {
    if (taskId) {
      this.router.navigate(['/tasks/edit', taskId]);
    }
  }
}



