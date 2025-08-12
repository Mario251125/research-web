export interface ResearchDashboardData {
  totalDistinctions: number;
  totalSeedbeds: number;
  totalResearchGroups: number;
  totalProjects: number;
  totalProducts: number;
  facultySummary: FacultySummary[];
  campusSummary: CampusSummary[];
  programSummary: ProgramSummary[];
}

export interface FacultySummary {
  facultyId: number;
  facultyName: string;
  distinctions: number;
  seedbeds: number;
  researchGroups: number;
  projects: number;
  products: number;
}

export interface CampusSummary {
  campusId: number;
  campusName: string;
  distinctions: number;
  seedbeds: number;
  researchGroups: number;
  projects: number;
  products: number;
}

export interface ProgramSummary {
  programId: number;
  programName: string;
  distinctions: number;
  seedbeds: number;
  researchGroups: number;
  projects: number;
  products: number;
}

export interface Distinction {
  id?: number;
  title: string;
  type: 'teacher' | 'student';
  recipientName: string;
  facultyId: number;
  campusId: number;
  programId: number;
  dateAwarded: string;
  description: string;
  category: string;
  extensionType?: 'servicios-comunidad' | 'asesorias-consultorias' | 'capacitacion-formacion' | 'proyectos-extension' | 'eventos-academicos' | 'publicaciones-divulgativas' | 'otras-actividades';
}

export interface ResearchSeedbed {
  id?: number;
  name: string;
  code: string;
  facultyId: number;
  campusId: number;
  programId: number;
  coordinator: string;
  participants: SeedbedParticipant[];
  projects: number;
  products: number;
  budget: number;
  status: 'active' | 'inactive';
}

export interface SeedbedParticipant {
  id: number;
  name: string;
  email: string;
  role: string;
  nationality: string;
  educationLevel: string;
}

export interface ResearchGroup {
  id?: number;
  name: string;
  code: string;
  facultyId: number;
  campusId: number;
  programId: number;
  classification: string;
  leader: string;
  members: number;
  projects: number;
  products: number;
  mincienciasCategory: string;
}

export interface ResearchProject {
  id?: number;
  title: string;
  code: string;
  facultyId: number;
  campusId: number;
  programId: number;
  principalInvestigator: string;
  status: 'in-process' | 'in-execution' | 'closed';
  budget: number;
  progress: number;
  startDate: string;
  endDate: string;
  seedbedId?: number;
  researchGroupId?: number;
}

export interface ResearchProduct {
  id?: number;
  title: string;
  type: string;
  mincienciasCategory: string;
  authors: string[];
  facultyId: number;
  campusId: number;
  programId: number;
  projectId?: number;
  seedbedId?: number;
  researchGroupId?: number;
  publicationDate: string;
  doi?: string;
  url?: string;
}
