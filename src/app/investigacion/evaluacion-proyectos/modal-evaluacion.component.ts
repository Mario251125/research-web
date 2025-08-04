import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { Evaluacion } from '../../models/evaluacion.model';

@Component({
  selector: 'app-modal-evaluacion',
  standalone: true,
  imports: [FormsModule, NgIf, NgFor],
  templateUrl: './modal-evaluacion.component.html',
  styleUrls: ['./evaluacion-proyectos.component.css']
})
export class ModalEvaluacionComponent {
  @Input() evaluacion: Evaluacion | null = null;
  @Input() criteriosEvaluacion: { factor: string; puntajeMaximo: number }[] = [];
  @Output() closeModal = new EventEmitter<void>();

  close() {
    this.closeModal.emit();
  }

  // Helper to safely access criterio properties
  getCriterioPuntaje(i: number): number {
    return this.evaluacion?.criterios?.[i]?.puntaje ?? 0;
  }

  getCriterioObservacion(i: number): string {
    return this.evaluacion?.criterios?.[i]?.observacion ?? '';
  }
}
