import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  /** Endpoint API */
  private apiUrl = 'http://localhost:8080/tasks';

  /** Cache interne des tâches */
  private _tasks$ = new BehaviorSubject<Task[]>([]);

  /** Observable pour les composants */
  public tasks$ = this._tasks$.asObservable();

constructor(private http: HttpClient) {
  // Données mock pour affichage immédiat
  const mockTasks: Task[] = [
    { id: 1, titre: 'Tâche 1', description: 'Description tâche 1', status: 'TO_DO', projectId: 1, assignedUserId: 1 },
    { id: 2, titre: 'Tâche 2', description: 'Description tâche 2', status: 'IN_PROGRESS', projectId: 2, assignedUserId: 2 },
    { id: 3, titre: 'Tâche 3', description: 'Description tâche 3', status: 'DONE', projectId: 1, assignedUserId: 3 }
  ];
  this._tasks$.next(mockTasks); // ✅ initialisation immédiate
}

  /** Chargement initial de toutes les tâches */
  loadAll(): void {
    this.http.get<Task[]>(this.apiUrl)
      .pipe(tap(data => this._tasks$.next(data)))
      .subscribe();
  }

  /** Récupérer une tâche depuis le cache par id */
  getById(id: number): Observable<Task | undefined> {
    return this.tasks$.pipe(
      map(tasks => tasks.find(t => t.id === id))
    );
  }

  /** Récupérer les tâches d’un projet spécifique (appel réseau) */
  getTasksByProject(projectId: number): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}?projectId=${projectId}`);
  }

  /** Créer une tâche puis rafraîchir le cache */
  create(task: Task): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task)
      .pipe(tap(() => this.loadAll()));
  }

  /** Mettre à jour une tâche puis rafraîchir le cache */
  update(id: number, task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${id}`, task)
      .pipe(tap(() => this.loadAll()));
  }

  /** Supprimer une tâche puis rafraîchir le cache */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(tap(() => this.loadAll()));
  }
}
