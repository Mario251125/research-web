import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

export interface Proyecto {
  id?: number;
  codigo: string;
  titulo: string;
  estado: 'Pendiente' | 'En Progreso' | 'Completado' | 'Cancelado';
  areaConocimiento: string;
  caracteristicas: string;
  objetivoGeneral: string;
  objetivosEspecificos: string;
  resumen: string;
  fechaInicio: string;
  fechaFin: string;
  presupuesto?: number;
  investigadorPrincipal: {
    nroIdentificacion: string;
    nombresApellidos: string;
    horasDedicacion: number;
  };
  cronograma: Tarea[];
  sede?: string;
  facultad?: string;
  programa?: string;
  grupoInvestigacion?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Tarea {
  id?: number;
  nombre: string;
  fechaInicio: string;
  fechaFin: string;
  completada?: boolean;
  descripcion?: string;
}

export interface ProyectoResponse {
  data: Proyecto[];
  total: number;
  page: number;
  limit: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProyectoService {
  private apiUrl = `${environment.apiUrl}/proyectos`;

  constructor(private http: HttpClient) {}

  // Get all projects with pagination and filters
  getProyectos(filters?: any): Observable<ProyectoResponse> {
    const params = filters ? { params: filters } : {};
    return this.http.get<ProyectoResponse>(this.apiUrl, params)
      .pipe(catchError(this.handleError));
  }

  // Get single project by ID
  getProyectoById(id: number): Observable<Proyecto> {
    return this.http.get<Proyecto>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Create new project
  createProyecto(proyecto: Proyecto): Observable<Proyecto> {
    return this.http.post<Proyecto>(this.apiUrl, proyecto)
      .pipe(catchError(this.handleError));
  }

  // Update existing project
  updateProyecto(id: number, proyecto: Proyecto): Observable<Proyecto> {
    return this.http.put<Proyecto>(`${this.apiUrl}/${id}`, proyecto)
      .pipe(catchError(this.handleError));
  }

  // Delete project
  deleteProyecto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Get project statistics
  getEstadisticas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/estadisticas`)
      .pipe(catchError(this.handleError));
  }

  // Export projects to Excel
  exportToExcel(filters?: any): Observable<Blob> {
    return this.http.post(`${this.apiUrl}/export/excel`, filters, {
      responseType: 'blob'
    }).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Error desconocido';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error ${error.status}: ${error.error?.message || error.statusText}`;
    }
    
    console.error('ProyectoService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
