import { Injectable } from '@angular/core';
import { InteractiveGanttTask } from './interactive-gantt.service';

export interface CriticalPathResult {
  criticalTasks: string[];
  totalDuration: number;
  earliestStart: Map<string, number>;
  earliestFinish: Map<string, number>;
  latestStart: Map<string, number>;
  latestFinish: Map<string, number>;
  slack: Map<string, number>;
}

@Injectable({
  providedIn: 'root'
})
export class CriticalPathService {
  
  calculateCriticalPath(tasks: InteractiveGanttTask[]): CriticalPathResult {
    if (!tasks || tasks.length === 0) {
      return {
        criticalTasks: [],
        totalDuration: 0,
        earliestStart: new Map(),
        earliestFinish: new Map(),
        latestStart: new Map(),
        latestFinish: new Map(),
        slack: new Map()
      };
    }

    const taskMap = new Map(tasks.map(task => [task.id, task]));
    const dependencies = this.buildDependencyGraph(tasks);
    
    // Calculate earliest start and finish times
    const earliestStart = new Map<string, number>();
    const earliestFinish = new Map<string, number>();
    
    // Initialize with 0
    tasks.forEach(task => {
      earliestStart.set(task.id, 0);
      earliestFinish.set(task.id, this.getTaskDuration(task));
    });

    // Topological sort and forward pass
    const sortedTasks = this.topologicalSort(tasks, dependencies);
    
    for (const taskId of sortedTasks) {
      const task = taskMap.get(taskId);
      if (!task) continue;

      const duration = this.getTaskDuration(task);
      let maxEF = 0;

      // Find maximum EF of all predecessors
      const predecessors = this.getPredecessors(task, tasks);
      for (const pred of predecessors) {
        const ef = earliestFinish.get(pred.id) || 0;
        maxEF = Math.max(maxEF, ef);
      }

      earliestStart.set(taskId, maxEF);
      earliestFinish.set(taskId, maxEF + duration);
    }

    // Calculate project duration
    const projectDuration = Math.max(...Array.from(earliestFinish.values()));
    
    // Calculate latest start and finish times (backward pass)
    const latestStart = new Map<string, number>();
    const latestFinish = new Map<string, number>();
    
    // Initialize with project duration
    tasks.forEach(task => {
      latestFinish.set(task.id, projectDuration);
      latestStart.set(task.id, projectDuration - this.getTaskDuration(task));
    });

    // Backward pass
    for (let i = sortedTasks.length - 1; i >= 0; i--) {
      const taskId = sortedTasks[i];
      const task = taskMap.get(taskId);
      if (!task) continue;

      const duration = this.getTaskDuration(task);
      let minLS = projectDuration;

      // Find minimum LS of all successors
      const successors = this.getSuccessors(task, tasks);
      for (const succ of successors) {
        const ls = latestStart.get(succ.id) || 0;
        minLS = Math.min(minLS, ls);
      }

      latestFinish.set(taskId, minLS);
      latestStart.set(taskId, minLS - duration);
    }

    // Calculate slack and identify critical tasks
    const criticalTasks: string[] = [];
    const slack = new Map<string, number>();

    tasks.forEach(task => {
      const es = earliestStart.get(task.id) || 0;
      const ls = latestStart.get(task.id) || 0;
      const taskSlack = ls - es;
      
      slack.set(task.id, taskSlack);
      
      if (Math.abs(taskSlack) < 0.001) { // Floating point comparison
        criticalTasks.push(task.id);
      }
    });

    return {
      criticalTasks,
      totalDuration: projectDuration,
      earliestStart,
      earliestFinish,
      latestStart,
      latestFinish,
      slack
    };
  }

  private buildDependencyGraph(tasks: InteractiveGanttTask[]): Map<string, string[]> {
    const graph = new Map<string, string[]>();
    
    tasks.forEach(task => {
      graph.set(task.id, task.dependencies || []);
    });
    
    return graph;
  }

  private topologicalSort(tasks: InteractiveGanttTask[], dependencies: Map<string, string[]>): string[] {
    const visited = new Set<string>();
    const visiting = new Set<string>();
    const result: string[] = [];
    
    const visit = (taskId: string) => {
      if (visiting.has(taskId)) {
        throw new Error(`Circular dependency detected involving task ${taskId}`);
      }
      
      if (visited.has(taskId)) {
        return;
      }
      
      visiting.add(taskId);
      
      const deps = dependencies.get(taskId) || [];
      for (const depId of deps) {
        visit(depId);
      }
      
      visiting.delete(taskId);
      visited.add(taskId);
      result.push(taskId);
    };
    
    tasks.forEach(task => visit(task.id));
    
    return result;
  }

  private getTaskDuration(task: InteractiveGanttTask): number {
    const start = new Date(task.fechaInicio).getTime();
    const end = new Date(task.fechaFin).getTime();
    return Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24))); // Duration in days
  }

  private getPredecessors(task: InteractiveGanttTask, allTasks: InteractiveGanttTask[]): InteractiveGanttTask[] {
    return allTasks.filter(t => task.dependencies?.includes(t.id));
  }

  private getSuccessors(task: InteractiveGanttTask, allTasks: InteractiveGanttTask[]): InteractiveGanttTask[] {
    return allTasks.filter(t => t.dependencies?.includes(task.id));
  }

  isTaskCritical(taskId: string, criticalPath: CriticalPathResult): boolean {
    return criticalPath.criticalTasks.includes(taskId);
  }

  getTaskSlack(taskId: string, criticalPath: CriticalPathResult): number {
    return criticalPath.slack.get(taskId) || 0;
  }
}
