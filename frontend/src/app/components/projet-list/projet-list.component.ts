import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

import { ProjetService } from '../../services/projet.service';
import { Projet } from '../../models/projet.model';

@Component({
  selector: 'app-projet-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatTableModule, MatButtonModule],
  templateUrl: './projet-list.component.html',
  styleUrls: ['./projet-list.component.css']
})
export class ProjetListComponent implements OnInit {
  projets: Projet[] = [];
  loading = true;

  constructor(private projetService: ProjetService, private router: Router) {}

  ngOnInit(): void {
    this.projetService.projects$.subscribe(data => {
      this.projets = data;
      this.loading = false;
    });
  }

  createProject() {
    this.router.navigate(['/projects/add']);
  }

  editProject(id: number) {
    this.router.navigate(['/projects/edit', id]);
  }

  deleteProject(id: number) {
    this.projetService.delete(id);
  }
}
