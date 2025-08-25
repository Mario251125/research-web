import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { MatTooltipModule } from '@angular/material/tooltip';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';

export interface RecursoHumano {
  nombre: string;
  rol: string;
  horas: number;
  costoHora: number;
}

export interface Consultoria {
  nombre: string;
  entidad: string;
  responsable: string;
  fechaInicio: Date;
  fechaFin: Date;
}

@Component({
  selector: 'app-consultoria',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,

    // Angular Material
    MatTabsModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatStepperModule,
    MatTooltipModule,

    MatTableModule,
    MatPaginatorModule
  ],
  templateUrl: './consultoria.component.html',
  styleUrls: ['./consultoria.component.css']
})
export class ConsultoriaComponent implements OnInit {
  @ViewChild('stepper', { static: false }) stepper!: MatStepper;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  selectedTab = 0;

  // ===== Filtros (Listado) =====
  filtrosForm!: FormGroup;

  // ===== Stepper (Nueva consultoría) =====
  infoForm!: FormGroup;        // Paso 1
  detalleForm!: FormGroup;     // Paso 2
  recursoHumanoForm!: FormGroup; // Paso 3 (form para agregar fila)

  // ===== Tabla de Recursos Humanos (Paso 3) =====
  displayedColumns: string[] = ['nombre', 'rol', 'horas', 'costoHora', 'acciones'];
  recursosHumanos: RecursoHumano[] = [];
  recursosHumanosDataSource = new MatTableDataSource<RecursoHumano>([]);

  // ===== Tabla de Consultorías (Listado) =====
  displayedColumnsConsultorias: string[] = ['nombre', 'entidad', 'responsable', 'fechaInicio', 'fechaFin'];
  consultorias: Consultoria[] = [];
  consultoriasDataSource = new MatTableDataSource<Consultoria>([]);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // ===== Filtros =====
    this.filtrosForm = this.fb.group({
      fechaInicioFiltro: [null],
      fechaFinFiltro: [null],
      termino: ['']
    });

    // ===== Paso 1 =====
    this.infoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      entidad: ['', Validators.required],
      responsable: ['', Validators.required],
      objetivo: ['', [Validators.required, Validators.minLength(10)]],
      fechaInicio: [null, Validators.required],
      fechaFin: [null, Validators.required]
    });

    // ===== Paso 2 =====
    this.detalleForm = this.fb.group({
      alcance: ['', [Validators.required, Validators.minLength(10)]],
      entregables: ['', [Validators.required, Validators.minLength(5)]],
      costoTotal: [null, [Validators.required, Validators.min(0)]]
    });

    // ===== Paso 3 =====
    this.recursoHumanoForm = this.fb.group({
      nombre: ['', Validators.required],
      rol: ['', Validators.required],
      horas: [null, [Validators.required, Validators.min(1)]],
      costoHora: [null, [Validators.required, Validators.min(0)]]
    });

    // ===== Recursos Humanos (10 registros de prueba) =====
    this.recursosHumanos = [
      { nombre: 'Ana Torres', rol: 'Coordinadora', horas: 40, costoHora: 150000 },
      { nombre: 'Carlos Ruiz', rol: 'Consultor Senior', horas: 35, costoHora: 120000 },
      { nombre: 'María Gómez', rol: 'Consultor Junior', horas: 30, costoHora: 80000 },
      { nombre: 'Pedro López', rol: 'Analista de Datos', horas: 25, costoHora: 95000 },
      { nombre: 'Laura Sánchez', rol: 'Asistente Técnico', horas: 20, costoHora: 60000 },
      { nombre: 'Andrés Martínez', rol: 'Especialista Legal', horas: 15, costoHora: 140000 },
      { nombre: 'Juliana Castro', rol: 'Investigadora', horas: 18, costoHora: 100000 },
      { nombre: 'Ricardo Herrera', rol: 'Diseñador', horas: 12, costoHora: 70000 },
      { nombre: 'Sofía Delgado', rol: 'Comunicadora', horas: 10, costoHora: 65000 },
      { nombre: 'Miguel Paredes', rol: 'Soporte Técnico', horas: 8, costoHora: 55000 }
    ];
    this.recursosHumanosDataSource.data = [...this.recursosHumanos];

    // ===== Consultorías (10 registros de prueba) =====
    this.consultorias = [
      { nombre: 'Proyecto Alfa',         entidad: 'Entidad A', responsable: 'Ana Torres',       fechaInicio: new Date(2025, 0, 10), fechaFin: new Date(2025, 1, 15) },
      { nombre: 'Consultoría Beta',      entidad: 'Entidad B', responsable: 'Carlos Ruiz',      fechaInicio: new Date(2025, 1,  1), fechaFin: new Date(2025, 2, 28) },
      { nombre: 'Plan Gamma',            entidad: 'Entidad C', responsable: 'María Gómez',      fechaInicio: new Date(2025, 2,  5), fechaFin: new Date(2025, 3, 20) },
      { nombre: 'Asesoría Delta',        entidad: 'Entidad D', responsable: 'Pedro López',      fechaInicio: new Date(2025, 3, 12), fechaFin: new Date(2025, 4, 30) },
      { nombre: 'Estudio Épsilon',       entidad: 'Entidad E', responsable: 'Laura Sánchez',    fechaInicio: new Date(2025, 4, 18), fechaFin: new Date(2025, 5, 25) },
      { nombre: 'Investigación Zeta',    entidad: 'Entidad F', responsable: 'Andrés Martínez',  fechaInicio: new Date(2025, 5,  7), fechaFin: new Date(2025, 6, 14) },
      { nombre: 'Análisis Eta',          entidad: 'Entidad G', responsable: 'Juliana Castro',   fechaInicio: new Date(2025, 6,  2), fechaFin: new Date(2025, 7,  8) },
      { nombre: 'Diagnóstico Theta',     entidad: 'Entidad H', responsable: 'Ricardo Herrera',  fechaInicio: new Date(2025, 7,  9), fechaFin: new Date(2025, 8, 19) },
      { nombre: 'Proyecto Iota',         entidad: 'Entidad I', responsable: 'Sofía Delgado',    fechaInicio: new Date(2025, 8, 15), fechaFin: new Date(2025, 9, 22) },
      { nombre: 'Consultoría Kappa',     entidad: 'Entidad J', responsable: 'Miguel Paredes',   fechaInicio: new Date(2025, 9,  5), fechaFin: new Date(2025,10, 12) }
    ];
    this.consultoriasDataSource.data = [...this.consultorias];
  }

  // ======== Listado ========
  buscar(): void {
    // Aquí podrías aplicar filtros sobre consultoriasDataSource
  }

  limpiarFiltros(): void {
    this.filtrosForm.reset();
  }

  irANuevaConsultoria(): void {
    this.selectedTab = 1;
    setTimeout(() => this.stepper?.reset());
  }

  regresarALista(): void {
    this.selectedTab = 0;
  }

  // ======== Paso 3: Recursos Humanos ========
  agregarRecurso(): void {
    if (this.recursoHumanoForm.valid) {
      const nuevo: RecursoHumano = { ...this.recursoHumanoForm.value };
      this.recursosHumanos.push(nuevo);
      this.recursosHumanosDataSource.data = [...this.recursosHumanos];
      this.recursoHumanoForm.reset();
      if (this.paginator) {
        this.recursosHumanosDataSource.paginator = this.paginator;
      }
    } else {
      this.recursoHumanoForm.markAllAsTouched();
    }
  }

  eliminarRecurso(index: number): void {
    this.recursosHumanos.splice(index, 1);
    this.recursosHumanosDataSource.data = [...this.recursosHumanos];
  }

  // ======== Guardado ========
  guardarConsultoria(): void {
    if (this.infoForm.invalid || this.detalleForm.invalid) {
      this.infoForm.markAllAsTouched();
      this.detalleForm.markAllAsTouched();
      return;
    }

    const payload = {
      ...this.infoForm.value,
      ...this.detalleForm.value,
      recursosHumanos: this.recursosHumanos
    };

    // Aquí haces POST/PUT al backend
    this.regresarALista();
  }
}






