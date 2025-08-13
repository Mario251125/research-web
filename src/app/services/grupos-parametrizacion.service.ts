import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GruposParametrizacionService {
  private apiUrl = 'api/grupos-parametrizacion';

  constructor(private http: HttpClient) {}

  // Estados de Grupos
  getEstadosGrupos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/estados-grupos`);
  }

  addEstadoGrupo(estado: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/estados-grupos`, estado);
  }

  updateEstadoGrupo(id: number, estado: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/estados-grupos/${id}`, estado);
  }

  deleteEstadoGrupo(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/estados-grupos/${id}`);
  }

  // Clasificaciones
  getClasificaciones(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/clasificaciones`);
  }

  addClasificacion(clasificacion: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/clasificaciones`, clasificacion);
  }

  updateClasificacion(id: number, clasificacion: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/clasificaciones/${id}`, clasificacion);
  }

  deleteClasificacion(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/clasificaciones/${id}`);
  }

  // Líneas de Investigación
  getLineasInvestigacion(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/lineas-investigacion`);
  }

  addLineaInvestigacion(linea: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/lineas-investigacion`, linea);
  }

  updateLineaInvestigacion(id: number, linea: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/lineas-investigacion/${id}`, linea);
  }

  deleteLineaInvestigacion(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/lineas-investigacion/${id}`);
  }

  // Áreas Estratégicas
  getAreasEstrategicas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/areas-estrategicas`);
  }

  addAreaEstrategica(area: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/areas-estrategicas`, area);
  }

  updateAreaEstrategica(id: number, area: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/areas-estrategicas/${id}`, area);
  }

  deleteAreaEstrategica(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/areas-estrategicas/${id}`);
  }

  // Tipos de Productos
  getTiposProductos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/tipos-productos`);
  }

  addTipoProducto(tipo: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/tipos-productos`, tipo);
  }

  updateTipoProducto(id: number, tipo: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/tipos-productos/${id}`, tipo);
  }

  deleteTipoProducto(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/tipos-productos/${id}`);
  }

  // Tipos de Entidades Externas
  getTiposEntidadesExternas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/tipos-entidades-externas`);
  }

  addTipoEntidadExterna(tipo: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/tipos-entidades-externas`, tipo);
  }

  updateTipoEntidadExterna(id: number, tipo: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/tipos-entidades-externas/${id}`, tipo);
  }

  deleteTipoEntidadExterna(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/tipos-entidades-externas/${id}`);
  }
}
