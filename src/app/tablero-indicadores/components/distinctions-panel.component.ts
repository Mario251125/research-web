import { Component, ChangeDetectorRef, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PieChartComponent } from './chart.component';
import { ResearchIndicatorsService } from '../services/research-indicators.service';
import { Distinction, FacultySummary, CampusSummary, ProgramSummary } from '../models/research-dashboard.model';

interface TabData {
  label: string;
  chartLabels: string[];
  chartData: number[];
  chartTitle: string;
  tableHeaders: string[];
  tableData: any[];
}

@Component({
  selector: 'app-distinctions-panel',
  templateUrl: './distinctions-panel.component.html',
  styleUrls: ['./distinctions-panel.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, PieChartComponent]
})
export class DistinctionsPanelComponent implements OnInit {
  distinctions: Distinction[] = [];

  @Input() facultySummary: FacultySummary[] = [];
  @Input() campusSummary: CampusSummary[] = [];
  @Input() programSummary: ProgramSummary[] = [];

  faculties: number[] = [];
  campuses: number[] = [];
  programs: number[] = [];

  selectedFaculty: number | '' = '';
  selectedCampus: number | '' = '';
  selectedProgram: number | '' = '';
  selectedExtensionType: string = '';

  activeTab: string = 'faculty';
  
  tabs = [
    { id: 'faculty', label: 'Por Facultad' },
    { id: 'campus', label: 'Por Sede' },
    { id: 'program', label: 'Por Programa' },
    { id: 'type', label: 'Por Tipo' },
    { id: 'extensionType', label: 'Por Tipología de Extensión' }
  ];

  filteredDistinctions: Distinction[] = [];
  
  // Tab-specific data
  facultyData: TabData = {
    label: 'Por Facultad',
    chartLabels: [],
    chartData: [],
    chartTitle: 'Distinciones por Facultad',
    tableHeaders: ['Facultad', 'Total Docentes', 'Total Estudiantes', 'Total Distinciones'],
    tableData: []
  };

  campusData: TabData = {
    label: 'Por Sede',
    chartLabels: [],
    chartData: [],
    chartTitle: 'Distinciones por Sede',
    tableHeaders: ['Sede', 'Total Docentes', 'Total Estudiantes', 'Total Distinciones'],
    tableData: []
  };

  programData: TabData = {
    label: 'Por Programa',
    chartLabels: [],
    chartData: [],
    chartTitle: 'Distinciones por Programa',
    tableHeaders: ['Programa', 'Total Docentes', 'Total Estudiantes', 'Total Distinciones'],
    tableData: []
  };

  typeData: TabData = {
    label: 'Por Tipo',
    chartLabels: ['Docentes Reconocidos', 'Estudiantes Reconocidos'],
    chartData: [0, 0],
    chartTitle: 'Distinciones por Tipo',
    tableHeaders: ['Tipo', 'Total Reconocidos'],
    tableData: []
  };

  extensionTypeData: TabData = {
    label: 'Por Tipología de Extensión',
    chartLabels: [],
    chartData: [],
    chartTitle: 'Distinciones por Tipología de Extensión',
    tableHeaders: ['Tipología de Extensión', 'Total Distinciones'],
    tableData: []
  };

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadDistinctions();
  }

  loadDistinctions(): void {
    // This component no longer loads distinctions directly
    // It expects distinctions to be passed in or loaded externally
  }

  switchTab(tabId: string): void {
    this.activeTab = tabId;
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredDistinctions = this.distinctions.filter(d => {
      return (this.selectedFaculty === '' || d.facultyId === this.selectedFaculty) &&
             (this.selectedCampus === '' || d.campusId === this.selectedCampus) &&
             (this.selectedProgram === '' || d.programId === this.selectedProgram) &&
             (this.selectedExtensionType === '' || d.extensionType === this.selectedExtensionType);
    });
    this.updateAllTabData();
    this.cdr.detectChanges();
  }

  updateAllTabData(): void {
    this.updateFacultyData();
    this.updateCampusData();
    this.updateProgramData();
    this.updateTypeData();
    this.updateExtensionTypeData();
  }

  updateFacultyData(): void {
    const facultyStats = this.aggregateByField('facultyId');
    this.facultyData.chartLabels = Object.keys(facultyStats);
    this.facultyData.chartData = Object.values(facultyStats).map(stats => stats.total);
    this.facultyData.tableData = Object.entries(facultyStats).map(([faculty, stats]) => ({
      faculty,
      teachers: stats.teachers,
      students: stats.students,
      total: stats.total
    }));
  }

  updateCampusData(): void {
    const campusStats = this.aggregateByField('campusId');
    this.campusData.chartLabels = Object.keys(campusStats);
    this.campusData.chartData = Object.values(campusStats).map(stats => stats.total);
    this.campusData.tableData = Object.entries(campusStats).map(([campus, stats]) => ({
      campus,
      teachers: stats.teachers,
      students: stats.students,
      total: stats.total
    }));
  }

  updateProgramData(): void {
    const programStats = this.aggregateByField('programId');
    this.programData.chartLabels = Object.keys(programStats);
    this.programData.chartData = Object.values(programStats).map(stats => stats.total);
    this.programData.tableData = Object.entries(programStats).map(([program, stats]) => ({
      program,
      teachers: stats.teachers,
      students: stats.students,
      total: stats.total
    }));
  }

  updateTypeData(): void {
    const totalTeachers = this.filteredDistinctions.filter(d => d.type === 'teacher').length;
    const totalStudents = this.filteredDistinctions.filter(d => d.type === 'student').length;
    
    this.typeData.chartData = [totalTeachers, totalStudents];
    this.typeData.tableData = [
      { type: 'Docentes Reconocidos', total: totalTeachers },
      { type: 'Estudiantes Reconocidos', total: totalStudents }
    ];
  }

  aggregateByField(field: keyof Distinction): { [key: string]: { teachers: number; students: number; total: number } } {
    const stats: { [key: string]: { teachers: number; students: number; total: number } } = {};
    
    this.filteredDistinctions.forEach(d => {
      const key = d[field] as string;
      if (!stats[key]) {
        stats[key] = { teachers: 0, students: 0, total: 0 };
      }
      if (d.type === 'teacher') {
        stats[key].teachers += 1;
      } else if (d.type === 'student') {
        stats[key].students += 1;
      }
      stats[key].total += 1;
    });
    
    return stats;
  }

  getCurrentTabData(): TabData {
    switch (this.activeTab) {
      case 'faculty': return this.facultyData;
      case 'campus': return this.campusData;
      case 'program': return this.programData;
      case 'type': return this.typeData;
      case 'extensionType': return this.extensionTypeData;
      default: return this.facultyData;
    }
  }

  updateExtensionTypeData(): void {
    const extensionStats: { [key: string]: number } = {};
    this.filteredDistinctions.forEach(d => {
      const key = d.extensionType || 'Sin Tipología';
      if (!extensionStats[key]) {
        extensionStats[key] = 0;
      }
      extensionStats[key] += 1;
    });
    this.extensionTypeData.chartLabels = Object.keys(extensionStats);
    this.extensionTypeData.chartData = Object.values(extensionStats);
    this.extensionTypeData.tableData = Object.entries(extensionStats).map(([extensionType, total]) => ({
      extensionType,
      total
    }));
  }
}
