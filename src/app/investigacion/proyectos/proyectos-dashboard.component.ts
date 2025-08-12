import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { TableroIndicadoresService } from '../../services/tablero-indicadores.service';

interface ProjectStats {
  totalProjects: number;
  tramite: number;
  ejecucion: number;
  cerrados: number;
  activos: number;
  presupuestoTotal: number;
  avancePromedio: number;
}

interface ProjectByFaculty {
  facultad: string;
  total: number;
  tramite: number;
  ejecucion: number;
  cerrados: number;
  activos: number;
  presupuesto: number;
  avancePromedio: number;
}

interface ProjectBySede {
  sede: string;
  total: number;
  tramite: number;
  ejecucion: number;
  cerrados: number;
  activos: number;
  presupuesto: number;
  avancePromedio: number;
}

interface ProjectByProgram {
  programa: string;
  total: number;
  tramite: number;
  ejecucion: number;
  cerrados: number;
  activos: number;
  presupuesto: number;
  avancePromedio: number;
}

@Component({
  selector: 'app-proyectos-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proyectos-dashboard.component.html',
  styleUrls: ['./proyectos-dashboard.component.css']
})
export class ProyectosDashboardComponent implements OnInit {
  projectStats: ProjectStats = {
    totalProjects: 0,
    tramite: 0,
    ejecucion: 0,
    cerrados: 0,
    activos: 0,
    presupuestoTotal: 0,
    avancePromedio: 0
  };

  projectsByFaculty: ProjectByFaculty[] = [];
  projectsBySede: ProjectBySede[] = [];
  projectsByProgram: ProjectByProgram[] = [];
  
  selectedView: 'institucional' | 'facultad' | 'sede' | 'programa' = 'institucional';
  loading = true;

  constructor(private tableroService: TableroIndicadoresService) {}

  ngOnInit(): void {
    this.loadProjectData();
  }

  loadProjectData(): void {
    // Simulated data - replace with actual service calls
    setTimeout(() => {
      this.projectStats = {
        totalProjects: 156,
        tramite: 45,
        ejecucion: 78,
        cerrados: 33,
        activos: 123,
        presupuestoTotal: 2850000000,
        avancePromedio: 67.5
      };

      this.projectsByFaculty = [
        { facultad: 'Ingeniería', total: 45, tramite: 12, ejecucion: 25, cerrados: 8, activos: 37, presupuesto: 850000000, avancePromedio: 72.3 },
        { facultad: 'Ciencias Administrativas', total: 38, tramite: 10, ejecucion: 20, cerrados: 8, activos: 30, presupuesto: 620000000, avancePromedio: 68.9 },
        { facultad: 'Ciencias Sociales', total: 32, tramite: 8, ejecucion: 18, cerrados: 6, activos: 26, presupuesto: 480000000, avancePromedio: 65.4 },
        { facultad: 'Ciencias de la Salud', total: 28, tramite: 9, ejecucion: 15, cerrados: 4, activos: 24, presupuesto: 520000000, avancePromedio: 71.2 },
        { facultad: 'Educación', total: 13, tramite: 6, ejecucion: 5, cerrados: 2, activos: 11, presupuesto: 380000000, avancePromedio: 63.8 }
      ];

      this.projectsBySede = [
        { sede: 'Bogotá', total: 89, tramite: 25, ejecucion: 45, cerrados: 19, activos: 70, presupuesto: 1650000000, avancePromedio: 69.1 },
        { sede: 'Medellín', total: 42, tramite: 12, ejecucion: 22, cerrados: 8, activos: 34, presupuesto: 780000000, avancePromedio: 66.8 },
        { sede: 'Cali', total: 25, tramite: 8, ejecucion: 11, cerrados: 6, activos: 19, presupuesto: 420000000, avancePromedio: 65.2 }
      ];

      this.projectsByProgram = [
        { programa: 'Ingeniería Industrial', total: 15, tramite: 4, ejecucion: 8, cerrados: 3, activos: 12, presupuesto: 320000000, avancePromedio: 71.5 },
        { programa: 'Administración de Empresas', total: 12, tramite: 3, ejecucion: 7, cerrados: 2, activos: 10, presupuesto: 280000000, avancePromedio: 69.2 },
        { programa: 'Ingeniería de Sistemas', total: 18, tramite: 5, ejecucion: 10, cerrados: 3, activos: 15, presupuesto: 380000000, avancePromedio: 73.8 },
        { programa: 'Psicología', total: 10, tramite: 3, ejecucion: 5, cerrados: 2, activos: 8, presupuesto: 220000000, avancePromedio: 67.4 },
        { programa: 'Contaduría', total: 8, tramite: 2, ejecucion: 4, cerrados: 2, activos: 6, presupuesto: 180000000, avancePromedio: 65.9 }
      ];

      this.loading = false;
    }, 1000);
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  }

  formatPercentage(value: number): string {
    return `${value.toFixed(1)}%`;
  }
}
