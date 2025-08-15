// Model interfaces for project registration

export interface Investigador {
  id?: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  tipoIdentificacion: string;
  numeroIdentificacion: string;
  profesion: string;
  cargo: string;
  dependencia: string;
  pais: string;
  departamento: string;
  ciudad: string;
}

export interface Estudiante {
  id?: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  tipoIdentificacion: string;
  numeroIdentificacion: string;
  programa: string;
  facultad: string;
  semestre: string;
}

export interface LugarEjecucion {
  id?: number;
  pais: string;
  departamento: string;
  ciudad: string;
  direccion: string;
}

export interface ResultadoEsperado {
  id?: number;
  descripcion: string;
  tipo: string;
  fechaEstimada: string;
}

export interface Presupuesto {
  id?: number;
  concepto: string;
  valor: number;
  justificacion: string;
}

export interface Impacto {
  id?: number;
  tipo: string;
  descripcion: string;
  indicador: string;
  valorEsperado: string;
}

export interface Actividad {
  id?: number;
  nombre: string;
  descripcion: string;
  fechaInicio: string;
  fechaFin: string;
  responsable: string;
  producto: string;
}

export interface Proyecto {
  id?: number;
  titulo: string;
  resumen: string;
  objetivoGeneral: string;
  objetivosEspecificos: string[];
  metodologia: string;
  duracion: number;
  fechaInicio: string;
  fechaFin: string;
  presupuestoTotal: number;
  convocatoriaId: number;
  tipoProyecto: string;
  areaConocimiento: string;
  lineaInvestigacion: string;
  palabrasClave: string[];
  investigadores: Investigador[];
  estudiantes: Estudiante[];
  lugaresEjecucion: LugarEjecucion[];
  resultadosEsperados: ResultadoEsperado[];
  presupuestos: Presupuesto[];
  impactos: Impacto[];
  actividades: Actividad[];
  archivos: File[];
  
  // Additional properties used in the form
  ubicacion?: {
    pais: string;
    departamento: string;
    ciudad: string;
  };
  institucion?: {
    facultad: string;
    programa: string;
  };
  urls?: {
    repositorio?: string;
    video?: string;
  };
  equipoInvestigador?: any[];
  investigadorPrincipal?: any;
}

export interface Convocatoria {
  id: number;
  nombre: string;
  fechaInicio: string;
  fechaFin: string;
  estado: string;
}

export interface DropdownOption {
  value: string;
  label: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
