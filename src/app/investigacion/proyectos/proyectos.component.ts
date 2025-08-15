import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ProyectoService } from './services/proyecto.service';
import { Proyecto, ProyectoResponse } from './models/proyecto.model';
import { GanttChartComponent } from './components/gantt-chart/gantt-chart.component';

@Component({
  selector: 'app-proyectos',
  templateUrl: './proyectos.component.html',
  styleUrls: ['./proyectos.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, GanttChartComponent]
})
export class ProyectosComponent implements OnInit {
  proyectos: Proyecto[] = [];
  filteredProyectos: Proyecto[] = [];
  selectedProyecto: Proyecto | null = null;
  
  // Filter properties
  filterSede: string = '';
  filterFacultad: string = '';
  filterPrograma: string = '';
  filterGrupoInvestigacion: string = '';
  filterTipoInvestigacion: string = '';
  filterLineaInvestigacion: string = '';
  filterAlcance: string = '';
  filterPresupuestoMin: number = 0;
  filterCodigo: string = '';
  filterNombre: string = '';
  filterTipoInvestigacionTable: string = '';
  filterLineaInvestigacionTable: string = '';
  filterEstado: string = '';
  filterPresupuesto: number = 0;
  filterFechaInicio: string = '';
  filterFechaFin: string = '';
  
  // Dropdown options
  sedes: string[] = ['Sede Principal', 'Sede Norte', 'Sede Sur', 'Sede Occidente'];
  facultades: string[] = ['Ingeniería', 'Ciencias', 'Humanidades', 'Medicina', 'Derecho', 'Economía'];
  programas: string[] = ['Ingeniería de Sistemas', 'Medicina', 'Psicología', 'Derecho', 'Administración', 'Contaduría'];
  grupoInvestigacionOptions: string[] = ['GIRI', 'GIC', 'GIBIO', 'GIECO', 'GITE'];
  tiposInvestigacion: string[] = ['Básica', 'Aplicada', 'Desarrollo Tecnológico', 'Innovación'];
  lineasInvestigacion: string[] = ['Inteligencia Artificial', 'Biotecnología', 'Energías Renovables', 'Educación', 'Salud Pública'];
  alcancesGeograficos: string[] = ['Local', 'Regional', 'Nacional', 'Internacional'];
  estadosProyecto: string[] = ['En formulación', 'En ejecución', 'Finalizado', 'Cancelado'];
  
  // Modal properties
  selectedTab: string = 'identificacion';
  showGanttModal: boolean = false;
  
  // Gantt chart properties
  meses: string[] = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  tareas: any[] = [];
  
  constructor(private proyectoService: ProyectoService) { }

  ngOnInit(): void {
    this.loadProyectos();
  }

  loadProyectos(): void {
    this.proyectoService.getProyectos().subscribe(
      (response: ProyectoResponse) => {
        this.proyectos = response.data || [];
        this.filteredProyectos = [...this.proyectos];
        this.initializeTareas();
        // If API returns empty data, fallback to mock to showcase the table and tabs
        if (!this.proyectos.length) {
          this.loadMockData();
        }
      },
      (error) => {
        console.error('Error loading proyectos:', error);
        // Load mock data if service fails
        this.loadMockData();
      }
    );
  }

  loadMockData(): void {
    this.proyectos = [
      {
        id: 1,
        codigo: 'PRJ-2024-001',
        titulo: 'Desarrollo de Sistema de Gestión Académica',
        tipoInvestigacion: 'Aplicada',
        lineaInvestigacion: 'Inteligencia Artificial',
        estado: 'En ejecución',
        presupuesto: 150000000,
        fechaInicio: '2024-01-15',
        fechaFin: '2024-12-15',
        sede: 'Sede Principal',
        facultad: 'Ingeniería',
        programa: 'Ingeniería de Sistemas',
        grupoInvestigacion: 'GIRI',
        alcanceGeografico: 'Nacional',
        areaConocimiento: 'Ingeniería de Software',
        caracteristicas: 'Proyecto de desarrollo tecnológico',
        resumen: 'Desarrollo de un sistema integral para la gestión académica de la universidad',
        objetivoGeneral: 'Implementar un sistema de gestión académica eficiente',
        objetivosEspecificos: ['Análisis de requisitos', 'Diseño del sistema', 'Implementación', 'Pruebas'],
        metodologia: 'Metodología ágil Scrum',
        poblacionObjetivo: 'Estudiantes y docentes de la universidad',
        palabrasClave: ['gestión académica', 'software', 'educación'],
        impactoEsperado: 'Mejora en la eficiencia de procesos académicos',
        investigadorPrincipal: {
          nombresApellidos: 'Dr. Juan Pérez García',
          nroIdentificacion: '123456789',
          correoElectronico: 'jperez@university.edu.co'
        },
        equipoInvestigacion: [
          { nombre: 'Dra. María González', rol: 'Coordinadora', institucion: 'Universidad' },
          { nombre: 'Ing. Carlos López', rol: 'Desarrollador', institucion: 'Universidad' }
        ],
        fuentesFinanciacion: ['Recursos propios', 'MinCiencias'],
        avance: 45,
        productos: [
          { tipo: 'Artículo', titulo: 'Sistema de Gestión Académica', estado: 'En proceso', fecha: '2024-08-01' }
        ]
      },
      {
        id: 2,
        codigo: 'PRJ-2024-002',
        titulo: 'Investigación en Biotecnología Agrícola',
        tipoInvestigacion: 'Básica',
        lineaInvestigacion: 'Biotecnología',
        estado: 'En formulación',
        presupuesto: 250000000,
        fechaInicio: '2024-03-01',
        fechaFin: '2025-03-01',
        sede: 'Sede Norte',
        facultad: 'Ciencias',
        programa: 'Biología',
        grupoInvestigacion: 'GIBIO',
        alcanceGeografico: 'Regional',
        areaConocimiento: 'Biotecnología',
        caracteristicas: 'Investigación aplicada en agricultura',
        resumen: 'Desarrollo de nuevas técnicas biotecnológicas para mejorar cultivos',
        objetivoGeneral: 'Mejorar la productividad agrícola mediante biotecnología',
        objetivosEspecificos: ['Estudio de genomas', 'Desarrollo de variedades', 'Pruebas de campo'],
        metodologia: 'Investigación experimental',
        poblacionObjetivo: 'Agricultores de la región',
        palabrasClave: ['biotecnología', 'agricultura', 'cultivos'],
        impactoEsperado: 'Incremento en la productividad agrícola regional',
        investigadorPrincipal: {
          nombresApellidos: 'Dra. Ana Rodríguez',
          nroIdentificacion: '987654321',
          correoElectronico: 'arodriguez@university.edu.co'
        },
        equipoInvestigacion: [
          { nombre: 'Dr. Luis Martínez', rol: 'Investigador', institucion: 'Universidad' }
        ],
        fuentesFinanciacion: ['Ministerio de Agricultura', 'Recursos propios'],
        avance: 15,
        productos: []
      }
    ];
    this.filteredProyectos = [...this.proyectos];
    this.initializeTareas();
  }

  initializeTareas(): void {
    this.tareas = [
      {
        nombre: 'Fase 1: Investigación',
        inicio: 0,
        duracion: 3,
        color: '#3498db'
      },
      {
        nombre: 'Fase 2: Desarrollo',
        inicio: 3,
        duracion: 4,
        color: '#2ecc71'
      },
      {
        nombre: 'Fase 3: Implementación',
        inicio: 7,
        duracion: 3,
        color: '#f39c12'
      },
      {
        nombre: 'Fase 4: Evaluación',
        inicio: 10,
        duracion: 2,
        color: '#e74c3c'
      }
    ];
  }

  applyFilters(): void {
    this.filteredProyectos = this.proyectos.filter(proyecto => {
      const matchesSede = !this.filterSede || proyecto.sede === this.filterSede;
      const matchesFacultad = !this.filterFacultad || proyecto.facultad === this.filterFacultad;
      const matchesPrograma = !this.filterPrograma || proyecto.programa === this.filterPrograma;
      const matchesGrupo = !this.filterGrupoInvestigacion || proyecto.grupoInvestigacion === this.filterGrupoInvestigacion;
      const matchesTipo = !this.filterTipoInvestigacion || proyecto.tipoInvestigacion === this.filterTipoInvestigacion;
      const matchesLinea = !this.filterLineaInvestigacion || proyecto.lineaInvestigacion === this.filterLineaInvestigacion;
      const matchesAlcance = !this.filterAlcance || proyecto.alcanceGeografico === this.filterAlcance;
      const matchesPresupuestoMin = !this.filterPresupuestoMin || proyecto.presupuesto >= this.filterPresupuestoMin;
      const matchesCodigo = !this.filterCodigo || proyecto.codigo.toLowerCase().includes(this.filterCodigo.toLowerCase());
      const matchesNombre = !this.filterNombre || proyecto.titulo.toLowerCase().includes(this.filterNombre.toLowerCase());
      const matchesTipoTable = !this.filterTipoInvestigacionTable || proyecto.tipoInvestigacion === this.filterTipoInvestigacionTable;
      const matchesLineaTable = !this.filterLineaInvestigacionTable || proyecto.lineaInvestigacion.toLowerCase().includes(this.filterLineaInvestigacionTable.toLowerCase());
      const matchesEstado = !this.filterEstado || proyecto.estado === this.filterEstado;
      const matchesPresupuesto = !this.filterPresupuesto || proyecto.presupuesto === this.filterPresupuesto;
      
      let matchesFechaInicio = true;
      let matchesFechaFin = true;
      
      if (this.filterFechaInicio && proyecto.fechaInicio) {
        matchesFechaInicio = new Date(proyecto.fechaInicio) >= new Date(this.filterFechaInicio);
      }
      
      if (this.filterFechaFin && proyecto.fechaFin) {
        matchesFechaFin = new Date(proyecto.fechaFin) <= new Date(this.filterFechaFin);
      }
      
      return matchesSede && matchesFacultad && matchesPrograma && matchesGrupo && 
             matchesTipo && matchesLinea && matchesAlcance && matchesPresupuestoMin &&
             matchesCodigo && matchesNombre && matchesTipoTable && matchesLineaTable &&
             matchesEstado && matchesPresupuesto && matchesFechaInicio && matchesFechaFin;
    });
  }

  clearFilters(): void {
    this.filterSede = '';
    this.filterFacultad = '';
    this.filterPrograma = '';
    this.filterGrupoInvestigacion = '';
    this.filterTipoInvestigacion = '';
    this.filterLineaInvestigacion = '';
    this.filterAlcance = '';
    this.filterPresupuestoMin = 0;
    this.filterCodigo = '';
    this.filterNombre = '';
    this.filterTipoInvestigacionTable = '';
    this.filterLineaInvestigacionTable = '';
    this.filterEstado = '';
    this.filterPresupuesto = 0;
    this.filterFechaInicio = '';
    this.filterFechaFin = '';
    this.filteredProyectos = [...this.proyectos];
  }

  openModal(proyecto: Proyecto): void {
    this.selectedProyecto = proyecto;
    this.selectedTab = 'identificacion';
  }

  closeModal(): void {
    this.selectedProyecto = null;
  }

  openGanttModal(): void {
    this.showGanttModal = true;
  }

  closeGanttModal(): void {
    this.showGanttModal = false;
  }

  // Guarda el informe de avance (observaciones y fecha) usando el servicio
  saveInformeAvance(observaciones: string, fecha: string): void {
    if (!this.selectedProyecto || !this.selectedProyecto.id) {
      console.warn('No hay proyecto seleccionado o el ID no es válido');
      return;
    }

    const payload: any = {
      informeAvance: {
        observaciones: observaciones?.trim() || '',
        fecha: fecha || ''
      }
    };

    this.proyectoService.updateProyecto(this.selectedProyecto.id, payload).subscribe({
      next: (updated: any) => {
        // Actualiza el estado local para reflejar los cambios en la UI
        (this.selectedProyecto as any).informeAvance = payload.informeAvance;
        console.log('Informe de avance actualizado', updated);
        alert('Informe de avance guardado correctamente');
      },
      error: (error) => {
        console.error('Error al guardar el informe de avance:', error);
        alert('No fue posible guardar el informe de avance.');
      }
    });
  }

  getEstadoClass(estado: string): string {
    switch (estado) {
      case 'En formulación':
        return 'bg-warning text-dark';
      case 'En ejecución':
        return 'bg-primary text-white';
      case 'Finalizado':
        return 'bg-success text-white';
      case 'Cancelado':
        return 'bg-danger text-white';
      default:
        return 'bg-secondary text-white';
    }
  }

  calculateDuration(fechaInicio: string, fechaFin: string): string {
    if (!fechaInicio || !fechaFin) return '0 días';
    
    const inicio = new Date(fechaInicio);
    const fin = new Date(fechaFin);
    const diffTime = Math.abs(fin.getTime() - inicio.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const diffMonths = Math.ceil(diffDays / 30);
    
    if (diffMonths < 1) {
      return `${diffDays} días`;
    } else if (diffMonths === 1) {
      return '1 mes';
    } else {
      return `${diffMonths} meses`;
    }
  }

  formatDate(date: string): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  }

  getProgress(proyecto: Proyecto): number {
    if (!proyecto.fechaInicio || !proyecto.fechaFin) return 0;
    
    const inicio = new Date(proyecto.fechaInicio);
    const fin = new Date(proyecto.fechaFin);
    const hoy = new Date();
    
    if (hoy < inicio) return 0;
    if (hoy > fin) return 100;
    
    const total = fin.getTime() - inicio.getTime();
    const actual = hoy.getTime() - inicio.getTime();
    
    return Math.round((actual / total) * 100);
  }

  getGanttBarStyle(tarea: any): any {
    const left = (tarea.inicio / 12) * 100;
    const width = (tarea.duracion / 12) * 100;
    
    return {
      left: `${left}%`,
      width: `${width}%`,
      backgroundColor: tarea.color
    };
  }
}
