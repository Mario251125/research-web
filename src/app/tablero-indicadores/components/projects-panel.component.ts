import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PieChartComponent } from './chart.component';
import { ResearchIndicatorsService } from '../services/research-indicators.service';

@Component({
  selector: 'app-projects-panel',
  standalone: true,
  imports: [CommonModule, FormsModule, PieChartComponent],
  templateUrl: './projects-panel.component.html',
  styleUrls: ['./projects-panel.component.css']
})
export class ProjectsPanelComponent implements OnInit {
  projectStats = {
    totalProjects: 156,
    tramite: 45,
    ejecucion: 78,
    cerrados: 33,
    activos: 123,
    presupuestoTotal: 2850000000,
    avancePromedio: 67.5
  };

  projectsByFaculty = [
    { facultad: 'Ingeniería', total: 45, tramite: 12, ejecucion: 25, cerrados: 8, activos: 37, presupuesto: 850000000, avancePromedio: 72.3 },
    { facultad: 'Ciencias Administrativas', total: 38, tramite: 10, ejecucion: 20, cerrados: 8, activos: 30, presupuesto: 620000000, avancePromedio: 68.9 },
    { facultad: 'Ciencias Sociales', total: 32, tramite: 8, ejecucion: 18, cerrados: 6, activos: 26, presupuesto: 480000000, avancePromedio: 65.4 },
    { facultad: 'Ciencias de la Salud', total: 28, tramite: 9, ejecucion: 15, cerrados: 4, activos: 24, presupuesto: 520000000, avancePromedio: 71.2 },
    { facultad: 'Educación', total: 13, tramite: 6, ejecucion: 5, cerrados: 2, activos: 11, presupuesto: 380000000, avancePromedio: 63.8 }
  ];

  faculties = ['Ingeniería', 'Ciencias Administrativas', 'Ciencias Sociales', 'Ciencias de la Salud', 'Educación'];
  campuses = ['Bogotá', 'Medellín', 'Cali'];
  programs = ['Programa 1', 'Programa 2', 'Programa 3'];

  selectedFaculty = '';
  selectedCampus = '';
  selectedProgram = '';

  filteredProjectsByFaculty = this.projectsByFaculty;

  chartLabels: string[] = ['En Trámite', 'En Ejecución', 'Cerrados'];
  chartData: number[] = [0, 0, 0];
  chartTitle: string = 'Distribución de Estados de Proyectos';

  loading = false;

  constructor(private researchService: ResearchIndicatorsService) {}

  ngOnInit(): void {
    this.loadProjectData();
    this.updateChartData();
  }

  loadProjectData(): void {
    // For now, using mock data
    this.filteredProjectsByFaculty = this.projectsByFaculty;
    this.loading = false;
  }

  applyFilters(): void {
    this.filteredProjectsByFaculty = this.projectsByFaculty.filter(p => {
      return (this.selectedFaculty === '' || p.facultad === this.selectedFaculty) &&
             (this.selectedCampus === '' || this.campuses.includes(this.selectedCampus)) &&
             (this.selectedProgram === '' || this.programs.includes(this.selectedProgram));
    });
    this.updateChartData();
  }

  updateChartData(): void {
    const totalTramite = this.filteredProjectsByFaculty.reduce((sum, p) => sum + p.tramite, 0);
    const totalEjecucion = this.filteredProjectsByFaculty.reduce((sum, p) => sum + p.ejecucion, 0);
    const totalCerrados = this.filteredProjectsByFaculty.reduce((sum, p) => sum + p.cerrados, 0);
    this.chartData = [totalTramite, totalEjecucion, totalCerrados];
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
