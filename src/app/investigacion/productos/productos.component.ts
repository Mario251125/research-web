import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProyectoService } from '../proyectos/services/proyecto.service';
import { Proyecto, ProyectoResponse } from '../proyectos/models/proyecto.model';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="container mt-4">
    <h2 class="mb-3">Consulta de productos</h2>

    <!-- Filtros -->
    <div class="row g-3 mb-3">
      <div class="col-md-3">
        <label class="form-label">Sede</label>
        <select class="form-select" [(ngModel)]="filterSede" (change)="applyFilters()">
          <option value="">Todas</option>
          <option *ngFor="let s of sedes" [value]="s">{{ s }}</option>
        </select>
      </div>
      <div class="col-md-3">
        <label class="form-label">Facultad</label>
        <select class="form-select" [(ngModel)]="filterFacultad" (change)="applyFilters()">
          <option value="">Todas</option>
          <option *ngFor="let f of facultades" [value]="f">{{ f }}</option>
        </select>
      </div>
      <div class="col-md-3">
        <label class="form-label">Programa</label>
        <select class="form-select" [(ngModel)]="filterPrograma" (change)="applyFilters()">
          <option value="">Todos</option>
          <option *ngFor="let p of programas" [value]="p">{{ p }}</option>
        </select>
      </div>
      <div class="col-md-3">
        <label class="form-label">Buscar proyecto</label>
        <input type="text" class="form-control" [(ngModel)]="searchTerm" (input)="applyFilters()" placeholder="Código o título" />
      </div>
    </div>

    <!-- Seleccionar proyecto -->
    <div class="row g-3 mb-3">
      <div class="col-md-12">
        <label class="form-label">Seleccione un proyecto</label>
        <select class="form-select" [(ngModel)]="selectedProyectoId" (change)="onProyectoSelect()">
          <option value="">— Seleccione —</option>
          <option *ngFor="let p of filteredProyectos" [value]="p.id">{{ p.codigo }} — {{ p.titulo }}</option>
        </select>
      </div>
    </div>

    <!-- Tabla de productos del proyecto seleccionado -->
    <div *ngIf="selectedProyecto" class="table-responsive">
      <table class="table table-bordered table-striped align-middle" style="table-layout: fixed; width: 100%;">
        <thead class="table-dark">
          <tr>
            <th style="min-width: 160px;">Código proyecto/semillero</th>
            <th style="min-width: 180px; white-space: normal; overflow-wrap: anywhere; word-break: break-word;">Producto</th>
            <th style="min-width: 180px; white-space: normal; overflow-wrap: anywhere; word-break: break-word;">Tipo/Subtipo</th>
            <th>Título</th>
            <th>Fecha inicio</th>
            <th>Fecha terminación</th>
            <th>Contenido publicado</th>
            <th>ISBN/ISSN</th>
            <th>ISI</th>
            <th>SCOPUS</th>
            <th>Cuartil</th>
            <th>Pág. inicial</th>
            <th>Pág. final</th>
            <th>Fecha pub. memorias</th>
            <th>Editorial memorias</th>
            <th>País</th>
            <th>Anexos</th>
            <th>Valoración</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let prod of selectedProyecto.productos">
            <td>{{ selectedProyecto.codigo || '—' }}</td>
            <td>{{ prod.tipo || '—' }}</td>
            <td>{{ $any(prod).subtipo || '—' }}</td>
            <td>{{ prod.titulo || '—' }}</td>
            <td>{{ $any(prod).fechaInicio || prod.fecha || '—' }}</td>
            <td>{{ $any(prod).fechaTerminacion || '—' }}</td>
            <td>{{ $any(prod).contenidoPublicado || '—' }}</td>
            <td>{{ $any(prod).isbnIssn || '—' }}</td>
            <td>{{ $any(prod).isi || '—' }}</td>
            <td>{{ $any(prod).scopus || '—' }}</td>
            <td>{{ $any(prod).cuartil ?? '—' }}</td>
            <td>{{ $any(prod).paginaInicial ?? '—' }}</td>
            <td>{{ $any(prod).paginaFinal ?? '—' }}</td>
            <td>{{ $any(prod).fechaPublicacionMemorias || '—' }}</td>
            <td>{{ $any(prod).editorialMemorias || '—' }}</td>
            <td>{{ $any(prod).pais || '—' }}</td>
            <td>
              <ng-container *ngIf="$any(prod).anexos?.length; else noAnexos">
                <ul class="mb-0">
                  <li *ngFor="let a of $any(prod).anexos">{{ a }}</li>
                </ul>
              </ng-container>
              <ng-template #noAnexos>—</ng-template>
            </td>
            <td>{{ $any(prod).valoracionPuntos ?? '—' }}</td>
          </tr>
          <tr *ngIf="!selectedProyecto.productos || !selectedProyecto.productos.length">
            <td colspan="18" class="text-center text-muted">No hay productos para este proyecto</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div *ngIf="!selectedProyecto" class="text-muted">Seleccione un proyecto para ver sus productos.</div>
  </div>
  `
})
export class ProductosComponent implements OnInit {
  proyectos: Proyecto[] = [];
  filteredProyectos: Proyecto[] = [];
  selectedProyecto: Proyecto | null = null;
  selectedProyectoId: string | number | null = null;

  // filtros
  filterSede = '';
  filterFacultad = '';
  filterPrograma = '';
  searchTerm = '';

  // opciones (derivadas)
  sedes: string[] = [];
  facultades: string[] = [];
  programas: string[] = [];

  constructor(private proyectoService: ProyectoService) {}

  ngOnInit(): void {
    this.proyectoService.getProyectos().subscribe({
      next: (resp: ProyectoResponse) => {
        this.proyectos = resp.data || [];
        this.filteredProyectos = [...this.proyectos];
        this.rebuildOptions();
        // si no hay datos del backend, reutiliza la lista si viene vacía
        if (!this.proyectos.length) {
          this.filteredProyectos = [];
        }
      },
      error: () => {
        this.proyectos = [];
        this.filteredProyectos = [];
        this.rebuildOptions();
      }
    });
  }

  rebuildOptions(): void {
    const uniq = (arr: (string | undefined)[]) => Array.from(new Set((arr.filter(Boolean) as string[]))).sort();
    this.sedes = uniq(this.proyectos.map(p => p.sede));
    this.facultades = uniq(this.proyectos.map(p => p.facultad));
    this.programas = uniq(this.proyectos.map(p => p.programa));
  }

  applyFilters(): void {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredProyectos = this.proyectos.filter(p => {
      const sedeOk = !this.filterSede || p.sede === this.filterSede;
      const facOk = !this.filterFacultad || p.facultad === this.filterFacultad;
      const progOk = !this.filterPrograma || p.programa === this.filterPrograma;
      const termOk = !term || p.codigo?.toLowerCase().includes(term) || p.titulo?.toLowerCase().includes(term);
      return sedeOk && facOk && progOk && termOk;
    });
    // si el seleccionado ya no está en la lista, limpia la selección
    if (this.selectedProyecto && !this.filteredProyectos.find(p => p.id === this.selectedProyecto!.id)) {
      this.selectedProyecto = null;
      this.selectedProyectoId = null;
    }
  }

  onProyectoSelect(): void {
    const idNum = typeof this.selectedProyectoId === 'string' ? parseInt(this.selectedProyectoId, 10) : this.selectedProyectoId;
    this.selectedProyecto = this.proyectos.find(p => p.id === idNum) || null;
  }
}
