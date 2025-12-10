import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Projet } from '../models/projet.model';

@Injectable({
  providedIn: 'root'
})
export class ProjetService {

  /** Cache interne des projets */
  private _projects$ = new BehaviorSubject<Projet[]>([]); 
  public projects$ = this._projects$.asObservable();

  /** ID simulé auto-incrément */
  private nextId = 3;

  constructor() {
    // Mocks initiaux
    const mockProjets: Projet[] = [
      { id: 1, titre: 'Projet Alpha', description: 'Description du projet Alpha' },
      { id: 2, titre: 'Projet Beta', description: 'Description du projet Beta' }
    ];
    this._projects$.next(mockProjets);
  }

  /** Simule un chargement des projets */
  loadAll(): void {
    this._projects$.next(this._projects$.value);
  }

  /** Récupérer un projet par ID */
  getById(id: number): Observable<Projet | undefined> {
    return this.projects$.pipe(
      map(projects => projects.find(p => p.id === id))
    );
  }

  /** Créer un projet */
  create(project: Projet): Observable<Projet> {
    const newProject: Projet = { ...project, id: this.nextId++ };
    this._projects$.next([...this._projects$.value, newProject]);
    return new Observable<Projet>(observer => {
      observer.next(newProject);
      observer.complete();
    });
  }

  /** Mettre à jour un projet */
  update(id: number, project: Projet): Observable<Projet> {
    const updated = this._projects$.value.map(p => p.id === id ? { ...p, ...project } : p);
    this._projects$.next(updated);
    const updatedProject = updated.find(p => p.id === id)!;
    return new Observable<Projet>(observer => {
      observer.next(updatedProject);
      observer.complete();
    });
  }

  /** Supprimer un projet */
  delete(id: number): Observable<void> {
    const filtered = this._projects$.value.filter(p => p.id !== id);
    this._projects$.next(filtered);
    return new Observable<void>(observer => {
      observer.next();
      observer.complete();
    });
  }
}
