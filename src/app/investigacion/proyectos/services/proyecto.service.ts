import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, map, tap, shareReplay } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { Proyecto, ProyectoResponse } from '../models/proyecto.model';

export interface Tarea {
  id?: number;
  nombre: string;
  fechaInicio: string;
  fechaFin: string;
  completada?: boolean;
  descripcion?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
  estado?: string;
  areaConocimiento?: string;
  fechaInicio?: string;
  fechaFin?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProyectoService {
  private apiUrl = `${environment.apiUrl}/proyectos`;
  
  // Cache for projects data
  private proyectosCache = new Map<string, BehaviorSubject<ProyectoResponse>>();
  private proyectoCache = new Map<string, BehaviorSubject<Proyecto>>();
  
  // Cache duration in milliseconds
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
  
  constructor(private http: HttpClient) {}

  // Get projects with server-side pagination and caching
  getProyectos(paginationParams?: PaginationParams): Observable<ProyectoResponse> {
    const cacheKey = this.generateCacheKey('proyectos', paginationParams);
    
    // Check if we have cached data that's still valid
    if (this.proyectosCache.has(cacheKey)) {
      const cachedData = this.proyectosCache.get(cacheKey)!;
      return cachedData.asObservable();
    }
    
    // Create new cache entry
    const cacheSubject = new BehaviorSubject<ProyectoResponse>({
      data: [],
      total: 0,
      page: 1,
      limit: 10,
      totalPages: 0
    });
    
    this.proyectosCache.set(cacheKey, cacheSubject);
    
    // Build query parameters
    let params = new HttpParams();
    
    if (paginationParams) {
      if (paginationParams.page) params = params.set('page', paginationParams.page.toString());
      if (paginationParams.limit) params = params.set('limit', paginationParams.limit.toString());
      if (paginationParams.sortBy) params = params.set('sortBy', paginationParams.sortBy);
      if (paginationParams.sortOrder) params = params.set('sortOrder', paginationParams.sortOrder);
      if (paginationParams.search) params = params.set('search', paginationParams.search);
      if (paginationParams.estado) params = params.set('estado', paginationParams.estado);
      if (paginationParams.areaConocimiento) params = params.set('areaConocimiento', paginationParams.areaConocimiento);
      if (paginationParams.fechaInicio) params = params.set('fechaInicio', paginationParams.fechaInicio);
      if (paginationParams.fechaFin) params = params.set('fechaFin', paginationParams.fechaFin);
    }
    
    this.http.get<ProyectoResponse>(this.apiUrl, { params })
      .pipe(
        tap(response => {
          cacheSubject.next(response);
        }),
        catchError((error) => {
          // Propagate error to subscribers so components can fallback to mock data
          cacheSubject.error(error);
          return this.handleError(error);
        }),
        shareReplay(1)
      )
      .subscribe();
    
    return cacheSubject.asObservable();
  }

  // Get single project by ID with caching
  getProyectoById(id: number): Observable<Proyecto> {
    const cacheKey = `proyecto-${id}`;
    
    if (this.proyectoCache.has(cacheKey)) {
      return this.proyectoCache.get(cacheKey)!.asObservable();
    }
    
    const cacheSubject = new BehaviorSubject<Proyecto>({} as Proyecto);
    this.proyectoCache.set(cacheKey, cacheSubject);
    
    this.http.get<Proyecto>(`${this.apiUrl}/${id}`)
      .pipe(
        tap(proyecto => {
          cacheSubject.next(proyecto);
        }),
        catchError(this.handleError),
        shareReplay(1)
      )
      .subscribe();
    
    return cacheSubject.asObservable();
  }

  // Create new project and clear cache
  createProyecto(proyecto: Proyecto): Observable<Proyecto> {
    return this.http.post<Proyecto>(this.apiUrl, proyecto)
      .pipe(
        tap(() => this.clearCache()),
        catchError(this.handleError)
      );
  }

  // Update existing project and clear cache
  updateProyecto(id: number, proyecto: Proyecto): Observable<Proyecto> {
    return this.http.put<Proyecto>(`${this.apiUrl}/${id}`, proyecto)
      .pipe(
        tap(() => this.clearCache()),
        catchError(this.handleError)
      );
  }

  // Delete project and clear cache
  deleteProyecto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(
        tap(() => this.clearCache()),
        catchError(this.handleError)
      );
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

  // Clear cache for specific key or all
  clearCache(key?: string): void {
    if (key) {
      this.proyectosCache.delete(key);
      this.proyectoCache.delete(key);
    } else {
      this.proyectosCache.clear();
      this.proyectoCache.clear();
    }
  }

  private generateCacheKey(prefix: string, params?: any): string {
    if (!params) return prefix;
    return `${prefix}-${JSON.stringify(params)}`;
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Error desconocido';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = `Error ${error.status}: ${error.error?.message || error.statusText}`;
    }
    
    console.error('ProyectoService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
