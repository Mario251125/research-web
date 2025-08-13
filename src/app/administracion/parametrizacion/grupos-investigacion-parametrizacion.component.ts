import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-grupos-investigacion-parametrizacion',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './grupos-investigacion-parametrizacion.component.html',
  styleUrls: ['./grupos-investigacion-parametrizacion.component.css']
})
export class GruposInvestigacionParametrizacionComponent {
  estadosGrupos = [
    { codigo: '1', nombre: 'Activo', descripcion: 'Estado activo' },
    { codigo: '2', nombre: 'Inactivo', descripcion: 'Estado inactivo' }
  ];

  clasificaciones = [
    { codigo: 'A1', nombre: 'A1', descripcion: 'Clasificación A1' },
    { codigo: 'A2', nombre: 'A2', descripcion: 'Clasificación A2' },
    { codigo: 'B', nombre: 'B', descripcion: 'Clasificación B' },
    { codigo: 'C', nombre: 'C', descripcion: 'Clasificación C' }
  ];

  nuevaClasificacion = { codigo: '', nombre: '', descripcion: '' };
  nuevoEstado = { codigo: '', nombre: '', descripcion: '' };
  nuevaLinea = { codigo: '', nombre: '', facultad: '', descripcion: '' };
  nuevaArea = { codigo: '', nombre: '', descripcion: '' };
  nuevoTipoProducto = { codigo: '', nombre: '', categoria: '' };
  nuevoTipoEntidad = { codigo: '', nombre: '', descripcion: '' };

  lineasInvestigacion = [
    { codigo: 'L1', nombre: 'Línea 1', descripcion: 'Descripción línea 1', facultad: 'Facultad 1' },
    { codigo: 'L2', nombre: 'Línea 2', descripcion: 'Descripción línea 2', facultad: 'Facultad 2' }
  ];

  areasEstrategicas = [
    { codigo: 'AE1', nombre: 'Área 1', descripcion: 'Descripción área 1' },
    { codigo: 'AE2', nombre: 'Área 2', descripcion: 'Descripción área 2' }
  ];

  tiposProductos = [
    { codigo: 'TP1', nombre: 'Tipo 1', categoria: 'Categoría 1' },
    { codigo: 'TP2', nombre: 'Tipo 2', categoria: 'Categoría 2' }
  ];

  tiposEntidadesExternas = [
    { codigo: 'EE1', nombre: 'Entidad 1', descripcion: 'Descripción entidad 1' },
    { codigo: 'EE2', nombre: 'Entidad 2', descripcion: 'Descripción entidad 2' }
  ];

  facultades = ['Facultad de Ingeniería', 'Facultad de Ciencias de la Salud', 'Facultad de Ciencias Sociales', 'Facultad de Educación'];

  constructor() {}

  editarEstado(index: number) {
    console.log('Editar estado:', this.estadosGrupos[index]);
  }

  eliminarEstado(index: number) {
    this.estadosGrupos.splice(index, 1);
  }

  agregarEstado() {
    if (this.nuevoEstado.codigo && this.nuevoEstado.nombre) {
      this.estadosGrupos.push({ ...this.nuevoEstado });
      this.nuevoEstado = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarClasificacion(index: number) {
    console.log('Editar clasificación:', this.clasificaciones[index]);
  }

  eliminarClasificacion(index: number) {
    this.clasificaciones.splice(index, 1);
  }

  agregarClasificacion() {
    if (this.nuevaClasificacion.codigo && this.nuevaClasificacion.nombre) {
      this.clasificaciones.push({ ...this.nuevaClasificacion });
      this.nuevaClasificacion = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarLinea(index: number) {
    console.log('Editar línea:', this.lineasInvestigacion[index]);
  }

  eliminarLinea(index: number) {
    this.lineasInvestigacion.splice(index, 1);
  }

  agregarLinea() {
    if (this.nuevaLinea.codigo && this.nuevaLinea.nombre && this.nuevaLinea.facultad) {
      this.lineasInvestigacion.push({ ...this.nuevaLinea });
      this.nuevaLinea = { codigo: '', nombre: '', facultad: '', descripcion: '' };
    }
  }













  editarArea(index: number) {
    console.log('Editar área:', this.areasEstrategicas[index]);
  }

  eliminarArea(index: number) {
    this.areasEstrategicas.splice(index, 1);
  }

  agregarArea() {
    if (this.nuevaArea.codigo && this.nuevaArea.nombre) {
      this.areasEstrategicas.push({ ...this.nuevaArea });
      this.nuevaArea = { codigo: '', nombre: '', descripcion: '' };
    }
  }


  editarTipoProducto(index: number) {
    console.log('Editar tipo producto:', this.tiposProductos[index]);
  }

  eliminarTipoProducto(index: number) {
    this.tiposProductos.splice(index, 1);
  }

  agregarTipoProducto() {
    if (this.nuevoTipoProducto.codigo && this.nuevoTipoProducto.nombre) {
      this.tiposProductos.push({ ...this.nuevoTipoProducto });
      this.nuevoTipoProducto = { codigo: '', nombre: '', categoria: '' };
    }
  }

  editarTipoEntidad(index: number) {
    console.log('Editar tipo entidad:', this.tiposEntidadesExternas[index]);
  }

  eliminarTipoEntidad(index: number) {
    this.tiposEntidadesExternas.splice(index, 1);
  }

  agregarTipoEntidad() {
    if (this.nuevoTipoEntidad.codigo && this.nuevoTipoEntidad.nombre) {
      this.tiposEntidadesExternas.push({ ...this.nuevoTipoEntidad });
      this.nuevoTipoEntidad = { codigo: '', nombre: '', descripcion: '' };
    }
  }
}
