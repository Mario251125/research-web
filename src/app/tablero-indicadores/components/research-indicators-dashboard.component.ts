import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ResearchIndicatorsService } from '../services/research-indicators.service';
import { ResearchDashboardData } from '../models/research-dashboard.model';
import { DistinctionsPanelComponent } from './distinctions-panel.component';

@Component({
  selector: 'app-research-indicators-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, DistinctionsPanelComponent],
  templateUrl: './research-indicators-dashboard.component.html',
  styleUrls: ['./research-indicators-dashboard.component.css']
})
export class ResearchIndicatorsDashboardComponent implements OnInit {
  dashboardData: ResearchDashboardData = {
    totalDistinctions: 0,
    totalSeedbeds: 0,
    totalResearchGroups: 0,
    totalProjects: 0,
    totalProducts: 0,
    facultySummary: [],
    campusSummary: [],
    programSummary: []
  };

  loading = true;
  selectedFilter = 'all';
  dateRange = {
    start: '',
    end: ''
  };

  constructor(private researchService: ResearchIndicatorsService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;
    this.researchService.getDashboardData().subscribe({
      next: (data) => {
        this.dashboardData = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading dashboard data:', error);
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    this.loadDashboardData();
  }

  exportData(format: string): void {
    this.researchService.exportData(format, this.selectedFilter, this.dateRange);
  }
}
