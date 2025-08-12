import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PieChartComponent } from './chart.component';

@Component({
  selector: 'app-products-panel',
  standalone: true,
  imports: [CommonModule, FormsModule, PieChartComponent],
  templateUrl: './products-panel.component.html',
  styleUrls: ['./products-panel.component.css']
})
export class ProductsPanelComponent implements OnInit {
  productTypes = ['Artículo', 'Libro', 'Capítulo de libro', 'Ponencia', 'Informe técnico'];
  
  productsByInstitution = [
    { type: 'Artículo', count: 120 },
    { type: 'Libro', count: 45 },
    { type: 'Capítulo de libro', count: 30 },
    { type: 'Ponencia', count: 25 },
    { type: 'Informe técnico', count: 15 }
  ];

  productsByFaculty = [
    { faculty: 'Ingeniería', type: 'Artículo', count: 40 },
    { faculty: 'Ingeniería', type: 'Libro', count: 10 },
    { faculty: 'Ciencias Sociales', type: 'Artículo', count: 30 },
    { faculty: 'Ciencias Sociales', type: 'Ponencia', count: 15 },
    // Add more mock data as needed
  ];

  faculties = ['Ingeniería', 'Ciencias Sociales', 'Ciencias de la Salud', 'Administrativas'];
  campuses = ['Bogotá', 'Medellín', 'Cali'];
  programs = ['Programa 1', 'Programa 2', 'Programa 3'];

  selectedFaculty = '';
  selectedCampus = '';
  selectedProgram = '';

  filteredProductsByFaculty = this.productsByFaculty;

  chartLabels: string[] = [];
  chartData: number[] = [];
  chartTitle: string = 'Distribución de Productos por Tipo';

  loading = false;

  constructor() {}

  ngOnInit(): void {
    this.loadProductData();
    this.updateChartData();
  }

  loadProductData(): void {
    // For now, using mock data
    this.filteredProductsByFaculty = this.productsByFaculty;
    this.loading = false;
  }

  applyFilters(): void {
    this.filteredProductsByFaculty = this.productsByFaculty.filter(p => {
      return (this.selectedFaculty === '' || p.faculty === this.selectedFaculty);
      // Extend filtering by campus and program if data available
    });
    this.updateChartData();
  }

  updateChartData(): void {
    this.chartLabels = this.productsByInstitution.map(p => p.type);
    this.chartData = this.productsByInstitution.map(p => p.count);
  }

  getProductCount(type: string): number {
    const product = this.productsByInstitution.find(p => p.type === type);
    return product ? product.count : 0;
  }
}
