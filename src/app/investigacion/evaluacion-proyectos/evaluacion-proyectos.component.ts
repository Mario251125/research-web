import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, NgIf, NgForOf } from '@angular/common';
import { EvaluacionProyectosService } from '../../services/evaluacion-proyectos.service';
import { Evaluador } from '../../models/evaluador.model';
import { Evaluacion } from '../../models/evaluacion.model';
import { ConceptoConsolidado } from '../../models/concepto-consolidado.model';

import { DatePipe } from '@angular/common';
import { ModalEvaluacionComponent } from './modal-evaluacion.component';

@Component({
  selector: 'app-evaluacion-proyectos',
  standalone: true,
  imports: [FormsModule, DecimalPipe, NgIf, NgForOf, DatePipe, ModalEvaluacionComponent],
  templateUrl: './evaluacion-proyectos.component.html',
  styleUrls: ['./evaluacion-proyectos.component.css']
})
export class EvaluacionProyectosComponent {
  evaluadores: Evaluador[] = [];
  evaluaciones: Evaluacion[] = [];
  conceptoConsolidado: ConceptoConsolidado | null = null;

  propuestaId: number | null = 1; // Set a mock proposal ID for testing
  evaluadoresDisponibles: Evaluador[] = [];
  evaluadoresSeleccionados: Evaluador[] = [];
  minEvaluadores: number = 2;

  get totalPuntaje(): number {
    return this.evaluaciones.reduce((acc, e) => acc + (e.puntajeTotal || 0), 0);
  }

  criteriosEvaluacion = [
    { factor: 'Título', puntajeMaximo: 5 },
    { factor: 'Problema de investigación (precisión, justificación, pertinencia)', puntajeMaximo: 10 },
    { factor: 'El estado del arte está soportado por referencias bibliográficas relevantes y actualizadas', puntajeMaximo: 10 },
    { factor: 'Objetivos: El objetivo general es pertinente y coherente con el problema de investigación. Los objetivos específicos permiten el logro del objetivo general y dar respuesta al problema', puntajeMaximo: 25 },
    { factor: 'Materiales y métodos (coherencia y rigor)', puntajeMaximo: 20 },
    { factor: 'Interdisciplinariedad, participación y conformación del equipo de investigación', puntajeMaximo: 5 },
    { factor: 'Resultados esperados. Aporte al conocimiento, al desarrollo tecnológico o a la innovación y son coherentes con los objetivos específicos', puntajeMaximo: 6 },
    { factor: 'Se plantean resultados que aporten a más de una disciplina', puntajeMaximo: 2 },
    { factor: 'El proyecto incluye actividades para la formación investigativa de los estudiantes', puntajeMaximo: 2 },
    { factor: 'Concordancia del presupuesto con las actividades y resultados', puntajeMaximo: 5 },
    { factor: 'Los resultados esperados tienen posibles usos por parte del sector público, comunidades o el sector empresarial', puntajeMaximo: 5 },
    { factor: 'Cronograma de actividades (lógica secuencial, tiempos)', puntajeMaximo: 5 }
  ];

  puntajeGlobal: number = 0;
  conflictoInteres: boolean = false;
  razonesRechazo: string = '';

  evaluacionActual: Evaluacion = {
    id: 0,
    propuestaId: 0,
    evaluadorId: 0,
    criterios: [],
    estado: 'pendiente',
    fechaEvaluacion: undefined,
    veredicto: undefined,
    razonesVeredicto: undefined
  };

  proyectos = [
    { codigo: 'PROY-001', nombre: 'Proyecto de investigación 1', estadoProyecto: 'Activo', estadoAsignacion: 'Sin asignar' },
    { codigo: 'PROY-002', nombre: 'Proyecto de investigación 2', estadoProyecto: 'Inactivo', estadoAsignacion: 'Asignado' }
  ];

  activeTab: string = 'asignacion';

  nuevoEvaluadorId: string = '';
  nuevoEvaluadorNombre: string = '';

  // Properties for evaluation tab inputs
  puntajeTitulo: number = 0;
  obsTitulo: string = '';
  puntajePlanteamiento: number = 0;
  obsPlanteamiento: string = '';
  puntajeMarco: number = 0;
  obsMarco: string = '';
  puntajeObjetivos: number = 0;
  obsObjetivos: string = '';

  valorTotal: number = 0;

  constructor(private evaluacionService: EvaluacionProyectosService) {
    this.cargarEvaluadoresDisponibles();
    this.cargarEvaluaciones();
  }

  cargarEvaluaciones(): void {
    if (this.propuestaId !== null) {
      this.evaluaciones = this.evaluacionService.obtenerEvaluaciones(this.propuestaId);
    }
  }

  cargarEvaluadoresDisponibles(): void {
    this.evaluadoresDisponibles = [
      { id: 1, nombre: 'Juan Perez', profesion: 'Ingeniero', firma: '', areaConocimiento: 'Ciencias', conflictoInteres: false },
      { id: 2, nombre: 'Maria Gomez', profesion: 'Bióloga', firma: '', areaConocimiento: 'Biología', conflictoInteres: false },
      { id: 3, nombre: 'Carlos Ruiz', profesion: 'Químico', firma: '', areaConocimiento: 'Química', conflictoInteres: false }
    ];
  }

  getEvaluadorNombre(evaluadorId: number): string {
    const evaluador = this.evaluadoresDisponibles.find(e => e.id === evaluadorId);
    return evaluador ? evaluador.nombre : 'Desconocido';
  }

  verEvaluacion(evaluacion: Evaluacion): void {
    alert(`Ver evaluación de ${this.getEvaluadorNombre(evaluacion.evaluadorId)} con puntaje ${evaluacion.puntajeTotal || 0}`);
  }

  confirmarValorTotal(): void {
    alert(`Valor total confirmado: ${this.valorTotal}`);
  }

  showModal: boolean = false;
  selectedEvaluacion: Evaluacion | null = null;

  openModal(evaluacion: Evaluacion): void {
    this.selectedEvaluacion = { ...evaluacion };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedEvaluacion = null;
  }

  onToggleEvaluador(evaluador: Evaluador, event: any): void {
    if (event.target.checked) {
      this.evaluadoresSeleccionados.push(evaluador);
    } else {
      this.evaluadoresSeleccionados = this.evaluadoresSeleccionados.filter(e => e.id !== evaluador.id);
    }
  }

  tieneConflictoInteres(evaluador: Evaluador): boolean {
    return evaluador.nombre.includes('Juan');
  }

  asignarEvaluadores(propuestaId: number | null, evaluadores: Evaluador[]): void {
    if (propuestaId === null) {
      alert('Por favor ingrese el ID de la propuesta.');
      return;
    }
    if (evaluadores.length < this.minEvaluadores) {
      alert(`Se requieren al menos ${this.minEvaluadores} evaluadores.`);
      return;
    }
    this.evaluacionService.asignarEvaluadores(propuestaId, evaluadores);
    this.evaluadores = this.evaluacionService.obtenerEvaluadores(propuestaId);
    alert('Evaluadores asignados correctamente.');
  }

  guardarEvaluacion(evaluacion: Evaluacion): void {
    this.evaluacionService.guardarEvaluacion(evaluacion);
  }

  consolidarResultados(propuestaId: number): void {
    this.conceptoConsolidado = this.evaluacionService.consolidarResultados(propuestaId);
  }

  notificarEvaluacion(propuestaId: number): void {
    this.evaluacionService.notificarEvaluacion(propuestaId);
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  agregarEvaluador(): void {
    if (this.nuevoEvaluadorId && this.nuevoEvaluadorNombre) {
      const nuevoEvaluador: Evaluador = {
        id: parseInt(this.nuevoEvaluadorId),
        nombre: this.nuevoEvaluadorNombre,
        profesion: '',
        firma: '',
        areaConocimiento: '',
        conflictoInteres: false
      };
      this.evaluadoresDisponibles.push(nuevoEvaluador);
      this.nuevoEvaluadorId = '';
      this.nuevoEvaluadorNombre = '';
    }
  }

  cancelarAgregarEvaluador(): void {
    this.nuevoEvaluadorId = '';
    this.nuevoEvaluadorNombre = '';
  }

  guardarAsignacion(): void {
    this.asignarEvaluadores(this.propuestaId, this.evaluadoresSeleccionados);
  }

    removeEvaluador(evaluador: Evaluador): void {
      this.evaluadoresSeleccionados = this.evaluadoresSeleccionados.filter(e => e.id !== evaluador.id);
    }
  }