import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  getAllUsers() {
    throw new Error('Method not implemented.');
  }

  /** Endpoint API */
  private apiUrl = 'http://localhost:8080/users';

  /** Cache interne des utilisateurs */
  private _users$ = new BehaviorSubject<User[]>([]);

  /** Observable pour les composants */
  public users$ = this._users$.asObservable();

constructor(private http: HttpClient) {
  // Données mock pour que l'UI affiche directement des utilisateurs
  const mockUsers: User[] = [
    {
      id: 1, nom: 'Alice', email: 'alice@example.com',
      password: '',
      role: ''
    },
    {
      id: 2, nom: 'Bob', email: 'bob@example.com',
      password: '',
      role: ''
    },
    {
      id: 3, nom: 'Charlie', email: 'charlie@example.com',
      password: '',
      role: ''
    }
  ];
  this._users$.next(mockUsers); // ✅ initialisation immédiate
}

  /** Chargement initial des utilisateurs */
  loadAll(): void {
    this.http.get<User[]>(this.apiUrl)
      .pipe(tap(data => this._users$.next(data)))
      .subscribe();
  }

  /** Récupérer un utilisateur depuis le cache par id */
  getById(id: number): Observable<User | undefined> {
    return this.users$.pipe(
      map(users => users.find(u => u.id === id))
    );
  }

  /** Créer un utilisateur puis rafraîchir le cache */
  create(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user)
      .pipe(tap(() => this.loadAll()));
  }

  /** Mettre à jour un utilisateur puis rafraîchir le cache */
  update(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user)
      .pipe(tap(() => this.loadAll()));
  }

  /** Supprimer un utilisateur puis rafraîchir le cache */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(tap(() => this.loadAll()));
  }
}
