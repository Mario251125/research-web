import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';

export interface RecursoHumano {
  tipoDocumento: string;
  numeroDocumento: string;
  dedicacion: string;
}

export interface ActividadCultural {
  id: number;
  codigo: string;
  descripcion: string;
  fechaInicio: Date;
  fechaFinal: Date;
  estado: string;
}

@Component({
  selector: 'app-actividad-cultural',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule, MatDatepickerModule, MatNativeDateModule, MatIconModule,
    MatExpansionModule, MatTableModule, MatTabsModule, MatPaginatorModule, MatTooltipModule
  ],
  templateUrl: './actividad-cultural.component.html',
  styleUrls: ['./actividad-cultural.component.css']
})
export class ActividadCulturalComponent implements OnInit {
  actividadForm!: FormGroup;
  recursoHumanoForm!: FormGroup;
  filtrosForm!: FormGroup;

  selectedTab = 0;
  isEditing = false;
  
  anios: number[] = Array.from({length: 11}, (_, i) => 2020 + i);
  semestres: number[] = [1, 2];
  
  unidadesOrganizacionales = [{ codigo: '270909', nombre: 'BOGOTÁ' }, { codigo: '270981', nombre: 'CALI' }];
  tiposActividad = ['Medio de comunicación', 'Semana cultural', 'Museo universitario', 'Programa guía cultural', 'Otro'];
  tiposDocumento = ['C.C.', 'D.E.', 'C.E.', 'T.I.', 'P.S.', 'C.A.', 'P.T.'];
  fuentesNacionales = ['IES', 'Recursos públicos nacionales', 'Recursos privados', 'Recursos propios'];
  fuentesInternacionales = ['Sector empresarial', 'Organismo multilateral', 'Otro'];
  paises = [{ name: 'Colombia', code: 'CO' }, { name: 'Estados Unidos', code: 'US' }];
  
  actividades: ActividadCultural[] = [
    { id: 1, codigo: 'CULT-001', descripcion: 'Semana de las Artes Visuales', fechaInicio: new Date('2025-08-10'), fechaFinal: new Date('2025-08-15'), estado: 'Activo' },
    { id: 2, codigo: 'CULT-002', descripcion: 'Concierto Filarmónica FUSM', fechaInicio: new Date('2025-09-01'), fechaFinal: new Date('2025-09-01'), estado: 'Activo' },
  ];
  actividadesDataSource = new MatTableDataSource<ActividadCultural>(this.actividades);
  displayedColumnsActividades: string[] = ['codigo', 'descripcion', 'fechaInicio', 'fechaFinal', 'acciones'];
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  recursosHumanos: RecursoHumano[] = [];
  recursosHumanosDataSource = new MatTableDataSource<RecursoHumano>();
  displayedColumnsRecursos: string[] = ['tipoDocumento', 'numeroDocumento', 'dedicacion', 'acciones'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.filtrosForm = this.fb.group({
      fechaInicio: [null],
      fechaFinal: [null]
    });

    this.actividadForm = this.fb.group({
      id: [null],
      anio: ['', Validators.required],
      semestre: ['', Validators.required],
      unidadOrganizacional: ['', Validators.required],
      codigo: ['', Validators.required],
      descripcion: ['', Validators.required],
      tipoActividad: ['', Validators.required],
      fechaInicio: ['', Validators.required],
      fechaFinal: ['', Validators.required],
      fuenteNacional: ['', Validators.required],
      valorFinanciacionNacional: [0, [Validators.required, Validators.min(0)]],
      nombreInstitucion: [''],
      paisFinanciador: [''],
      fuenteInternacional: [''],
      valorFinanciacionInternacional: [0]
    });

    this.recursoHumanoForm = this.fb.group({
      tipoDocumento: ['', Validators.required],
      numeroDocumento: ['', Validators.required],
      dedicacion: ['', Validators.required]
    });
  }

  ngAfterViewInit() {
    this.actividadesDataSource.paginator = this.paginator;
  }

  aplicarFiltros() {
    console.log('Filtrando con:', this.filtrosForm.value);
  }

  limpiarFiltros() {
    this.filtrosForm.reset();
    this.aplicarFiltros();
  }

  exportarSNIES() {
    console.log('Iniciando exportación a SNIES...');
  }

  irANuevaActividad() {
    this.isEditing = false;
    this.actividadForm.reset();
    this.recursosHumanos = [];
    this.recursosHumanosDataSource.data = [];
    this.selectedTab = 1;
  }
  
  editarActividad(actividad: ActividadCultural) {
    this.isEditing = true;
    this.actividadForm.patchValue(actividad);
    this.selectedTab = 1;
  }

  eliminarActividad(id: number) {
    console.log('Eliminando actividad con ID:', id);
  }

  agregarRecurso() {
    if (this.recursoHumanoForm.valid) {
      this.recursosHumanos.push(this.recursoHumanoForm.value);
      this.recursosHumanosDataSource.data = [...this.recursosHumanos];
      this.recursoHumanoForm.reset();
    }
  }

  eliminarRecurso(index: number) {
    this.recursosHumanos.splice(index, 1);
    this.recursosHumanosDataSource.data = [...this.recursosHumanos];
  }

  guardarActividad() {
    if (this.actividadForm.valid) {
      const data = { ...this.actividadForm.value, recursosHumanos: this.recursosHumanos };
      if (this.isEditing) {
        console.log('Actualizando actividad:', data);
      } else {
        console.log('Creando nueva actividad:', data);
      }
      this.selectedTab = 0;
    }
  }

  cancelarEdicion() {
    this.selectedTab = 0;
  }
}




