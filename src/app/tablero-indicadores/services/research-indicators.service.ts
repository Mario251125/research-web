import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ResearchDashboardData, Distinction, ResearchSeedbed, ResearchGroup, ResearchProject, ResearchProduct } from '../models/research-dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class ResearchIndicatorsService {
  private apiUrl = '/api/research-indicators';

  constructor(private http: HttpClient) {}

  getDashboardData(): Observable<ResearchDashboardData> {
    return this.http.get<ResearchDashboardData>(`${this.apiUrl}/dashboard`);
  }

  getDistinctions(filters?: any): Observable<Distinction[]> {
    return this.http.get<Distinction[]>(`${this.apiUrl}/distinctions`, { params: filters });
  }

  createDistinction(distinction: Distinction): Observable<Distinction> {
    return this.http.post<Distinction>(`${this.apiUrl}/distinctions`, distinction);
  }

  updateDistinction(id: number, distinction: Distinction): Observable<Distinction> {
    return this.http.put<Distinction>(`${this.apiUrl}/distinctions/${id}`, distinction);
  }

  deleteDistinction(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/distinctions/${id}`);
  }

  getSeedbeds(filters?: any): Observable<ResearchSeedbed[]> {
    return this.http.get<ResearchSeedbed[]>(`${this.apiUrl}/seedbeds`, { params: filters });
  }

  createSeedbed(seedbed: ResearchSeedbed): Observable<ResearchSeedbed> {
    return this.http.post<ResearchSeedbed>(`${this.apiUrl}/seedbeds`, seedbed);
  }

  updateSeedbed(id: number, seedbed: ResearchSeedbed): Observable<ResearchSeedbed> {
    return this.http.put<ResearchSeedbed>(`${this.apiUrl}/seedbeds/${id}`, seedbed);
  }

  getResearchGroups(filters?: any): Observable<ResearchGroup[]> {
    return this.http.get<ResearchGroup[]>(`${this.apiUrl}/research-groups`, { params: filters });
  }

  getResearchProjects(filters?: any): Observable<ResearchProject[]> {
    return this.http.get<ResearchProject[]>(`${this.apiUrl}/research-projects`, { params: filters });
  }

  getResearchProducts(filters?: any): Observable<ResearchProduct[]> {
    return this.http.get<ResearchProduct[]>(`${this.apiUrl}/research-products`, { params: filters });
  }

  exportData(format: string, filter: string, dateRange: any): void {
    const params = {
      format,
      filter,
      startDate: dateRange.start,
      endDate: dateRange.end
    };
    
    this.http.get(`${this.apiUrl}/export`, { params, responseType: 'blob' })
      .subscribe(response => {
        const blob = new Blob([response], { type: format === 'pdf' ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `research-indicators.${format}`;
        a.click();
        window.URL.revokeObjectURL(url);
      });
  }
}
