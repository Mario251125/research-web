import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-actas-inicio',
  templateUrl: './actas-inicio.component.html',
  styleUrls: ['./actas-inicio.component.css'],
  providers: [DatePipe],
  standalone: true,
  imports: [FormsModule]
})
export class ActasInicioComponent {
  acta = {
    convocatoria: 'Convocatoria 2023-01',
    titulo: 'Desarrollo de un sistema de información para la gestión de proyectos de investigación',
    codigo: 'PROY-2023-001',
    estado: 'pendiente',
    duracion: 12,
    areaConocimiento: 'Ingeniería de Software',
    caracteristicas: 'Sistema web con base de datos',
    palabrasClave: 'sistema, información, investigación',
    objetivoGeneral: 'Desarrollar un sistema de información para la gestión de proyectos de investigación',
    objetivosEspecificos: '1. Analizar requerimientos\n2. Diseñar la arquitectura\n3. Implementar el sistema',
    resumen: 'Este proyecto tiene como objetivo desarrollar un sistema de información para la gestión de proyectos de investigación.',
    unidadesAcademicas: 'Ingeniería',
    entidadesExternas: 'Universidad Nacional',
    compromisos: 'Entregar el sistema funcional',
    interdisciplinarios: 'si',
    intergrupos: 'si',
    areaEstrategica: 'Tecnología',
    observaciones: '',
    conceptoDireccion: '',

    facultad: 'Ingeniería',
    programa: 'Ingeniería de Sistemas',
    sede: 'Bogotá',
    grupoInvestigacion: 'GISS',
    lineaInvestigacionGrupo: 'Desarrollo de Software',
    lineaInvestigacionInstitucional: 'Tecnología',
    fechaInicio: '2023-06-01',
    fechaTerminacion: '2024-06-01',
    lugarEjecucion: 'Bogotá',
    investigadorPrincipalNombre: 'Juan Pérez',
    investigadorPrincipalInstitucion: 'Universidad Nacional',
    coinvestigadoresNombres: 'María Gómez, Carlos López',
    coinvestigadoresInstituciones: 'Universidad Nacional, Universidad Javeriana',
    aporteFacultad: 10000000,
    aporteInstitucion: 5000000,
    financiacionExterna: 2000000,
    contrapartida: 3000000,
    valorTotalProyecto: 20000000,
    presupuestoAprobado: 15000000,
    productosGeneradosCantidad: 3,
    productosGeneradosFechaEntrega: '2024-05-01'
  };

  fechaAprobacion: Date | null = null;

  constructor(private datePipe: DatePipe) {}

  cambiarEstado(nuevoEstado: string) {
    this.acta.estado = nuevoEstado;
    if (nuevoEstado === 'aprobado') {
      this.fechaAprobacion = new Date();
    }
  }

  get formattedFechaAprobacion(): string {
    return this.fechaAprobacion ? this.datePipe.transform(this.fechaAprobacion, 'dd/MM/yyyy') ?? '' : '';
  }

  onSubmit() {
    // Save the state and observation logic here
    console.log('Estado guardado:', this.acta.estado);
    console.log('Observaciones:', this.acta.observaciones);
    console.log('Concepto Dirección:', this.acta.conceptoDireccion);
    
    // If the acta is approved, set the approval date
    if (this.acta.estado === 'aprobado' && !this.fechaAprobacion) {
      this.fechaAprobacion = new Date();
    }
    
    alert('Estado y observaciones guardados correctamente.');
  }
}
