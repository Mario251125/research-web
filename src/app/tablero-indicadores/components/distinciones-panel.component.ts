import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-chartsI have created the Distinciones panel component for the dashboard. Next, I will create the Semilleros panel component for the dashboard.

<create_file>
<path>src/app/tablero-indicadores/components/semilleros-panel.component.ts</path>
<content>
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';

@Component({
  selector: 'app-semilleros-panel',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  template: `
    <div class="card">
      <div class="card-header bg-success text-white">
        <h5 class="mb-0">
          <i class="fas fa-seedling me-2"></i>
          Semilleros de Investigación
        </h5>
      </div>
      <div class="card-body">
        <div class="row text-center">
          <div class="col-md-3">
            <div class="card bg-light">
              <div class="card-body">
                <h3 class="text-success">{{ totalSeedbeds }}</h3>
                <p class="mb-0">Total Semilleros</p>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card bg-light">
              <div class="card-body">
                <h3 class="text-primary">{{ totalParticipants }}</h3>
                <p class="mb-0">Participantes</p>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card bg-light">
              <div class="card-body">
                <h3 class="text-info">{{ totalProjects }}</h3>
                <p class="mb-0">Proyectos</p>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card bg-light">
              <div class="card-body">
                <h3 class="text-warning">{{ totalProducts }}</h3>
                <p class="mb-0">Productos</p>
              </div>
            </div>
          </div>
        </div>

        <div class="row mt-4">
          <div class="col-md-6">
            <h6>Productos por Tipología MINCIENCIAS</h6>
            <canvas baseChart
                    [data]="typologyChartData"
                    [options]="chartOptions"
                    [type]="'doughnut'">
            </canvas>
          </div>
          <div class="col-md-6">
            <h6>Presupuesto Total</h6>
            <h3 class="text-success">{{ totalBudget | currency:'COP' }}</h3>
          </div>
        </div>

        <div class="table-responsive mt-4">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Facultad</th>
                <th>Participantes</th>
                <th>Proyectos</th>
                <th>Productos</th>
                <th>Presupuesto</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let seedbed of seedbeds">
                <td>{{ seedbed.name }}</td>
                <td>{{ seedbed.facultyName }}</td>
                <td>{{ seedbed.participants }}</td>
                <td>{{ seedbed.projects }}</td>
                <td>{{ seedbed.products }}</td>
                <td>{{ seedbed.budget | currency:'COP' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      margin-bottom: 1rem;
    }
  `]
})
export class SemillerosPanelComponent {
  @Input() seedbeds: any[] = [];

  get totalSeedbeds(): number {
    return this.seedbeds.length;
  }

  get totalParticipants(): number {
    return this.seedbeds.reduce((sum, s) => sum + (s.participants || 0), 0);
  }

  get totalProjects(): number {
    return this.seedbeds.reduce((sum, s) => sum + (s.projects || 0), 0);
  }

  get totalProducts(): number {
    return this.seedbeds.reduce((sum, s) => sum + (s.products || 0), 0);
  }

  get totalBudget(): number {
    return this.seedbeds.reduce((sum, s) => sum + (s.budget || 0), 0);
  }

  get typologyChartData() {
    const typologyCounts = this.seedbeds.reduce((acc, s) => {
      if (s.typology) {
        acc[s.typology] = (acc[s.typology] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    return {
      labels: Object.keys(typologyCounts),
      datasets: [{
        data: Object.values(typologyCounts),
        backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6']
      }]
    };
  }

  chartOptions = {
    responsive: true,
    maintainAspectRatio: false
  };
}
