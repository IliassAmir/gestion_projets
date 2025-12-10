import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { ProjetService } from '../../services/projet.service';
import { UserService } from '../../services/user.service';
import { Task } from '../../models/task.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit {

  taskForm!: FormGroup;
  isEditMode = false;
  taskId?: number;

  projects$!: Observable<any>;
  users$!: Observable<any>;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private projetService: ProjetService,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.projects$ = this.projetService.projects$;
    this.users$ = this.userService.users$;

    this.taskForm = this.fb.group({
      titre: ['', Validators.required],
      description: [''],
      status: ['TO_DO', Validators.required],
      projectId: [null, Validators.required],
      assignedUserId: [null]
    });

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.taskId = +params['id'];
        this.loadTask();
      }
    });
  }

  loadTask(): void {
    this.taskService.getById(this.taskId!).subscribe(task => {
      if (task) {
        this.taskForm.patchValue({
          titre: task.titre,
          description: task.description,
          status: task.status,
          projectId: task.projectId,        // ✅ juste le nombre
          assignedUserId: task.assignedUserId // ✅ juste le nombre
        });
      }
    });
  }

  onSubmit(): void {
    if (this.taskForm.invalid) return;

    const payload: Task = this.taskForm.value;

    if (this.isEditMode) {
      this.taskService.update(this.taskId!, payload).subscribe(() => this.router.navigate(['/tasks']));
    } else {
      this.taskService.create(payload).subscribe(() => this.router.navigate(['/tasks']));
    }
  }

  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}
