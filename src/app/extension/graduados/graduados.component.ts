import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Importaciones de Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper'; // Módulo para el Stepper

@Component({
  selector: 'app-graduados',
  templateUrl: './graduados.component.html',
  styleUrls: ['./graduados.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatStepperModule // Añadir el módulo del Stepper
  ]
})
export class GraduadosComponent implements OnInit {

  // Se crea un FormGroup para cada paso del stepper
  generalidadesForm!: FormGroup;
  datosForm!: FormGroup;
  socioeconomicoForm!: FormGroup;
  reconocimientosForm!: FormGroup;
  bolsaEmpleoForm!: FormGroup;

  // Opciones para los campos 'Desplegable'
  generos: string[] = ['Femenino', 'Masculino', 'Otro'];
  estratos: string[] = ['Bajo-bajo', 'Bajo', 'Medio-bajo', 'Medio', 'Medio-alto', 'Alto'];
  rangosEdad: string[] = ['20 a 30 años', '30 a 40 años', '40 a 50 años', '50 a 60 años', '60 a 70 años'];
  nivelesFormacion: string[] = ['Pregrado', 'Especialización', 'Maestría', 'Doctorado'];
  tiposEmpresa: string[] = ['Pública', 'Privada'];
  tiposCargo: string[] = ['Directivo', 'Ejecutivo', 'Gerencial', 'Técnico', 'Operativo'];
  rangosIngreso: string[] = [
    'Entre $1.000.000 y $3.500.000',
    'Entre $3.501.000 y $5.000.000',
    'Entre $5.001.000 y $7.000.000',
    'Entre $7.001.000 y $9.000.000',
    'Superior a $9.001.000',
    'No reporta ingresos'
  ];
  
  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    // Inicialización de cada FormGroup
    this.generalidadesForm = this.fb.group({
      genero: ['', Validators.required],
      estrato: ['', Validators.required],
      rangoEdad: ['', Validators.required],
      nivelFormacion: ['', Validators.required]
    });

    this.datosForm = this.fb.group({
      numGraduadosInstitucion: [null, [Validators.required, Validators.min(0)]],
      numGraduadosPrograma: [null, [Validators.required, Validators.min(0)]],
      numGraduadosProyectos: [null, [Validators.required, Validators.min(0)]],
      pais: ['', Validators.required],
      departamento: ['', Validators.required],
      ciudad: ['', Validators.required]
    });

    this.socioeconomicoForm = this.fb.group({
      porcentajeEmpleados: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
      porcentajeDesempleados: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
      porcentajeIndependientes: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
      tipoEmpresa: ['', Validators.required],
      tipoCargo: ['', Validators.required],
      rangoIngresos: ['', Validators.required]
    });
    
    this.reconocimientosForm = this.fb.group({
        reconocimientos: this.fb.array([])
    });

    this.bolsaEmpleoForm = this.fb.group({
        graduadosProgramaBolsa: [null, [Validators.required, Validators.min(0)]],
        graduadosRegistrados: [null, [Validators.required, Validators.min(0)]],
        graduadosPostulados: [null, [Validators.required, Validators.min(0)]]
    });
  }

  get reconocimientos(): FormArray {
    return this.reconocimientosForm.get('reconocimientos') as FormArray;
  }

  newReconocimiento(): FormGroup {
    return this.fb.group({
      nombre: ['', Validators.required],
      facultad: ['', Validators.required],
      sede: ['', Validators.required],
      programa: ['', Validators.required],
      porcentajeDistincion: [null, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  addReconocimiento(): void {
    this.reconocimientos.push(this.newReconocimiento());
  }

  removeReconocimiento(index: number): void {
    this.reconocimientos.removeAt(index);
  }

  onSubmit(): void {
    // Se combinan los valores de todos los FormGroups para el envío
    const fullFormValue = {
      ...this.generalidadesForm.value,
      ...this.datosForm.value,
      ...this.socioeconomicoForm.value,
      ...this.reconocimientosForm.value,
      ...this.bolsaEmpleoForm.value
    };
    
    console.log('Formulario Completo Enviado:', fullFormValue);
    alert('Datos guardados exitosamente (revisar consola)');
  }
}