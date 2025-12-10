import { Routes } from '@angular/router';

// Users
import { UserListComponent } from './components/user-list/user-list.component';
import { UserFormComponent } from './components/user-form/user-form.component';
import { UserDetailsComponent } from './components/user-detail/user-details.component';

// Tasks
import { TaskListComponent } from './components/task-list/task-list.component';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskDetailsComponent } from './components/task-detail/task-details.component';

// Projects
import { ProjetListComponent } from './components/projet-list/projet-list.component';
import { ProjetFormComponent } from './components/projet-form/projet-form.component';
import { ProjetDetailsComponent } from './components/projet-detail/projet-details.component';

// Guards
import { RoleGuard } from './guards/role.guard';

import { AuthGuard } from './guards/auth.guard';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
  // Users
  { path: 'users', component: UserListComponent, canActivate: [AuthGuard] },
  { path: 'users/add', component: UserFormComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['ADMIN'] } },
  { path: 'users/edit/:id', component: UserFormComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['ADMIN'] } },
  { path: 'users/:id', component: UserDetailsComponent, canActivate: [AuthGuard] },

  // Tasks
  { path: 'tasks', component: TaskListComponent, canActivate: [AuthGuard] },
  { path: 'tasks/add', component: TaskFormComponent, canActivate: [AuthGuard] },
  { path: 'tasks/edit/:id', component: TaskFormComponent, canActivate: [AuthGuard] },
  { path: 'tasks/:id', component: TaskDetailsComponent, canActivate: [AuthGuard] },

  // Projects
  { path: 'projects', component: ProjetListComponent, canActivate: [AuthGuard] },
  { path: 'projects/add', component: ProjetFormComponent, canActivate: [AuthGuard] },
  { path: 'projects/edit/:id', component: ProjetFormComponent, canActivate: [AuthGuard] },
  { path: 'projects/:id', component: ProjetDetailsComponent, canActivate: [AuthGuard] },

  { path: 'login', component: LoginComponent },

  // Default route
  { path: '', redirectTo: '/projects', pathMatch: 'full' },
  { path: '**', redirectTo: '/projects' }
];
