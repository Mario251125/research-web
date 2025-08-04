import { Injectable } from '@angular/core';
import { Evaluador } from '../models/evaluador.model';
import { Evaluacion } from '../models/evaluacion.model';
import { ConceptoConsolidado } from '../models/concepto-consolidado.model';

@Injectable({
  providedIn: 'root'
})
export class EvaluacionProyectosService {
  private evaluadores: Evaluador[] = [];
  private evaluaciones: Evaluacion[] = [
    {
      id: 1,
      propuestaId: 1,
      evaluadorId: 1,
      criterios: [
        { criterio: 'Título', puntaje: 4, observacion: 'Buen título' },
        { criterio: 'Problema de investigación', puntaje: 8, observacion: 'Bien definido' },
        { criterio: 'Estado del arte', puntaje: 7, observacion: 'Actualizado' },
        { criterio: 'Objetivos', puntaje: 20, observacion: 'Claramente definidos' },
        { criterio: 'Materiales y métodos', puntaje: 18, observacion: 'Adecuados' },
        { criterio: 'Interdisciplinariedad', puntaje: 4, observacion: 'Participación adecuada' },
        { criterio: 'Resultados esperados', puntaje: 5, observacion: 'Relevantes' },
        { criterio: 'Resultados multidisciplinares', puntaje: 2, observacion: 'Presentes' },
        { criterio: 'Formación investigativa', puntaje: 2, observacion: 'Incluida' },
        { criterio: 'Concordancia presupuesto', puntaje: 4, observacion: 'Coherente' },
        { criterio: 'Usos resultados', puntaje: 3, observacion: 'Aplicables' },
        { criterio: 'Cronograma', puntaje: 3, observacion: 'Realista' }
      ],
      estado: 'evaluada',
      fechaEvaluacion: new Date('2025-07-25'),
      veredicto: 'aceptar_sin_modificaciones',
      razonesVeredicto: '',
      puntajeTotal: 70,
      seleccionado: true
    },
    {
      id: 2,
      propuestaId: 1,
      evaluadorId: 2,
      criterios: [
        { criterio: 'Título', puntaje: 2, observacion: 'Título débil' },
        { criterio: 'Problema de investigación', puntaje: 5, observacion: 'Poco claro' },
        { criterio: 'Estado del arte', puntaje: 4, observacion: 'Desactualizado' },
        { criterio: 'Objetivos', puntaje: 10, observacion: 'Poco definidos' },
        { criterio: 'Materiales y métodos', puntaje: 8, observacion: 'Insuficientes' },
        { criterio: 'Interdisciplinariedad', puntaje: 2, observacion: 'Limitada' },
        { criterio: 'Resultados esperados', puntaje: 3, observacion: 'Poco claros' },
        { criterio: 'Resultados multidisciplinares', puntaje: 1, observacion: 'Ausentes' },
        { criterio: 'Formación investigativa', puntaje: 1, observacion: 'No incluida' },
        { criterio: 'Concordancia presupuesto', puntaje: 2, observacion: 'Incoherente' },
        { criterio: 'Usos resultados', puntaje: 1, observacion: 'Limitados' },
        { criterio: 'Cronograma', puntaje: 1, observacion: 'Irrealista' }
      ],
      estado: 'evaluada',
      fechaEvaluacion: new Date('2025-07-25'),
      veredicto: 'rechazar',
      razonesVeredicto: '',
      puntajeTotal: 0,
      seleccionado: false
    }
  ];
  private conceptosConsolidados: ConceptoConsolidado[] = [];

  constructor() { }

  // Asignación de evaluadores
  asignarEvaluadores(propuestaId: number, evaluadores: Evaluador[]): void {
    // Implementar lógica para asignar evaluadores a una propuesta
    evaluadores.forEach(e => {
      if (!this.evaluadores.find(ev => ev.id === e.id)) {
        this.evaluadores.push(e);
      }
    });
  }

  obtenerEvaluadores(propuestaId: number): Evaluador[] {
    // Retornar evaluadores asignados a la propuesta
    return this.evaluadores;
  }

  // Gestión de evaluaciones
  guardarEvaluacion(evaluacion: Evaluacion): void {
    const index = this.evaluaciones.findIndex(e => e.id === evaluacion.id);
    if (index !== -1) {
      this.evaluaciones[index] = evaluacion;
    } else {
      this.evaluaciones.push(evaluacion);
    }
  }

  obtenerEvaluaciones(propuestaId: number): Evaluacion[] {
    return this.evaluaciones.filter(e => e.propuestaId === propuestaId);
  }

  // Consolidación de resultados
  consolidarResultados(propuestaId: number): ConceptoConsolidado | null {
    const evaluaciones = this.obtenerEvaluaciones(propuestaId);
    if (evaluaciones.length === 0) {
      return null;
    }

    let puntajeTotal = 0;
    evaluaciones.forEach(e => {
      e.criterios.forEach(c => {
        puntajeTotal += c.puntaje;
      });
    });

    const clasificacionFinal = puntajeTotal >= 80 ? 'aprobado' : 'no_aprobado';

    const concepto: ConceptoConsolidado = {
      propuestaId,
      puntajeTotal,
      clasificacionFinal,
      sugerenciaFinal: 'aceptar_sin_modificaciones',
      fechaConsolidacion: new Date()
    };

    this.conceptosConsolidados.push(concepto);
    return concepto;
  }

  obtenerConceptoConsolidado(propuestaId: number): ConceptoConsolidado | undefined {
    return this.conceptosConsolidados.find(c => c.propuestaId === propuestaId);
  }

  // Notificaciones y trazabilidad (simplificado)
  notificarEvaluacion(propuestaId: number): void {
    // Implementar lógica de notificación
    console.log(`Notificación enviada para la propuesta ${propuestaId}`);
  }
}
