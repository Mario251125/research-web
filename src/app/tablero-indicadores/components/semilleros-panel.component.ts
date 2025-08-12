import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PieChartComponent } from './chart.component';

interface Seedbed {
  faculty: string;
  campus: string;
  program: string;
  totalSeedbeds: number;
  totalParticipants: number;
  totalProjects: number;
  totalProducts: number;
  productsByTypology: { [typology: string]: number };
  totalBudget: number;
  participantProducts: number;
  participantProductTypes: { [typology: string]: number };
  participantEducationLevel: { [level: string]: number };
  nationalParticipants: number;
  internationalParticipants: number;
}

@Component({
  selector: 'app-semilleros-panel',
  templateUrl: './semilleros-panel.component.html',
  styleUrls: ['./semilleros-panel.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, PieChartComponent]
})
export class SemillerosPanelComponent {
  seedbeds: Seedbed[] = [
    {
      faculty: 'Ciencias',
      campus: 'Bogotá',
      program: 'Biología',
      totalSeedbeds: 10,
      totalParticipants: 50,
      totalProjects: 8,
      totalProducts: 20,
      productsByTypology: { 'Artículo': 10, 'Libro': 5, 'Capítulo': 5 },
      totalBudget: 50000,
      participantProducts: 15,
      participantProductTypes: { 'Artículo': 8, 'Libro': 4, 'Capítulo': 3 },
      participantEducationLevel: { 'Pregrado': 20, 'Maestría': 20, 'Doctorado': 10 },
      nationalParticipants: 40,
      internationalParticipants: 10
    },
    {
      faculty: 'Ingeniería',
      campus: 'Cali',
      program: 'Sistemas',
      totalSeedbeds: 8,
      totalParticipants: 40,
      totalProjects: 6,
      totalProducts: 15,
      productsByTypology: { 'Artículo': 7, 'Libro': 3, 'Capítulo': 5 },
      totalBudget: 40000,
      participantProducts: 12,
      participantProductTypes: { 'Artículo': 6, 'Libro': 3, 'Capítulo': 3 },
      participantEducationLevel: { 'Pregrado': 15, 'Maestría': 15, 'Doctorado': 10 },
      nationalParticipants: 35,
      internationalParticipants: 5
    }
  ];

  faculties: string[] = [];
  campuses: string[] = [];
  programs: string[] = [];

  selectedFaculty: string = '';
  selectedCampus: string = '';
  selectedProgram: string = '';

  filteredSeedbeds: Seedbed[] = [];
  
  chartLabels: string[] = ['Nacionales', 'Internacionales'];
  chartData: number[] = [0, 0];
  chartTitle: string = 'Distribución de Participantes por Nacionalidad';

  constructor() {
    this.faculties = [...new Set(this.seedbeds.map(s => s.faculty))];
    this.campuses = [...new Set(this.seedbeds.map(s => s.campus))];
    this.programs = [...new Set(this.seedbeds.map(s => s.program))];
    this.filteredSeedbeds = this.seedbeds;
    this.updateChartData();
  }

  applyFilters(): void {
    this.filteredSeedbeds = this.seedbeds.filter(s => {
      return (this.selectedFaculty === '' || s.faculty === this.selectedFaculty) &&
             (this.selectedCampus === '' || s.campus === this.selectedCampus) &&
             (this.selectedProgram === '' || s.program === this.selectedProgram);
    });
    this.updateChartData();
  }

  updateChartData(): void {
    const totalNational = this.filteredSeedbeds.reduce((sum, s) => sum + s.nationalParticipants, 0);
    const totalInternational = this.filteredSeedbeds.reduce((sum, s) => sum + s.internationalParticipants, 0);
    this.chartData = [totalNational, totalInternational];
  }

  getProductTypologies(): string[] {
    const typologies = new Set<string>();
    this.filteredSeedbeds.forEach(s => {
      Object.keys(s.productsByTypology).forEach(t => typologies.add(t));
    });
    return Array.from(typologies);
  }

  getProductCount(typology: string): number {
    return this.filteredSeedbeds.reduce((sum, s) => sum + (s.productsByTypology[typology] || 0), 0);
  }

  getParticipantProductTypologies(): string[] {
    const typologies = new Set<string>();
    this.filteredSeedbeds.forEach(s => {
      Object.keys(s.participantProductTypes).forEach(t => typologies.add(t));
    });
    return Array.from(typologies);
  }

  getParticipantProductCount(typology: string): number {
    return this.filteredSeedbeds.reduce((sum, s) => sum + (s.participantProductTypes[typology] || 0), 0);
  }

  getParticipantEducationLevels(): string[] {
    const levels = new Set<string>();
    this.filteredSeedbeds.forEach(s => {
      Object.keys(s.participantEducationLevel).forEach(l => levels.add(l));
    });
    return Array.from(levels);
  }

  getParticipantEducationCount(level: string): number {
    return this.filteredSeedbeds.reduce((sum, s) => sum + (s.participantEducationLevel[level] || 0), 0);
  }

  getTotalNationalParticipants(): number {
    return this.filteredSeedbeds.reduce((sum, s) => sum + s.nationalParticipants, 0);
  }

  getTotalInternationalParticipants(): number {
    return this.filteredSeedbeds.reduce((sum, s) => sum + s.internationalParticipants, 0);
  }
}
