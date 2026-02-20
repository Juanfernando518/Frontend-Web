import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PersonSummary, PersonDetail, PersonStatus, PersonProjects } from '../models/person.models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  private readonly apiUrl = `${environment.apiUrl}/persons`;

  constructor(private http: HttpClient) {}

  getPersons(activeOnly: boolean): Observable<PersonSummary[]> {
    const url = activeOnly
      ? `${this.apiUrl}?activeOnly=true`
      : this.apiUrl;
    return this.http.get<PersonSummary[]>(url);
  }

  getPersonById(id: number): Observable<PersonDetail> {
    return this.http.get<PersonDetail>(`${this.apiUrl}/${id}`);
  }

  getProjects(personId: number, minCost?: number): Observable<PersonProjects> {
    let params = new HttpParams();
    if (minCost !== undefined && minCost !== null) {
      params = params.set('minCost', minCost.toString());
    }
    return this.http.get<PersonProjects>(`${this.apiUrl}/${personId}/projects`, { params });
  }

  toggleActive(id: number): Observable<PersonStatus> {
    return this.http.patch<PersonStatus>(`${this.apiUrl}/${id}/toggle-active`, {});
  }
}
