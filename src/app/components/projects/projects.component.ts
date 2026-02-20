import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PersonDetail, ContactLink, Project } from '../../models/person.models';
import { PersonService } from '../../services/person.service';
import { ProjectCardComponent } from '../project-card/project-card.component';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, FormsModule, ProjectCardComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent implements OnInit {
  person: PersonDetail | null = null;
  projects: Project[] = [];
  personId!: number;

  loading = true;
  personNotFound = false;

  minCostInput: number | null = null;
  filterApplied = false;
  filterValue = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private personService: PersonService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.personId = Number(idParam);

    if (isNaN(this.personId)) {
      this.personNotFound = true;
      this.loading = false;
      return;
    }

    this.loadPerson();
    this.loadProjects();
  }

  loadPerson(): void {
    this.personService.getPersonById(this.personId).subscribe({
      next: (data) => {
        this.person = data;
      },
      error: () => {
        this.personNotFound = true;
        this.loading = false;
      },
    });
  }

  loadProjects(minCost?: number): void {
    this.loading = true;
    this.personService.getProjects(this.personId, minCost).subscribe({
      next: (response) => {
        this.projects = response.projects;
        this.filterApplied = response.filterApplied;
        if (response.minCost !== null) {
          this.filterValue = response.minCost;
        }
        this.loading = false;
      },
      error: () => {
        this.projects = [];
        this.loading = false;
      },
    });
  }

  applyFilter(): void {
    if (this.minCostInput !== null && this.minCostInput >= 0) {
      this.filterValue = this.minCostInput;
      this.loadProjects(this.minCostInput);
    }
  }

  clearFilter(): void {
    this.minCostInput = null;
    this.filterApplied = false;
    this.filterValue = 0;
    this.loadProjects();
  }

  goBack(): void {
    this.router.navigate(['/home']);
  }

  getFullName(): string {
    if (!this.person) return '';
    return `${this.person.firstName} ${this.person.lastName}`;
  }

  getLinkIcon(link: ContactLink): string {
    const name = link.name.toLowerCase();
    if (name.includes('github')) return 'github';
    if (name.includes('linkedin')) return 'linkedin';
    return 'link';
  }

  formatCost(cost: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(cost);
  }
}
