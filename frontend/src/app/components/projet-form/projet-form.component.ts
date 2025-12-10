import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProjetService } from '../../services/projet.service';
import { Projet } from '../../models/projet.model';

@Component({
  selector: 'app-projet-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projet-form.component.html',
  styleUrls: ['./projet-form.component.css']
})
export class ProjetFormComponent implements OnInit {

  projet: Projet = {} as Projet;
  isEdit = false;

  constructor(
    private projetService: ProjetService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];

    if (id) {
      this.isEdit = true;

      // On récupère le projet depuis BehaviorSubject
      this.projetService.getById(+id).subscribe(p => {
        if (p) this.projet = { ...p };
      });
    }
  }

  save() {
    if (this.isEdit) {
      this.projetService.update(this.projet.id!, this.projet)
        .subscribe(() => this.router.navigate(['/projects']));
    } else {
      this.projetService.create(this.projet)
        .subscribe(() => this.router.navigate(['/projects']));
    }
  }
}
