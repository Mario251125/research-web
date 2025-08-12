export interface ResearchIndicator {
  id?: number;
  name: string;
  code: string;
  description: string;
  category: IndicatorCategory;
  calculationFormula?: string;
  dataSource: string;
  frequency: 'diario' | 'semanal' | 'mensual' | 'trimestral' | 'semestral' | 'anual';
  unit: string;
  targetValue?: number;
  currentValue: number;
  trend: 'ascendente' | 'estable' | 'descendente';
  status: 'activo' | 'inactivo';
  facultyId?: number;
  campusId?: number;
  programId?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IndicatorCategory {
  id: number;
  name: string;
  description: string;
  parentCategory?: string;
}

export interface IndicatorValue {
  id?: number;
  indicatorId: number;
  value: number;
  date: Date;
  facultyId?: number;
  campusId?: number;
  programId?: number;
  notes?: string;
}

export interface DashboardFilter {
  facultyId?: number;
  campusId?: number;
  programId?: number;
  startDate?: Date;
  endDate?: Date;
  category?: string;
  status?: string;
}

export interface DashboardData {
  distinctions: any[];
  seedbeds: any[];
  groups: any[];
  projects: any[];
  products: any[];
  indicators: IndicatorValue[];
}

export interface SeedbedSummary {
  facultyName: string;
  campusName: string;
  programName?: string;
  totalSeedbeds: number;
  totalParticipants: number;
  totalProjects: number;
  totalProducts: number;
  budget: number;
  byLevel: Record<string, number>;
}

export interface GroupSummary {
  facultyName: string;
  campusName: string;
  programName?: string;
  totalGroups: number;
  totalResearchers: number;
  classification: Record<string, number>;
  totalProjects: number;
  totalProducts: number;
}

export interface ProjectSummary {
  facultyName: string;
  campusName: string;
  programName?: string;
  totalProjects: number;
  byStatus: Record<string, number>;
  totalBudget: number;
  averageProgress: number;
  byYear: Record<number, number>;
}
