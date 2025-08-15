import { Component, OnInit, OnDestroy, Input, ViewChild, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { InteractiveGanttService, InteractiveGanttTask, TaskUpdateEvent } from '../../services/interactive-gantt.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-interactive-gantt-chart',
  templateUrl: './interactive-gantt-chart.component.html',
  styleUrls: ['./interactive-gantt-chart.component.css'],
  standalone: true,
  imports: [CommonModule, MatIconModule, MatProgressSpinnerModule]
})
export class InteractiveGanttChartComponent implements OnInit, OnDestroy {
  @Input() projectId!: string;
  @ViewChild('ganttContainer', { static: true }) ganttContainer!: ElementRef<HTMLDivElement>;
  @ViewChild('ganttSvg', { static: true }) ganttSvg!: ElementRef<SVGSVGElement>;

  private destroy$ = new Subject<void>();
  public tasks: InteractiveGanttTask[] = [];
  public isLoading = true;
  public error: string | null = null;
  
  // Drag and drop state
  private isDragging = false;
  private dragTask: InteractiveGanttTask | null = null;
  private dragType: 'move' | 'resize-start' | 'resize-end' | null = null;
  private dragStartX = 0;
  private dragStartY = 0;
  private originalStartDate: Date | null = null;
  private originalEndDate: Date | null = null;

  // Chart dimensions
  private readonly chartHeight = 400;
  private readonly taskHeight = 30;
  private readonly taskSpacing = 10;
  private readonly leftMargin = 150;
  private readonly rightMargin = 50;
  private readonly topMargin = 50;
  private readonly bottomMargin = 50;

  constructor(private ganttService: InteractiveGanttService) {}

  ngOnInit(): void {
    this.loadGanttData();
    this.setupEventListeners();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadGanttData(): void {
    this.isLoading = true;
    
    // Load sample data for now
    const sampleTasks: InteractiveGanttTask[] = [
      {
        id: '1',
        nombre: 'Análisis de requisitos',
        fechaInicio: new Date('2024-01-15'),
        fechaFin: new Date('2024-02-05'),
        progreso: 100,
        color: '#4CAF50',
        responsable: 'Equipo de Análisis',
        movable: true,
        resizable: true,
        editable: true
      },
      {
        id: '2',
        nombre: 'Diseño del sistema',
        fechaInicio: new Date('2024-02-06'),
        fechaFin: new Date('2024-03-15'),
        progreso: 75,
        color: '#2196F3',
        responsable: 'Equipo de Diseño',
        movable: true,
        resizable: true,
        editable: true
      },
      {
        id: '3',
        nombre: 'Desarrollo backend',
        fechaInicio: new Date('2024-03-16'),
        fechaFin: new Date('2024-05-30'),
        progreso: 45,
        color: '#FF9800',
        responsable: 'Equipo Backend',
        movable: true,
        resizable: true,
        editable: true
      }
    ];

    this.ganttService.setTasks(sampleTasks);
    this.ganttService.tasks$.pipe(takeUntil(this.destroy$)).subscribe(tasks => {
      this.tasks = tasks;
      this.renderGanttChart();
      this.isLoading = false;
    });
  }

  private setupEventListeners(): void {
    this.ganttService.taskUpdates$.pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.renderGanttChart();
    });
  }

  private renderGanttChart(): void {
    if (!this.ganttSvg?.nativeElement || !this.tasks.length) return;

    const svg = this.ganttSvg.nativeElement;
    svg.innerHTML = '';

    const { width, height } = this.calculateChartDimensions();
    svg.setAttribute('width', width.toString());
    svg.setAttribute('height', height.toString());

    this.drawGrid(svg);
    this.drawTasks(svg);
    this.drawProgressBars(svg);
  }

  private calculateChartDimensions() {
    const container = this.ganttContainer.nativeElement;
    const width = container.clientWidth || 800;
    const height = Math.max(
      this.topMargin + this.bottomMargin + 
      (this.tasks.length * (this.taskHeight + this.taskSpacing)),
      this.chartHeight
    );
    return { width, height };
  }

  private drawGrid(svg: SVGSVGElement): void {
    if (!this.tasks.length) return;

    const { width } = this.calculateChartDimensions();
    const chartWidth = width - this.leftMargin - this.rightMargin;
    
    const minDate = new Date(Math.min(...this.tasks.map(t => t.fechaInicio.getTime())));
    const maxDate = new Date(Math.max(...this.tasks.map(t => t.fechaFin.getTime())));
    
    // Add 1 day buffer on each side
    minDate.setDate(minDate.getDate() - 1);
    maxDate.setDate(maxDate.getDate() + 1);
    
    const totalDays = Math.ceil((maxDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24));
    const dayWidth = chartWidth / totalDays;

    // Draw vertical grid lines (days)
    for (let i = 0; i <= totalDays; i += 7) {
      const x = this.leftMargin + (i * dayWidth);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', x.toString());
      line.setAttribute('y1', this.topMargin.toString());
      line.setAttribute('x2', x.toString());
      line.setAttribute('y2', (this.calculateChartDimensions().height - this.bottomMargin).toString());
      line.setAttribute('stroke', '#e0e0e0');
      line.setAttribute('stroke-width', '1');
      svg.appendChild(line);

      // Add week labels
      const labelDate = new Date(minDate);
      labelDate.setDate(labelDate.getDate() + i);
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', x.toString());
      text.setAttribute('y', (this.topMargin - 10).toString());
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('font-size', '12');
      text.setAttribute('fill', '#666');
      text.textContent = labelDate.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' });
      svg.appendChild(text);
    }

    // Draw horizontal grid lines
    for (let i = 0; i < this.tasks.length; i++) {
      const y = this.topMargin + (i * (this.taskHeight + this.taskSpacing)) + this.taskHeight / 2;
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', this.leftMargin.toString());
      line.setAttribute('y1', y.toString());
      line.setAttribute('x2', (this.calculateChartDimensions().width - this.rightMargin).toString());
      line.setAttribute('y2', y.toString());
      line.setAttribute('stroke', '#f0f0f0');
      line.setAttribute('stroke-width', '1');
      svg.appendChild(line);
    }
  }

  private drawTasks(svg: SVGSVGElement): void {
    if (!this.tasks.length) return;

    const { width } = this.calculateChartDimensions();
    const chartWidth = width - this.leftMargin - this.rightMargin;
    
    const minDate = new Date(Math.min(...this.tasks.map(t => t.fechaInicio.getTime())));
    const maxDate = new Date(Math.max(...this.tasks.map(t => t.fechaFin.getTime())));
    minDate.setDate(minDate.getDate() - 1);
    maxDate.setDate(maxDate.getDate() + 1);
    
    const totalDays = Math.ceil((maxDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24));
    const dayWidth = chartWidth / totalDays;

    this.tasks.forEach((task, index) => {
      const y = this.topMargin + (index * (this.taskHeight + this.taskSpacing));
      
      // Task name
      const nameText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      nameText.setAttribute('x', (this.leftMargin - 10).toString());
      nameText.setAttribute('y', (y + this.taskHeight / 2 + 5).toString());
      nameText.setAttribute('text-anchor', 'end');
      nameText.setAttribute('font-size', '12');
      nameText.setAttribute('fill', '#333');
      nameText.textContent = task.nombre;
      svg.appendChild(nameText);

      // Task bar
      const startDays = Math.floor((task.fechaInicio.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24));
      const duration = Math.ceil((task.fechaFin.getTime() - task.fechaInicio.getTime()) / (1000 * 60 * 60 * 24));
      
      const x = this.leftMargin + (startDays * dayWidth);
      const barWidth = Math.max(duration * dayWidth, 2);

      const taskBar = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      taskBar.setAttribute('x', x.toString());
      taskBar.setAttribute('y', y.toString());
      taskBar.setAttribute('width', barWidth.toString());
      taskBar.setAttribute('height', this.taskHeight.toString());
      taskBar.setAttribute('fill', task.color);
      taskBar.setAttribute('stroke', task.color);
      taskBar.setAttribute('stroke-width', '1');
      taskBar.setAttribute('rx', '4');
      taskBar.setAttribute('ry', '4');
      taskBar.setAttribute('cursor', 'move');
      taskBar.setAttribute('data-task-id', task.id);
      taskBar.classList.add('task-bar');
      
      // Add drag event listeners
      taskBar.addEventListener('mousedown', (e) => this.handleMouseDown(e, task, 'move'));
      
      svg.appendChild(taskBar);

      // Resize handles
      if (task.resizable) {
        // Left resize handle
        const leftHandle = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        leftHandle.setAttribute('x', (x - 3).toString());
        leftHandle.setAttribute('y', y.toString());
        leftHandle.setAttribute('width', '6');
        leftHandle.setAttribute('height', this.taskHeight.toString());
        leftHandle.setAttribute('fill', '#666');
        leftHandle.setAttribute('cursor', 'ew-resize');
        leftHandle.setAttribute('data-task-id', task.id);
        leftHandle.classList.add('resize-handle', 'resize-left');
        leftHandle.addEventListener('mousedown', (e) => this.handleMouseDown(e, task, 'resize-start'));
        svg.appendChild(leftHandle);

        // Right resize handle
        const rightHandle = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rightHandle.setAttribute('x', (x + barWidth - 3).toString());
        rightHandle.setAttribute('y', y.toString());
        rightHandle.setAttribute('width', '6');
        rightHandle.setAttribute('height', this.taskHeight.toString());
        rightHandle.setAttribute('fill', '#666');
        rightHandle.setAttribute('cursor', 'ew-resize');
        rightHandle.setAttribute('data-task-id', task.id);
        rightHandle.classList.add('resize-handle', 'resize-right');
        rightHandle.addEventListener('mousedown', (e) => this.handleMouseDown(e, task, 'resize-end'));
        svg.appendChild(rightHandle);
      }
    });
  }

  private drawProgressBars(svg: SVGSVGElement): void {
    if (!this.tasks.length) return;

    const { width } = this.calculateChartDimensions();
    const chartWidth = width - this.leftMargin - this.rightMargin;
    
    const minDate = new Date(Math.min(...this.tasks.map(t => t.fechaInicio.getTime())));
    const maxDate = new Date(Math.max(...this.tasks.map(t => t.fechaFin.getTime())));
    minDate.setDate(minDate.getDate() - 1);
    maxDate.setDate(maxDate.getDate() + 1);
    
    const totalDays = Math.ceil((maxDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24));
    const dayWidth = chartWidth / totalDays;

    this.tasks.forEach((task, index) => {
      const y = this.topMargin + (index * (this.taskHeight + this.taskSpacing));
      
      const startDays = Math.floor((task.fechaInicio.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24));
      const duration = Math.ceil((task.fechaFin.getTime() - task.fechaInicio.getTime()) / (1000 * 60 * 60 * 24));
      
      const x = this.leftMargin + (startDays * dayWidth);
      const barWidth = Math.max(duration * dayWidth, 2);
      const progressWidth = barWidth * (task.progreso / 100);

      // Progress bar
      if (progressWidth > 0) {
        const progressBar = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        progressBar.setAttribute('x', x.toString());
        progressBar.setAttribute('y', y.toString());
        progressBar.setAttribute('width', progressWidth.toString());
        progressBar.setAttribute('height', this.taskHeight.toString());
        progressBar.setAttribute('fill', '#fff');
        progressBar.setAttribute('fill-opacity', '0.3');
        progressBar.setAttribute('rx', '4');
        progressBar.setAttribute('ry', '4');
        svg.appendChild(progressBar);
      }

      // Progress text
      const progressText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      progressText.setAttribute('x', (x + barWidth / 2).toString());
      progressText.setAttribute('y', (y + this.taskHeight / 2 + 5).toString());
      progressText.setAttribute('text-anchor', 'middle');
      progressText.setAttribute('font-size', '11');
      progressText.setAttribute('fill', '#fff');
      progressText.setAttribute('font-weight', 'bold');
      progressText.textContent = `${task.progreso}%`;
      svg.appendChild(progressText);
    });
  }

  private handleMouseDown(event: MouseEvent, task: InteractiveGanttTask, type: 'move' | 'resize-start' | 'resize-end'): void {
    if (!task.movable && type === 'move') return;
    if (!task.resizable && (type === 'resize-start' || type === 'resize-end')) return;

    event.preventDefault();
    this.isDragging = true;
    this.dragTask = task;
    this.dragType = type;
    this.dragStartX = event.clientX;
    this.dragStartY = event.clientY;
    this.originalStartDate = new Date(task.fechaInicio);
    this.originalEndDate = new Date(task.fechaFin);

    document.addEventListener('mousemove', this.handleMouseMove.bind(this));
    document.addEventListener('mouseup', this.handleMouseUp.bind(this));
  }

  private handleMouseMove(event: MouseEvent): void {
    if (!this.isDragging || !this.dragTask || !this.dragType) return;

    const deltaX = event.clientX - this.dragStartX;
    const { width } = this.calculateChartDimensions();
    const chartWidth = width - this.leftMargin - this.rightMargin;
    
    const minDate = new Date(Math.min(...this.tasks.map(t => t.fechaInicio.getTime())));
    const maxDate = new Date(Math.max(...this.tasks.map(t => t.fechaFin.getTime())));
    minDate.setDate(minDate.getDate() - 1);
    maxDate.setDate(maxDate.getDate() + 1);
    
    const totalDays = Math.ceil((maxDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24));
    const dayWidth = chartWidth / totalDays;
    
    const daysDelta = Math.round(deltaX / dayWidth);

    if (this.dragType === 'move') {
      const newStart = new Date(this.originalStartDate!);
      newStart.setDate(newStart.getDate() + daysDelta);
      
      const newEnd = new Date(this.originalEndDate!);
      newEnd.setDate(newEnd.getDate() + daysDelta);
      
      // Update task temporarily for visual feedback
      this.updateTask(this.dragTask.id, {
        fechaInicio: newStart,
        fechaFin: newEnd
      });
    } else if (this.dragType === 'resize-start') {
      const newStart = new Date(this.originalStartDate!);
      newStart.setDate(newStart.getDate() + daysDelta);
      
      if (newStart < this.originalEndDate!) {
        this.updateTask(this.dragTask.id, {
          fechaInicio: newStart
        });
      }
    } else if (this.dragType === 'resize-end') {
      const newEnd = new Date(this.originalEndDate!);
      newEnd.setDate(newEnd.getDate() + daysDelta);
      
      if (newEnd > this.originalStartDate!) {
        this.updateTask(this.dragTask.id, {
          fechaFin: newEnd
        });
      }
    }
  }

  private handleMouseUp(event: MouseEvent): void {
    if (!this.isDragging || !this.dragTask) return;

    this.isDragging = false;
    this.dragTask = null;
    this.dragType = null;
    this.originalStartDate = null;
    this.originalEndDate = null;

    document.removeEventListener('mousemove', this.handleMouseMove.bind(this));
    document.removeEventListener('mouseup', this.handleMouseUp.bind(this));
  }

  @HostListener('window:resize')
  onResize(): void {
    this.renderGanttChart();
  }

  public refresh(): void {
    this.renderGanttChart();
  }

  public exportToImage(): void {
    if (!this.ganttSvg?.nativeElement) return;

    const svgData = new XMLSerializer().serializeToString(this.ganttSvg.nativeElement);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      
      const link = document.createElement('a');
      link.download = 'gantt-chart.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  }

  private updateTask(taskId: string, updates: Partial<InteractiveGanttTask>): void {
    const taskIndex = this.tasks.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
      this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...updates };
      this.renderGanttChart();
    }
  }
}
