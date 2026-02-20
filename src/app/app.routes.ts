import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProjectsComponent } from './components/projects/projects.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'proyectos/:id', component: ProjectsComponent },
  { path: 'proyectos', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/home' }
];
