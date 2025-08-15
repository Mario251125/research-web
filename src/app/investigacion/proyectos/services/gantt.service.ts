import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface GanttTask {
  id: string;
  nombre: string;
  fechaInicio: Date;
  fechaFin: Date;
  progreso: number;
  color: string;
  responsable?: string;
  descripcion?: string;
}

@Injectable({
  providedIn: 'root'
})
export class GanttService {
  private mockTasks: GanttTask[] = [
    {
      id: '1',
      nombre: 'Análisis de requisitos',
      fechaInicio: new Date('2024-01-15'),
      fechaFin: new Date('2024-02-05'),
      progreso: 100,
      color: '#4CAF50',
      responsable: 'Equipo de Análisis',
      descripcion: 'Análisis detallado de requisitos del proyecto'
    },
    {
      id: '2',
      nombre: 'Diseño del sistema',
      fechaInicio: new Date('2024-02-06'),
      fechaFin: new Date('2024-03-15'),
      progreso: 75,
      color: '#2196F3',
      responsable: 'Equipo de Diseño',
      descripcion: 'Diseño arquitectónico y de interfaces'
    },
    {
      id: '3',
      nombre: 'Desarrollo backend',
      fechaInicio: new Date('2024-03-16'),
      fechaFin: new Date('2024-05-30'),
      progreso: 45,
      color: '#FF9800',
      responsable: 'Equipo Backend',
      descripcion: 'Desarrollo de APIs y lógica de negocio'
    },
    {
      id: '4',
      nombre: 'Desarrollo frontend',
      fechaInicio: new Date('2024-04-01'),
      fechaFin: new Date('2024-06-15'),
      progreso: 30,
      color: '#9C27B0',
      responsable: 'Equipo Frontend',
      descripcion: 'Desarrollo de interfaces de usuario'
    },
    {
      id: '5',
      nombre: 'Testing y QA',
      fechaInicio: new Date('2024-06-16'),
      fechaFin: new Date('2024-07-15'),
      progreso: 0,
      color: '#F44336',
      responsable: 'Equipo QA',
      descripcion: 'Pruebas de calidad y aseguramiento'
    }
  ];

  getTaskData(): GanttTask[] {
    return this.mockTasks;
  }

  getTasksByProject(projectId: string): Observable<GanttTask[]> {
    // In a real implementation, this would make an API call
    return of(this.mockTasks);
  }

  updateTaskProgress(taskId: string, progress: number): Observable<GanttTask> {
    const task = this.mockTasks.find(t => t.id === taskId);
    if (task) {
      task.progreso = progress;
      return of(task);
    }
    throw new Error('Task not found');
  }

  addTask(task: Omit<GanttTask, 'id'>): Observable<GanttTask> {
    const newTask: GanttTask = {
      ...task,
      id: (this.mockTasks.length + 1).toString()
    };
    this.mockTasks.push(newTask);
    return of(newTask);
  }

  deleteTask(taskId: string): Observable<boolean> {
    const index = this.mockTasks.findIndex(t => t.id === taskId);
    if (index > -1) {
      this.mockTasks.splice(index, 1);
      return of(true);
    }
    return of(false);
  }
}
