export interface ResearchProduct {
  id?: number;
  title: string;
  type: ProductType;
  typology: MincienciasTypology;
  authors: string[];
  projectId?: number;
  seedbedId?: number;
  researchGroupId?: number;
  facultyId: number;
  campusId: number;
  programId?: number;
  publicationDate: Date;
  journal?: string;
  doi?: string;
  url?: string;
  impactFactor?: number;
  quartile?: string;
  citations?: number;
  status: 'publicado' | 'en-revision' | 'aceptado' | 'enviado';
  keywords: string[];
  abstract?: string;
  fileUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProductType {
  id: number;
  name: string;
  category: string;
  mincienciasCode: string;
}

export interface MincienciasTypology {
  id: number;
  code: string;
  name: string;
  category: string;
  description?: string;
}

export interface ProductSummary {
  facultyName: string;
  campusName: string;
  programName?: string;
  totalProducts: number;
  byType: Record<string, number>;
  byTypology: Record<string, number>;
  byYear: Record<number, number>;
  impactMetrics: {
    totalCitations: number;
    averageImpactFactor: number;
    hIndex?: number;
  };
}
