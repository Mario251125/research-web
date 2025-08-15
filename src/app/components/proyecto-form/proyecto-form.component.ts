import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, AbstractControl } from '@angular/forms';
import { ProyectoService } from '../../services/proyecto.service';
import { Proyecto, Convocatoria, Investigador, Estudiante, LugarEjecucion, ResultadoEsperado, Presupuesto, Impacto, Actividad } from '../../models/proyecto.models';
import { ProyectoValidators } from '../../validators/proyecto.validators';
import { Observable, forkJoin } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-proyecto-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './proyecto-form.component.html',
  // styleUrls: ['./proyecto-form.component.css']
})
export class ProyectoFormComponent implements OnInit {
  @Input() proyecto?: Proyecto;
  @Output() proyectoSaved = new EventEmitter<Proyecto>();
  @Output() cancelled = new EventEmitter<void>();

  proyectoForm!: FormGroup;
  convocatorias: Convocatoria[] = [];
  paises: string[] = [];
  departamentos: string[] = [];
  ciudades: string[] = [];
  facultades: string[] = [];
  programas: string[] = [];
  
  isEditMode = false;
  isLoading = false;
  selectedFiles: { [key: string]: File | null } = {};
  currentStep = 1;
  totalSteps = 9;

  // Step navigation
  steps = [
    { id: 1, name: 'Información Básica', icon: 'info' },
    { id: 2, name: 'Equipo Investigador', icon: 'people' },
    { id: 3, name: 'Estudiantes', icon: 'school' },
    { id: 4, name: 'Lugares de Ejecución', icon: 'location_on' },
    { id: 5, name: 'Resultados Esperados', icon: 'flag' },
    { id: 6, name: 'Presupuesto', icon: 'attach_money' },
    { id: 7, name: 'Impactos', icon: 'trending_up' },
    { id: 8, name: 'Actividades', icon: 'assignment' },
    { id: 9, name: 'Archivos', icon: 'upload' }
  ];

  constructor(
    private fb: FormBuilder,
    private proyectoService: ProyectoService
  ) {}

  ngOnInit(): void {
    this.isEditMode = !!this.proyecto;
    this.initializeForm();
    this.loadDropdownData();
    
    if (this.isEditMode && this.proyecto) {
      this.patchFormValues();
    }
  }

  private initializeForm(): void {
    this.proyectoForm = this.fb.group({
      // Información básica
      titulo: ['', [Validators.required, Validators.maxLength(200)]],
      resumen: ['', [Validators.required, Validators.maxLength(1000)]],
      objetivoGeneral: ['', [Validators.required, Validators.maxLength(500)]],
      objetivosEspecificos: this.fb.array([], [ProyectoValidators.arrayRequired(1)]),
      metodologia: ['', [Validators.required, Validators.maxLength(1000)]],
      duracion: ['', [Validators.required, ProyectoValidators.positiveNumber(), ProyectoValidators.maxDuration(36)]],
      palabrasClave: this.fb.array([], [ProyectoValidators.arrayRequired(3)]),
      
      // Información del proyecto
      fechaInicio: ['', [Validators.required]],
      fechaFin: ['', [Validators.required]],
      presupuestoTotal: ['', [Validators.required, ProyectoValidators.positiveNumber(), ProyectoValidators.maxBudget(1000000)]],
      convocatoriaId: ['', [Validators.required]],
      tipoProyecto: ['', [Validators.required]],
      areaConocimiento: ['', [Validators.required]],
      lineaInvestigacion: ['', [Validators.required]],
      
      // Lugares de ejecución
      lugaresEjecucion: this.fb.array([]),
      
      // Investigadores
      investigadores: this.fb.array([], [ProyectoValidators.arrayRequired(1)]),
      
      // Estudiantes
      estudiantes: this.fb.array([]),
      
      // Presupuestos
      presupuestos: this.fb.array([], [ProyectoValidators.arrayRequired(1)]),
      
      // Resultados esperados
      resultadosEsperados: this.fb.array([], [ProyectoValidators.arrayRequired(1)]),
      
      // Impactos
      impactos: this.fb.array([], [ProyectoValidators.arrayRequired(1)]),
      
      // Actividades
      actividades: this.fb.array([], [ProyectoValidators.arrayRequired(1)]),
      
      // Archivos
      archivos: [[]]
    }, {
      validators: ProyectoValidators.dateRangeValidator('fechaInicio', 'fechaFin')
    });
  }

  private loadDropdownData(): void {
    this.isLoading = true;
    
    forkJoin({
      convocatorias: this.proyectoService.getConvocatorias(),
      paises: this.proyectoService.getPaises(),
      facultades: this.proyectoService.getFacultades()
    }).subscribe({
      next: (data) => {
        this.convocatorias = data.convocatorias;
        this.paises = data.paises;
        this.facultades = data.facultades;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading dropdown data:', error);
        this.isLoading = false;
      }
    });
  }

  private patchFormValues(): void {
    if (!this.proyecto) return;

    this.proyectoForm.patchValue({
      titulo: this.proyecto.titulo,
      resumen: this.proyecto.resumen,
      fechaInicio: this.proyecto.fechaInicio,
      fechaFin: this.proyecto.fechaFin,
      presupuesto: this.proyecto.presupuestos,
      convocatoriaId: this.proyecto.convocatoriaId,
      pais: this.proyecto.ubicacion?.pais || '',
      departamento: this.proyecto.ubicacion?.departamento || '',
      ciudad: this.proyecto.ubicacion?.ciudad || '',
      facultad: this.proyecto.institucion?.facultad || '',
      programa: this.proyecto.institucion?.programa || '',
      urlRepositorio: this.proyecto.urls?.repositorio || '',
      urlVideo: this.proyecto.urls?.video || ''
    });

    // Patch arrays
    this.setPalabrasClave(this.proyecto.palabrasClave || []);
    this.setEquipoInvestigador(this.proyecto.equipoInvestigador || []);
    
    if (this.proyecto.investigadorPrincipal) {
      this.investigadorPrincipal.patchValue(this.proyecto.investigadorPrincipal);
    }
  }

  // Getters para FormArrays
  get palabrasClave(): FormArray {
    return this.proyectoForm.get('palabrasClave') as FormArray;
  }

  get objetivosEspecificos(): FormArray {
    return this.proyectoForm.get('objetivosEspecificos') as FormArray;
  }

  get investigadores(): FormArray {
    return this.proyectoForm.get('investigadores') as FormArray;
  }

  get estudiantes(): FormArray {
    return this.proyectoForm.get('estudiantes') as FormArray;
  }

  get lugaresEjecucion(): FormArray {
    return this.proyectoForm.get('lugaresEjecucion') as FormArray;
  }

  get presupuestos(): FormArray {
    return this.proyectoForm.get('presupuestos') as FormArray;
  }

  get resultadosEsperados(): FormArray {
    return this.proyectoForm.get('resultadosEsperados') as FormArray;
  }

  get impactos(): FormArray {
    return this.proyectoForm.get('impactos') as FormArray;
  }

  get actividades(): FormArray {
    return this.proyectoForm.get('actividades') as FormArray;
  }

  get equipoInvestigador(): FormArray {
    return this.proyectoForm.get('equipoInvestigador') as FormArray;
  }

  get investigadorPrincipal(): FormGroup {
    return this.proyectoForm.get('investigadorPrincipal') as FormGroup;
  }

  // Métodos para palabras clave
  addPalabraClave(): void {
    this.palabrasClave.push(this.fb.control('', [Validators.required, Validators.maxLength(50)]));
  }

  removePalabraClave(index: number): void {
    this.palabrasClave.removeAt(index);
  }

  setPalabrasClave(palabras: string[]): void {
    const palabrasArray = this.palabrasClave;
    palabrasArray.clear();
    palabras.forEach(palabra => {
      palabrasArray.push(this.fb.control(palabra, [Validators.required, Validators.maxLength(50)]));
    });
  }

  // Métodos para equipo investigador
  addMiembroEquipo(): void {
    this.equipoInvestigador.push(this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, ProyectoValidators.email()]],
      rol: ['', [Validators.required, Validators.maxLength(50)]],
      institucion: ['', [Validators.required, Validators.maxLength(100)]]
    }));
  }

  removeMiembroEquipo(index: number): void {
    this.equipoInvestigador.removeAt(index);
  }

  setEquipoInvestigador(equipo: any[]): void {
    const equipoArray = this.equipoInvestigador;
    equipoArray.clear();
    equipo.forEach(miembro => {
      equipoArray.push(this.fb.group({
        nombre: [miembro.nombre, [Validators.required, Validators.maxLength(100)]],
        email: [miembro.email, [Validators.required, ProyectoValidators.email()]],
        rol: [miembro.rol, [Validators.required, Validators.maxLength(50)]],
        institucion: [miembro.institucion, [Validators.required, Validators.maxLength(100)]]
      }));
    });
  }

  // Métodos para archivos
  onFileSelected(event: any, fieldName: string): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFiles[fieldName] = file;
      this.proyectoForm.get(fieldName)?.setValue(file);
    }
  }

  // Métodos para dropdowns dependientes
  onPaisChange(): void {
    const pais = this.proyectoForm.get('pais')?.value;
    if (pais) {
      this.proyectoService.getDepartamentos(pais).subscribe(departamentos => {
        this.departamentos = departamentos;
        this.ciudades = [];
      });
    }
  }

  onDepartamentoChange(): void {
    const departamento = this.proyectoForm.get('departamento')?.value;
    if (departamento) {
      this.proyectoService.getCiudades(departamento).subscribe(ciudades => {
        this.ciudades = ciudades;
      });
    }
  }

  onFacultadChange(): void {
    const facultad = this.proyectoForm.get('facultad')?.value;
    if (facultad) {
      this.proyectoService.getProgramas(facultad).subscribe(programas => {
        this.programas = programas;
      });
    }
  }

  // Método de guardado
  onSubmit(): void {
    if (this.proyectoForm.valid) {
      this.isLoading = true;
      
      const formValues = this.proyectoForm.value;
      
      const saveOperation = this.isEditMode && this.proyecto
        ? this.proyectoService.updateProyecto(
            this.proyecto.id !== undefined
              ? this.proyecto.id
              : (() => { throw new Error('Proyecto ID is undefined'); })(),
            formValues
          )
        : this.proyectoService.createProyecto(formValues);

      saveOperation.subscribe({
        next: (proyecto) => {
          this.proyectoSaved.emit(proyecto);
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error saving proyecto:', error);
          this.isLoading = false;
        }
      });
    } else {
      this.markFormGroupTouched(this.proyectoForm);
    }
  }

  private prepareFormData(): FormData {
    const formData = new FormData();
    const formValues = this.proyectoForm.value;

    // Agregar todos los campos del formulario
    Object.keys(formValues).forEach(key => {
      if (key !== 'documentoPropuesta' && key !== 'cartaAval') {
        formData.append(key, JSON.stringify(formValues[key]));
      }
    });

    // Agregar archivos
    if (this.selectedFiles['documentoPropuesta']) {
      formData.append('documentoPropuesta', this.selectedFiles['documentoPropuesta']!);
    }
    if (this.selectedFiles['cartaAval']) {
      formData.append('cartaAval', this.selectedFiles['cartaAval']!);
    }

    return formData;
  }

  private markFormGroupTouched(formGroup: FormGroup | FormArray): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup || control instanceof FormArray) {
        this.markFormGroupTouched(control);
      }
    });
  }

  // Methods for managing form arrays
  addObjetivoEspecifico(): void {
    this.objetivosEspecificos.push(this.fb.control('', Validators.required));
  }

  removeObjetivoEspecifico(index: number): void {
    this.objetivosEspecificos.removeAt(index);
  }

  addInvestigador(): void {
    const investigador = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required],
      tipoIdentificacion: ['', Validators.required],
      numeroIdentificacion: ['', Validators.required],
      profesion: ['', Validators.required],
      cargo: ['', Validators.required],
      dependencia: ['', Validators.required],
      pais: ['', Validators.required],
      departamento: ['', Validators.required],
      ciudad: ['', Validators.required]
    });
    this.investigadores.push(investigador);
  }

  removeInvestigador(index: number): void {
    this.investigadores.removeAt(index);
  }

  addEstudiante(): void {
    const estudiante = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required],
      tipoIdentificacion: ['', Validators.required],
      numeroIdentificacion: ['', Validators.required],
      programa: ['', Validators.required],
      facultad: ['', Validators.required],
      semestre: ['', Validators.required]
    });
    this.estudiantes.push(estudiante);
  }

  removeEstudiante(index: number): void {
    this.estudiantes.removeAt(index);
  }

  addLugarEjecucion(): void {
    const lugar = this.fb.group({
      pais: ['', Validators.required],
      departamento: ['', Validators.required],
      ciudad: ['', Validators.required],
      direccion: ['', Validators.required]
    });
    this.lugaresEjecucion.push(lugar);
  }

  removeLugarEjecucion(index: number): void {
    this.lugaresEjecucion.removeAt(index);
  }

  addResultadoEsperado(): void {
    const resultado = this.fb.group({
      descripcion: ['', Validators.required],
      tipo: ['', Validators.required],
      fechaEstimada: ['', Validators.required]
    });
    this.resultadosEsperados.push(resultado);
  }

  removeResultadoEsperado(index: number): void {
    this.resultadosEsperados.removeAt(index);
  }

  addPresupuesto(): void {
    const presupuesto = this.fb.group({
      concepto: ['', Validators.required],
      valor: ['', [Validators.required, ProyectoValidators.positiveNumber()]],
      justificacion: ['', Validators.required]
    });
    this.presupuestos.push(presupuesto);
  }

  removePresupuesto(index: number): void {
    this.presupuestos.removeAt(index);
  }

  addImpacto(): void {
    const impacto = this.fb.group({
      tipo: ['', Validators.required],
      descripcion: ['', Validators.required],
      indicador: ['', Validators.required],
      valorEsperado: ['', Validators.required]
    });
    this.impactos.push(impacto);
  }

  removeImpacto(index: number): void {
    this.impactos.removeAt(index);
  }

  addActividad(): void {
    const actividad = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      fechaInicio: ['', Validators.required],
      fechaFin: ['', Validators.required],
      responsable: ['', Validators.required],
      producto: ['', Validators.required]
    });
    this.actividades.push(actividad);
  }

  removeActividad(index: number): void {
    this.actividades.removeAt(index);
  }

  // Navigation methods
  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  nextStep(): void {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
