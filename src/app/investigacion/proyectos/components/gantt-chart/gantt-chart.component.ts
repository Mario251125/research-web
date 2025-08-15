import { Component, OnInit, OnDestroy, Input, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';
import { ChartData, ChartOptions } from 'chart.js';
import { GanttService, GanttTask } from '../../services/gantt.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-gantt-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gantt-chart.component.html',
  styleUrls: ['./gantt-chart.component.css']
})
export class GanttChartComponent implements OnInit, OnDestroy {
  @Input() projectId!: string;
  @ViewChild('ganttCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private chart: Chart | null = null;
  private destroy$ = new Subject<void>();
  public isLoading = true;
  public error: string | null = null;

  constructor(private ganttService: GanttService) {}

  ngOnInit(): void {
    this.loadGanttData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    if (this.chart) {
      this.chart.destroy();
    }
  }

  private loadGanttData(): void {
    this.isLoading = true;
    
    // For now, use sample data - replace with actual API call
    const sampleTasks = this.ganttService.getTaskData();
    
    setTimeout(() => {
      this.createGanttChart(sampleTasks);
      this.isLoading = false;
    }, 1000);
  }

  private createGanttChart(tasks: GanttTask[]): void {
    if (!this.canvasRef?.nativeElement) return;

    const ctx = this.canvasRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const chartData = this.transformToChartData(tasks);
    const chartOptions = this.getChartOptions(tasks);

    if (this.chart) {
      this.chart.destroy();
    }

    try {
      this.chart = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: chartOptions
      });
    } catch (e: any) {
      console.error('Error creando el diagrama de Gantt:', e);
      this.error = 'No se pudo renderizar el diagrama.';
    }
  }

  private transformToChartData(tasks: GanttTask[]): ChartData<'bar'> {
    const labels = tasks.map(task => task.nombre);

    // Calcular el inicio mínimo para desplazar cada barra
    const minStart = Math.min(...tasks.map(t => new Date(t.fechaInicio).getTime()));

    const offsets = tasks.map(task => {
      const start = new Date(task.fechaInicio).getTime();
      return Math.max(0, Math.ceil((start - minStart) / (1000 * 60 * 60 * 24))); // días desde el inicio base
    });

    const durations = tasks.map(task => {
      const start = new Date(task.fechaInicio).getTime();
      const end = new Date(task.fechaFin).getTime();
      return Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24))); // al menos 1 día
    });

    const datasets = [
      // Dataset invisible para desplazar
      {
        label: 'Offset',
        data: offsets,
        backgroundColor: 'rgba(0,0,0,0)',
        borderWidth: 0,
        stack: 'gantt',
        barPercentage: 0.8,
        categoryPercentage: 0.9
      },
      // Dataset visible para la duración
      {
        label: 'Duración',
        data: durations,
        backgroundColor: tasks.map(t => t.color),
        borderColor: tasks.map(t => t.color),
        borderWidth: 1,
        stack: 'gantt',
        barPercentage: 0.8,
        categoryPercentage: 0.9
      }
    ];

    return { labels, datasets } as ChartData<'bar'>;
  }

  private getChartOptions(tasks: GanttTask[]): ChartOptions {
    const minStart = Math.min(...tasks.map(t => new Date(t.fechaInicio).getTime()));
    const maxEnd = Math.max(...tasks.map(t => new Date(t.fechaFin).getTime()));
    const totalDays = Math.max(1, Math.ceil((maxEnd - minStart) / (1000 * 60 * 60 * 24)));

    return {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => {
              const task = tasks[context.dataIndex];
              return [
                `Tarea: ${task.nombre}`,
                `Inicio: ${task.fechaInicio.toLocaleDateString()}`,
                `Fin: ${task.fechaFin.toLocaleDateString()}`,
                `Progreso: ${task.progreso}%`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          type: 'linear',
          min: 0,
          max: totalDays,
          stacked: true,
          title: { display: true, text: 'Días desde inicio' },
          ticks: { stepSize: Math.ceil(totalDays / 10) }
        },
        y: {
          stacked: true,
          beginAtZero: true
        }
      }
    };
  }

  public refresh(): void {
    this.loadGanttData();
  }

  public exportToImage(): void {
    if (this.chart) {
      const link = document.createElement('a');
      link.download = 'gantt-chart.png';
      link.href = this.chart.toBase64Image();
      link.click();
    }
  }
}
