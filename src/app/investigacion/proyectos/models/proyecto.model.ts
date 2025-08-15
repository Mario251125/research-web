export interface InvestigadorPrincipal {
  nombresApellidos: string;
  nroIdentificacion: string;
  correoElectronico: string;
}

export interface EquipoInvestigacion {
  nombre: string;
  rol: string;
  institucion: string;
}

export interface Producto {
  tipo: string;
  titulo: string;
  estado: string;
  fecha: string;
}

export interface Proyecto {
  id: number;
  codigo: string;
  titulo: string;
  tipoInvestigacion: string;
  lineaInvestigacion: string;
  estado: string;
  presupuesto: number;
  fechaInicio: string;
  fechaFin: string;
  sede: string;
  facultad: string;
  programa: string;
  grupoInvestigacion: string;
  alcanceGeografico: string;
  areaConocimiento: string;
  caracteristicas: string;
  resumen: string;
  objetivoGeneral: string;
  objetivosEspecificos: string[];
  metodologia: string;
  poblacionObjetivo: string;
  palabrasClave: string[];
  impactoEsperado: string;
  investigadorPrincipal: InvestigadorPrincipal;
  equipoInvestigacion: EquipoInvestigacion[];
  fuentesFinanciacion: string[];
  avance: number;
  productos: Producto[];
  paginaWeb?: string;
  anoProbableInicio?: string;
  convocatoria?: string;
  anoConvocatoria?: number;
  duracionPrevista?: string;
  duracionMasProrroga?: string;
  codigoExterno?: string;
  formacionInvestigativa?: string;
  interdisciplina?: string;
  intergrupos?: string;
  tesisDoctoralOTrabajoMaestria?: string;
  rolFusm?: string;
  centroCosto?: string;
  potencialDesarrolloTecnologico?: string;
  observaciones?: string;
}

export interface ProyectoResponse {
  data: Proyecto[];
  total: number;
  page?: number;
  limit?: number;
  totalPages?: number;
}
