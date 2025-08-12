export interface Distinction {
  id?: number;
  title: string;
  description?: string;
  recipientType: 'docente' | 'estudiante';
  recipientName: string;
  recipientId: string;
  facultyId: number;
  campusId: number;
  programId?: number;
  awardingEntity: string;
  dateAwarded: Date;
  category: string;
  level: 'institucional' | 'nacional' | 'internacional';
  status: 'activo' | 'inactivo';
  extensionType?: 'servicios-comunidad' | 'asesorias-consultorias' | 'capacitacion-formacion' | 'proyectos-extension' | 'eventos-academicos' | 'publicaciones-divulgativas' | 'otras-actividades';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface DistinctionSummary {
  facultyName: string;
  campusName: string;
  programName?: string;
  totalDistinctions: number;
  byRecipientType: {
    docentes: number;
    estudiantes: number;
  };
  byLevel: {
    institucional: number;
    nacional: number;
    internacional: number;
  };
}
