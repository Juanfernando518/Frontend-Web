import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PersonSummary } from '../../models/person.models';
import { PersonService } from '../../services/person.service';
import { PersonCardComponent } from '../person-card/person-card.component';

@Component({
  selector: 'app-home',
  imports: [CommonModule, PersonCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  persons: PersonSummary[] = [];
  showOnlyActive = false;
  loading = false;
  toastMessage = '';
  showToast = false;

  constructor(
    private personService: PersonService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPersons();
  }

  loadPersons(): void {
    this.loading = true;
    this.personService.getPersons(this.showOnlyActive).subscribe({
      next: (data) => {
        this.persons = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar personas:', err);
        this.loading = false;
      },
    });
  }

  toggleFilter(): void {
    this.showOnlyActive = !this.showOnlyActive;
    this.loadPersons();
  }

  toggleActive(person: PersonSummary): void {
    this.personService.toggleActive(person.id).subscribe({
      next: (status) => {
        this.displayToast(status.message);
        this.loadPersons();
      },
      error: (err) => {
        console.error('Error al cambiar estado:', err);
      },
    });
  }

  verProyectos(personId: number): void {
    this.router.navigate(['/proyectos', personId]);
  }

  private displayToast(message: string): void {
    this.toastMessage = message;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }
}
