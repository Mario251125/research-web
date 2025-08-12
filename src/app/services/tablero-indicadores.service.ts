import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TableroIndicadoresService {
  private apiUrl = '/api/tablero-indicadores';

  constructor(private http: HttpClient) {}

  // Mock data for demonstration
  getDashboardData(): Observable<any> {
    return of({
      distinctions: this.getMockDistinctions(),
      seedbeds: this.getMockSeedbeds(),
      groups: this.getMockGroups(),
      projects: this.getMockProjects(),
      products: this.getMockProducts()
    }).pipe(delay(1000));
  }

  private getMockDistinctions() {
    return [
      {
        id: 1,
        title: "Premio Nacional de Investigación",
        recipientName: "Dr. María González",
        recipientType: "docente",
        facultyName: "Ciencias",
        campusName: "Bogotá",
        dateAwarded: "2024-03-15",
        level: "nacional"
      },
      {
        id: 2,
        title: "Reconocimiento Estudiantil",
        recipientName: "Juan Pérez",
        recipientType: "estudiante",
        facultyName: "Ingeniería",
        campusName: "Cali",
        dateAwarded: "2024-05-20",
        level: "institucional"
      }
    ];
  }

  private getMockSeedbeds() {
    return [
      {
        id: 1,
        name: "Semillero de Investigación en IA",
        facultyName: "Ingeniería",
        campusName: "Bogotá",
        participants: 25,
        projects: 8,
        products: 12,
        budget: 50000000
      },
      {
        id: 2,
        name: "Semillero de Investigación en Salud",
        facultyName: "Salud",
        campusName: "Cali",
        participants: 18,
        projects: 5,
        products: 9,
        budget: 35000000
      }
    ];
  }

  private getMockGroups() {
    return [
      {
        id: 1,
        name: "Grupo de Investigación en Tecnología",
        facultyName: "Ingeniería",
        campusName: "Bogotá",
        researchers: 15,
        classification: "A1",
        projects: 12,
        products: 25
      },
      {
        id: 2,
        name: "Grupo de Investigación en Medicina",
        facultyName: "Salud",
        campusName: "Cali",
        researchers: 12,
        classification: "B",
        projects: 8,
        products: 18
      }
    ];
  }

  private getMockProjects() {
    return [
      {
        id: 1,
        title: "Proyecto de Investigación en IA",
        facultyName: "Ingeniería",
        campusName: "Bogotá",
        status: "en-ejecución",
        budget: 100000000,
        progress: 75,
        startDate: "2024-01-15",
        endDate: "2024-12-15"
      },
      {
        id: 2,
        title: "Proyecto de Investigación en Salud",
        facultyName: "Salud",
        campusName: "Cali",
        status: "en-trámite",
        budget: 75000000,
        progress: 45,
        startDate: "2024-03-01",
        endDate: "2024-11-30"
      }
    ];
  }

  private getMockProducts() {
    return [
      {
        id: 1,
        title: "Artículo Científico en IA",
        type: "artículo",
        typology: "Artículo A1",
        authors: ["Dr. María González", "Ing. Juan Pérez"],
        facultyName: "Ingeniería",
        campusName: "Bogotá",
        publicationDate: "2024-06-15",
        journal: "Journal of AI Research",
        doi: "10.1234/jair.2024.001"
      },
      {
        id: 2,
        title: "Libro de Investigación en Salud",
        type: "libro",
        typology: "Libro A",
        authors: ["Dr. Ana Rodríguez", "Dr. Carlos López"],
        facultyName: "Salud",
        campusName: "Cali",
        publicationDate: "2024-08-20",
        publisher: "Editorial Médica",
        isbn: "978-1234567890"
      }
    ];
  }
}
