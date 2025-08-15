import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { GanttTask } from './gantt.service';

export interface InteractiveGanttTask extends GanttTask {
  dependencies?: string[];
  movable?: boolean;
  resizable?: boolean;
  editable?: boolean;
  originalStart?: Date;
  originalEnd?: Date;
  isDragging?: boolean;
  dragOffset?: { x: number; y: number };
}

export interface TaskUpdateEvent {
  taskId: string;
  field: 'start' | 'end' | 'progress' | 'name';
  oldValue: any;
  newValue: any;
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class InteractiveGanttService {
  private tasksSubject = new BehaviorSubject<InteractiveGanttTask[]>([]);
  private taskUpdatesSubject = new Subject<TaskUpdateEvent>();
  
  public tasks$ = this.tasksSubject.asObservable();
  public taskUpdates$ = this.taskUpdatesSubject.asObservable();

  constructor() {}

  setTasks(tasks: InteractiveGanttTask[]): void {
    this.tasksSubject.next(tasks);
  }

  getTasks(): InteractiveGanttTask[] {
    return this.tasksSubject.value;
  }

  updateTask(taskId: string, updates: Partial<InteractiveGanttTask>): void {
    const tasks = this.getTasks();
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    
    if (taskIndex > -1) {
      const oldTask = { ...tasks[taskIndex] };
      const updatedTask = { ...oldTask, ...updates };
      
      // Track changes for undo/redo
      if (updates.fechaInicio && updates.fechaInicio !== oldTask.fechaInicio) {
        this.taskUpdatesSubject.next({
          taskId,
          field: 'start',
          oldValue: oldTask.fechaInicio,
          newValue: updates.fechaInicio,
          timestamp: new Date()
        });
      }
      
      if (updates.fechaFin && updates.fechaFin !== oldTask.fechaFin) {
        this.taskUpdatesSubject.next({
          taskId,
          field: 'end',
          oldValue: oldTask.fechaFin,
          newValue: updates.fechaFin,
          timestamp: new Date()
        });
      }
      
      tasks[taskIndex] = updatedTask;
      this.tasksSubject.next([...tasks]);
    }
  }

  updateTaskProgress(taskId: string, progress: number): void {
    const tasks = this.getTasks();
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    
    if (taskIndex > -1) {
      const oldProgress = tasks[taskIndex].progreso;
      tasks[taskIndex].progreso = Math.max(0, Math.min(100, progress));
      
      this.taskUpdatesSubject.next({
        taskId,
        field: 'progress',
        oldValue: oldProgress,
        newValue: progress,
        timestamp: new Date()
      });
      
      this.tasksSubject.next([...tasks]);
    }
  }

  addTask(task: Omit<InteractiveGanttTask, 'id'>): string {
    const newTask: InteractiveGanttTask = {
      ...task,
      id: Date.now().toString(),
      movable: task.movable ?? true,
      resizable: task.resizable ?? true,
      editable: task.editable ?? true
    };
    
    const tasks = this.getTasks();
    tasks.push(newTask);
    this.tasksSubject.next([...tasks]);
    
    return newTask.id;
  }

  deleteTask(taskId: string): boolean {
    const tasks = this.getTasks();
    const filteredTasks = tasks.filter(t => t.id !== taskId);
    
    if (filteredTasks.length !== tasks.length) {
      this.tasksSubject.next(filteredTasks);
      return true;
    }
    
    return false;
  }

  getTaskById(taskId: string): InteractiveGanttTask | undefined {
    return this.getTasks().find(t => t.id === taskId);
  }

  getTasksInDateRange(startDate: Date, endDate: Date): InteractiveGanttTask[] {
    return this.getTasks().filter(task => 
      task.fechaInicio <= endDate && task.fechaFin >= startDate
    );
  }

  validateTaskDates(taskId: string, newStart: Date, newEnd: Date): { valid: boolean; conflicts: string[] } {
    const tasks = this.getTasks();
    const currentTask = tasks.find(t => t.id === taskId);
    
    if (!currentTask) {
      return { valid: false, conflicts: ['Task not found'] };
    }

    const conflicts: string[] = [];
    
    // Check if new dates are valid
    if (newStart >= newEnd) {
      conflicts.push('End date must be after start date');
    }

    // Check for dependency conflicts
    if (currentTask.dependencies) {
      for (const depId of currentTask.dependencies) {
        const depTask = tasks.find(t => t.id === depId);
        if (depTask && newStart < depTask.fechaFin) {
          conflicts.push(`Cannot start before dependency "${depTask.nombre}" ends`);
        }
      }
    }

    return {
      valid: conflicts.length === 0,
      conflicts
    };
  }
}
