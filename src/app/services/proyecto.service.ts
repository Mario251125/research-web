import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Proyecto, Convocatoria, ApiResponse } from '../models/proyecto.models';

@Injectable({
  providedIn: 'root'
})
export class ProyectoService {
  private apiUrl = 'http://localhost:8000/api'; // Adjust URL as needed

  constructor(private http: HttpClient) { }

  // Project CRUD operations
  getProyectos(): Observable<Proyecto[]> {
    return this.http.get<ApiResponse<Proyecto[]>>(`${this.apiUrl}/proyectos`)
      .pipe(
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  getProyecto(id: number): Observable<Proyecto> {
    return this.http.get<ApiResponse<Proyecto>>(`${this.apiUrl}/proyectos/${id}`)
      .pipe(
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  createProyecto(proyecto: Proyecto): Observable<Proyecto> {
    const formData = this.createFormData(proyecto);
    return this.http.post<ApiResponse<Proyecto>>(`${this.apiUrl}/proyectos`, formData)
      .pipe(
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  updateProyecto(id: number, proyecto: Proyecto): Observable<Proyecto> {
    const formData = this.createFormData(proyecto);
    return this.http.put<ApiResponse<Proyecto>>(`${this.apiUrl}/proyectos/${id}`, formData)
      .pipe(
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  deleteProyecto(id: number): Observable<boolean> {
    return this.http.delete<ApiResponse<boolean>>(`${this.apiUrl}/proyectos/${id}`)
      .pipe(
        map(response => response.success),
        catchError(this.handleError)
      );
  }

  // Convocatorias
  getConvocatorias(): Observable<Convocatoria[]> {
    return this.http.get<ApiResponse<Convocatoria[]>>(`${this.apiUrl}/convocatorias`)
      .pipe(
        map(response => response.data),
        catchError(this.handleError)
      );
  }

  // File upload
  uploadFile(file: File, proyectoId?: number): Observable<string> {
    const formData = new FormData();
    formData.append('file', file);
    if (proyectoId) {
      formData.append('proyectoId', proyectoId.toString());
    }

    return this.http.post<ApiResponse<{ url: string }>>(`${this.apiUrl}/upload`, formData)
      .pipe(
        map(response => response.data.url),
        catchError(this.handleError)
      );
  }

  // Dropdown data
  getPaises(): Observable<string[]> {
    return this.http.get<ApiResponse<string[]>>(`${this.apiUrl}/paises`)
      .pipe(map(response => response.data));
  }

  getDepartamentos(pais: string): Observable<string[]> {
    return this.http.get<ApiResponse<string[]>>(`${this.apiUrl}/departamentos/${pais}`)
      .pipe(map(response => response.data));
  }

  getCiudades(departamento: string): Observable<string[]> {
    return this.http.get<ApiResponse<string[]>>(`${this.apiUrl}/ciudades/${departamento}`)
      .pipe(map(response => response.data));
  }

  getFacultades(): Observable<string[]> {
    return this.http.get<ApiResponse<string[]>>(`${this.apiUrl}/facultades`)
      .pipe(map(response => response.data));
  }

  getProgramas(facultad: string): Observable<string[]> {
    return this.http.get<ApiResponse<string[]>>(`${this.apiUrl}/programas/${facultad}`)
      .pipe(map(response => response.data));
  }

  private createFormData(proyecto: Proyecto): FormData {
    const formData = new FormData();
    
    // Append basic project data
    Object.keys(proyecto).forEach(key => {
      const value = proyecto[key as keyof Proyecto];
      
      if (Array.isArray(value)) {
        formData.append(key, JSON.stringify(value));
      } else if (value instanceof File) {
        formData.append(key, value as File);
      } else if (value !== null && value !== undefined) {
        formData.append(key, value.toString());
      }
    });

    return formData;
  }

  private handleError(error: any): Observable<never> {
    let errorMessage = 'An error occurred';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
