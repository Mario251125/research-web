import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PieChartComponent } from './chart.component';

interface ResearchGroup {
  faculty: string;
  campus: string;
  program: string;
  classificationByMinciencias: string;
  totalGroups: number;
  totalRecognizedGroups: number;
  totalResearchers: number;
  productsByTypology: { [typology: string]: number };
  participantProductsByTypology: { [typology: string]: number };
}

@Component({
  selector: 'app-grupos-investigacion-panel',
  templateUrl: './grupos-investigacion-panel.component.html',
  styleUrls: ['./grupos-investigacion-panel.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, PieChartComponent]
})
export class GruposInvestigacionPanelComponent {
  researchGroups: ResearchGroup[] = [
    {
      faculty: 'Ciencias',
      campus: 'Bogotá',
      program: 'Biología',
      classificationByMinciencias: 'A1',
      totalGroups: 5,
      totalRecognizedGroups: 4,
      totalResearchers: 20,
      productsByTypology: { 'Artículo': 15, 'Libro': 5 },
      participantProductsByTypology: { 'Artículo': 10, 'Libro': 3 }
    },
    {
      faculty: 'Ingeniería',
      campus: 'Cali',
      program: 'Sistemas',
      classificationByMinciencias: 'B',
      totalGroups: 3,
      totalRecognizedGroups: 3,
      totalResearchers: 15,
      productsByTypology: { 'Artículo': 10, 'Libro': 2 },
      participantProductsByTypology: { 'Artículo': 8, 'Libro': 1 }
    }
  ];

  faculties: string[] = [];
  campuses: string[] = [];
  programs: string[] = [];

  selectedFaculty: string = '';
  selectedCampus: string = '';
  selectedProgram: string = '';

  filteredResearchGroups: ResearchGroup[] = [];
  
  chartLabels: string[] = ['Grupos Reconocidos', 'Grupos No Reconocidos'];
  chartData: number[] = [0, 0];
  chartTitle: string = 'Distribución de Grupos de Investigación';

  constructor() {
    this.faculties = [...new Set(this.researchGroups.map(r => r.faculty))];
    this.campuses = [...new Set(this.researchGroups.map(r => r.campus))];
    this.programs = [...new Set(this.researchGroups.map(r => r.program))];
    this.filteredResearchGroups = this.researchGroups;
    this.updateChartData();
  }

  applyFilters(): void {
    this.filteredResearchGroups = this.researchGroups.filter(r => {
      return (this.selectedFaculty === '' || r.faculty === this.selectedFaculty) &&
             (this.selectedCampus === '' || r.campus === this.selectedCampus) &&
             (this.selectedProgram === '' || r.program === this.selectedProgram);
    });
    this.updateChartData();
  }

  updateChartData(): void {
    const totalRecognized = this.filteredResearchGroups.reduce((sum, r) => sum + r.totalRecognizedGroups, 0);
    const totalNotRecognized = this.filteredResearchGroups.reduce((sum, r) => sum + (r.totalGroups - r.totalRecognizedGroups), 0);
    this.chartData = [totalRecognized, totalNotRecognized];
  }

  getProductTypologies(): string[] {
    const typologies = new Set<string>();
    this.filteredResearchGroups.forEach(r => {
      Object.keys(r.productsByTypology).forEach(t => typologies.add(t));
    });
    return Array.from(typologies);
  }

  getProductCount(typology: string): number {
    return this.filteredResearchGroups.reduce((sum, r) => sum + (r.productsByTypology[typology] || 0), 0);
  }

  getParticipantProductTypologies(): string[] {
    const typologies = new Set<string>();
    this.filteredResearchGroups.forEach(r => {
      Object.keys(r.participantProductsByTypology).forEach(t => typologies.add(t));
    });
    return Array.from(typologies);
  }

  getParticipantProductCount(typology: string): number {
    return this.filteredResearchGroups.reduce((sum, r) => sum + (r.participantProductsByTypology[typology] || 0), 0);
  }
}
