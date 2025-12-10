import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:8080/auth';
  
  // Cache du user courant
  private _currentUser$ = new BehaviorSubject<User | null>(null);
  public currentUser$ = this._currentUser$.asObservable();

  constructor(private http: HttpClient) {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this._currentUser$.next(JSON.parse(storedUser));
    }
  }

  // Getter pour token
  get token(): string | null {
    return this._currentUser$.value?.token || null;
  }

  // Getter pour rôle
  get role(): string | null {
    return this._currentUser$.value?.role || null;
  }

  login(email: string, password: string): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap(user => {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this._currentUser$.next(user);
      })
    );
  }

  logout() {
    localStorage.removeItem('currentUser');
    this._currentUser$.next(null);
  }
}
