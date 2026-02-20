import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonSummary, ContactLink } from '../../models/person.models';

@Component({
  selector: 'app-person-card',
  imports: [CommonModule],
  templateUrl: './person-card.component.html',
  styleUrl: './person-card.component.css',
})
export class PersonCardComponent {
  @Input({ required: true }) person!: PersonSummary;
  @Output() viewProjects = new EventEmitter<number>();
  @Output() toggleActive = new EventEmitter<PersonSummary>();

  getFullName(): string {
    return `${this.person.firstName} ${this.person.lastName}`;
  }

  getLinkIcon(link: ContactLink): string {
    const name = link.name.toLowerCase();
    if (name.includes('github')) return 'github';
    if (name.includes('linkedin')) return 'linkedin';
    return 'link';
  }

  onViewProjects(): void {
    this.viewProjects.emit(this.person.id);
  }

  onToggleActive(): void {
    this.toggleActive.emit(this.person);
  }
}
