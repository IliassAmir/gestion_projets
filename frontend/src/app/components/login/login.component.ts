import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Connexion</h2>
    <form (ngSubmit)="login()">
      <label>Email: <input [(ngModel)]="email" name="email" required /></label>
      <label>Mot de passe: <input type="password" [(ngModel)]="password" name="password" required /></label>
      <button type="submit">Se connecter</button>
    </form>
    <p *ngIf="error" style="color:red">{{ error }}</p>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    // Utilisateurs mock
    const users = [
      { id: 1, nom: 'Alice', email: 'alice@example.com', role: 'ADMIN', token: 'fake-jwt-token' },
      { id: 2, nom: 'Bob', email: 'bob@example.com', role: 'USER', token: 'fake-jwt-token' }
    ];

    const user = users.find(u => u.email === this.email);

    if (user && this.password === '1234') {
      // On met à jour le currentUser via le AuthService
      localStorage.setItem('currentUser', JSON.stringify(user));
      this.auth['_currentUser$'].next(user); // ✅ hack pour mock
      this.router.navigate(['/projects']); // redirection
    } else {
      this.error = 'Email ou mot de passe incorrect';
    }
  }
}
