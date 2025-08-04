import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface AsignacionPresupuestal {
  codigo: string;
  nombreProyecto: string;
  estadoProyecto: string;
  estadoAsignacion: string;
}

@Component({
  selector: 'app-asignacion-presupuestal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asignacion-presupuestal.component.html',
  styleUrls: ['./asignacion-presupuestal.component.css']
})
export class AsignacionPresupuestalComponent implements OnInit {
  asignaciones: AsignacionPresupuestal[] = [];
  filteredAsignaciones: AsignacionPresupuestal[] = [];
  
  // Filtros
  filterCodigo: string = '';
  filterNombreProyecto: string = '';
  filterEstadoProyecto: string = '';
  filterEstadoAsignacion: string = '';

  // Tab control
  selectedTab: string = 'tabla';

  // Selected project for form
  selectedAsignacion: AsignacionPresupuestal | null = null;

  // Form fields for new tab
  nombreDocumento: string = '';
  tipoSoporte: string = '';
  fechaAprobacion: string = '';
  fechaCreacion: string = '';
  tiposSoporte: string[] = ['Informe', 'Factura', 'Contrato', 'Otro'];

  // File upload
  selectedFile: File | null = null;

  ngOnInit() {
    // Datos de ejemplo
    this.asignaciones = [
      {
        codigo: 'PYI-2025-01',
        nombreProyecto: 'Sistema de Gestión de Investigación',
        estadoProyecto: 'En ejecución',
        estadoAsignacion: 'Aprobado'
      },
      {
        codigo: 'PYI-2025-02',
        nombreProyecto: 'Desarrollo de Plataforma Educativa',
        estadoProyecto: 'Finalizado',
        estadoAsignacion: 'Pendiente'
      },
      {
        codigo: 'PYI-2025-03',
        nombreProyecto: 'Investigación en Inteligencia Artificial',
        estadoProyecto: 'Pendiente',
        estadoAsignacion: 'Aprobado'
      },
      {
        codigo: 'PYI-2025-04',
        nombreProyecto: 'Análisis de Datos Educativos',
        estadoProyecto: 'En ejecución',
        estadoAsignacion: 'Rechazado'
      }
    ];
    
    this.filteredAsignaciones = this.asignaciones;
  }

  applyFilters() {
    this.filteredAsignaciones = this.asignaciones.filter(asignacion => {
      const matchCodigo = asignacion.codigo.toLowerCase().includes(this.filterCodigo.toLowerCase());
      const matchNombreProyecto = asignacion.nombreProyecto.toLowerCase().includes(this.filterNombreProyecto.toLowerCase());
      const matchEstadoProyecto = asignacion.estadoProyecto.toLowerCase().includes(this.filterEstadoProyecto.toLowerCase());
      const matchEstadoAsignacion = asignacion.estadoAsignacion.toLowerCase().includes(this.filterEstadoAsignacion.toLowerCase());
      
      return matchCodigo && matchNombreProyecto && matchEstadoProyecto && matchEstadoAsignacion;
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadFile() {
    if (this.selectedFile) {
      alert(`Archivo "${this.selectedFile.name}" cargado exitosamente.`);
      // Reset form fields
      this.nombreDocumento = '';
      this.tipoSoporte = '';
      this.fechaAprobacion = '';
      this.fechaCreacion = '';
      this.selectedFile = null;
      // Reset file input element
      const fileInput = document.getElementById('fileInput') as HTMLInputElement;
      if (fileInput) {
        fileInput.value = '';
      }
    } else {
      alert('Por favor, seleccione un archivo para cargar.');
    }
  }

  selectAsignacion(asignacion: AsignacionPresupuestal) {
    this.selectedAsignacion = asignacion;
    this.selectedTab = 'asignacion';

    // Load selected project data into form fields (example, adjust as needed)
    this.nombreDocumento = '';
    this.tipoSoporte = '';
    this.fechaAprobacion = '';
    this.fechaCreacion = '';
    this.selectedFile = null;
  }
}
