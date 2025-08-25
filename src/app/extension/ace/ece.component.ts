import { Component, computed, signal, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatBadgeModule } from '@angular/material/badge';

type Participante = { perfil: string | null; programaEstudio: string | null; usuario: string | null; };

type Estrategia = {
  nombre: string;
  descripcion: string;
  numeroParticipantes: number | null;
  evidencias: string[];
  participantes?: Participante[];
  tipo: 'Curricular' | 'Extracurricular';
};

@Component({
  selector: 'app-ece',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTabsModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatExpansionModule,
    MatDividerModule,
    MatTooltipModule,
    MatBadgeModule
  ],
  templateUrl: './ece.component.html',
  styleUrls: ['./ece.component.css']
})
export class EceComponent {
  activeTab = signal<'curriculares' | 'extracurriculares' | 'listado'>('curriculares');

  facultades = ['Ingenierías', 'Ciencias de la Salud', 'Derecho', 'Administración', 'Ciencias Sociales'];
  programas = ['Ingeniería de Sistemas', 'Derecho', 'Administración de Empresas', 'Enfermería', 'Psicología'];
  sedes = ['Bogotá', 'Pasto - Valle de Atriz', 'Pasto - Mijita', 'Cali', 'Medellín'];
  perfilesParticipantes = ['Estudiantes', 'Egresados', 'Administrativos', 'Docentes', 'Externos'];
  unidadesOrganizacionales = [
    { nombre: 'Bogotá', codigo: '270958' },
    { nombre: 'Pasto', codigo: '270984' },
    { nombre: 'Cali', codigo: '270981' },
    { nombre: 'Barranquilla', codigo: '270957' },
    { nombre: 'Cartagena', codigo: '270960' },
    { nombre: 'Cúcuta', codigo: '270961' },
    { nombre: 'Ibagué', codigo: '270963' },
    { nombre: 'Ipiales', codigo: '270964' },
    { nombre: 'Sabaneta', codigo: '270983' },
    { nombre: 'Puerto Colombia', codigo: '270978' }
  ];
  semestres = this.generarSemestres();

  form = this.fb.group({
    fechaDiligenciamiento: new FormControl<Date | null>(null, { validators: [Validators.required] }),
    facultad: new FormControl<string | null>(null, { validators: [Validators.required] }),
    programa: new FormControl<string | null>(null, { validators: [Validators.required] }),
    sede: new FormControl<string | null>(null, { validators: [Validators.required] }),
    unidadOrganizacional: new FormControl<string | null>(null, { validators: [Validators.required] }),
    semestre: new FormControl<string | null>(null, { validators: [Validators.required] }),
    curriculares: this.fb.array([]),
    extracurriculares: this.fb.array([])
  });

  registrosCurriculares: Estrategia[] = [];
  registrosExtracurriculares: Estrategia[] = [];
  estrategiaSeleccionada: Estrategia | null = null;

  resumenTotalEstrategias = computed(() => this.registrosCurriculares.length + this.registrosExtracurriculares.length);
  resumenTotalParticipantes = computed(() => {
    const cur = this.registrosCurriculares.reduce((a, e) => a + (e.numeroParticipantes || 0), 0);
    const ext = this.registrosExtracurriculares.reduce((a, e) => a + (e.numeroParticipantes || 0), 0);
    return cur + ext;
  });

  get curriculares(): FormArray<FormGroup> { return this.form.get('curriculares') as FormArray<FormGroup>; }
  get extracurriculares(): FormArray<FormGroup> { return this.form.get('extracurriculares') as FormArray<FormGroup>; }
  participantes(i: number): FormArray<FormGroup> { return this.curriculares.at(i).get('participantes') as FormArray<FormGroup>; }

  constructor(private fb: FormBuilder) {
    this.agregarEstrategiaCurricular();
    this.agregarEstrategiaExtracurricular();
    this.cargarEjemplos();
  }

  private crearEstrategiaForm(incluyeParticipantes: boolean): FormGroup {
    const base = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(200)]],
      descripcion: ['', [Validators.required, Validators.maxLength(2000)]],
      numeroParticipantes: [null as number | null, [Validators.required, Validators.min(1)]],
      evidencias: [[] as string[]]
    });
    if (incluyeParticipantes) (base as any).addControl('participantes', this.fb.array([]));
    return base;
  }

  private crearParticipanteForm(): FormGroup {
    return this.fb.group({
      perfil: [null as string | null, Validators.required],
      programaEstudio: [null as string | null, Validators.required],
      usuario: [null as string | null, Validators.required]
    });
  }

  agregarEstrategiaCurricular(): void { this.curriculares.push(this.crearEstrategiaForm(true)); }
  eliminarEstrategiaCurricular(index: number): void { this.curriculares.removeAt(index); }
  agregarParticipante(indexEstrategia: number): void { this.participantes(indexEstrategia).push(this.crearParticipanteForm()); }
  eliminarParticipante(indexEstrategia: number, indexParticipante: number): void { this.participantes(indexEstrategia).removeAt(indexParticipante); }
  agregarEstrategiaExtracurricular(): void { this.extracurriculares.push(this.crearEstrategiaForm(false)); }
  eliminarEstrategiaExtracurricular(index: number): void { this.extracurriculares.removeAt(index); }

  cargarEvidencias(event: Event, grupo: FormGroup): void {
    const input = event.target as HTMLInputElement;
    const files = input.files ? Array.from(input.files).map(f => f.name) : [];
    grupo.get('evidencias')?.setValue(files);
  }

  cambiarTab(tab: 'curriculares' | 'extracurriculares' | 'listado'): void { this.activeTab.set(tab); }

  limpiar(): void {
    this.form.reset();
    this.curriculares.clear();
    this.extracurriculares.clear();
    this.agregarEstrategiaCurricular();
    this.agregarEstrategiaExtracurricular();
    this.activeTab.set('curriculares');
  }

  guardar(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const nuevasCur: Estrategia[] = this.curriculares.controls.map(g => ({
      nombre: g.get('nombre')?.value || '',
      descripcion: g.get('descripcion')?.value || '',
      numeroParticipantes: Number(g.get('numeroParticipantes')?.value) || 0,
      evidencias: (g.get('evidencias')?.value as string[]) || [],
      participantes: ((g.get('participantes') as FormArray<FormGroup>)?.controls || []).map(p => ({
        perfil: p.get('perfil')?.value || null,
        programaEstudio: p.get('programaEstudio')?.value || null,
        usuario: p.get('usuario')?.value || null
      })),
      tipo: 'Curricular'
    }));
    const nuevasExt: Estrategia[] = this.extracurriculares.controls.map(g => ({
      nombre: g.get('nombre')?.value || '',
      descripcion: g.get('descripcion')?.value || '',
      numeroParticipantes: Number(g.get('numeroParticipantes')?.value) || 0,
      evidencias: (g.get('evidencias')?.value as string[]) || [],
      tipo: 'Extracurricular'
    }));
    this.registrosCurriculares = [...nuevasCur, ...this.registrosCurriculares];
    this.registrosExtracurriculares = [...nuevasExt, ...this.registrosExtracurriculares];
    this.estrategiaSeleccionada = null;
    this.limpiar();
    this.activeTab.set('listado');
  }

  seleccionarEstrategiaListado(e: Estrategia): void { this.estrategiaSeleccionada = e.tipo === 'Curricular' ? e : null; }

  private generarSemestres(): string[] {
    const current = new Date().getFullYear();
    const years: number[] = [];
    for (let y = current - 1; y <= current + 2; y++) years.push(y);
    const lista: string[] = [];
    years.forEach(y => { lista.push(`${y}-1`); lista.push(`${y}-2`); });
    return lista;
  }

  private cargarEjemplos(): void {
    this.registrosCurriculares = [
      {
        nombre: 'Integración Proyecto de Aula con Extensión',
        descripcion: 'Articulación de contenidos con proyectos comunitarios.',
        numeroParticipantes: 35,
        evidencias: ['acta-proyecto.pdf', 'fotos-actividad.zip'],
        participantes: [
          { perfil: 'Estudiantes', programaEstudio: 'Ingeniería de Sistemas', usuario: 'est001' },
          { perfil: 'Docentes', programaEstudio: 'Ingeniería de Sistemas', usuario: 'doc004' },
          { perfil: 'Estudiantes', programaEstudio: 'Enfermería', usuario: 'est144' }
        ],
        tipo: 'Curricular'
      },
      {
        nombre: 'Semana de Innovación Social',
        descripcion: 'Desafíos de impacto con aliados.',
        numeroParticipantes: 22,
        evidencias: ['poster.pdf'],
        participantes: [
          { perfil: 'Estudiantes', programaEstudio: 'Psicología', usuario: 'psi210' }
        ],
        tipo: 'Curricular'
      },
      {
        nombre: 'Prácticas con impacto comunitario',
        descripcion: 'Prácticas académicas en territorios.',
        numeroParticipantes: 18,
        evidencias: ['listado.xlsx'],
        participantes: [],
        tipo: 'Curricular'
      }
    ];
    this.registrosExtracurriculares = [
      {
        nombre: 'Voluntariado Ambiental',
        descripcion: 'Jornadas de reforestación y cuidado del entorno.',
        numeroParticipantes: 40,
        evidencias: ['informe-voluntariado.pdf'],
        tipo: 'Extracurricular'
      },
      {
        nombre: 'Feria de Emprendimiento',
        descripcion: 'Muestra de iniciativas estudiantiles.',
        numeroParticipantes: 55,
        evidencias: ['afiche.png'],
        tipo: 'Extracurricular'
      }
    ];
  }
}



