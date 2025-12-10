import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { ProjetService } from '../../services/projet.service';
import { TaskService } from '../../services/task.service';

import { Projet } from '../../models/projet.model';
import { Task } from '../../models/task.model';
import { Observable } from 'rxjs';

import { StatusBadgeComponent } from '../StatusBadgeComponent/status-badge.component';

@Component({
  selector: 'app-projet-details',
  standalone: true,
  imports: [CommonModule, StatusBadgeComponent],
  templateUrl: './projet-details.component.html',
  styleUrls: ['./projet-details.component.css']
})
export class ProjetDetailsComponent implements OnInit {

  projet?: Projet;

  tasks$!: Observable<Task[]>;   
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private projetService: ProjetService,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {

    // ✔️ Initialisation APRES injection
    this.tasks$ = this.taskService.tasks$;

    const id = +this.route.snapshot.params['id'];

    this.projetService.getById(id).subscribe(p => {

      if (!p) {
        this.router.navigate(['/projects']);
        return;
      }

      this.projet = p;

      // Charger les tâches du projet
      this.taskService.getTasksByProject(id).subscribe(() => {
        this.loading = false;
      });

    });
  }

  goBack() {
    this.router.navigate(['/projects']);
  }

  editProject() {
    this.router.navigate(['/projects/edit', this.projet?.id]);
  }

  editTask(id: number) {
    this.router.navigate(['/tasks/edit', id]);
  }

  createTask() {
    this.router.navigate(['/tasks/create'], {
      queryParams: { projectId: this.projet?.id }
    });
  }
}
