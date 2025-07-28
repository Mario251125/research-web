import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface OptionItem {
  codigo: string;
  nombre: string;
  sede?: string;
  facultad?: string;
  estado: string;
}

interface Submodule {
  name: string;
  expanded: boolean;
  options: OptionItem[];
  filter: {
    codigo: string;
    nombre: string;
    sede?: string;
    estado: string;
  };
  editingIndex: number | null;
  newOption: OptionItem;
  subfields?: Submodule[];
}

interface Module {
  name: string;
  submodules: Submodule[];
}

@Component({
  selector: 'app-parametrizacion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './parametrizacion.component.html',
  styleUrls: ['./parametrizacion.component.css']
})
export class ParametrizacionComponent {
  modules: Module[] = [
    {
      name: 'Administración',
      submodules: [
        {
          name: 'Gestión de usuario',
          expanded: false,
          options: [
            { codigo: '001', nombre: 'Activo', estado: 'Activo' },
            { codigo: '002', nombre: 'Inactivo', estado: 'Inactivo' }
          ],
          filter: { codigo: '', nombre: '', estado: '' },
          editingIndex: null,
          newOption: { codigo: '', nombre: '', estado: '' },
          subfields: [
            {
              name: 'Sede',
              expanded: false,
              options: [
                { codigo: 'S01', nombre: 'Bogotá', estado: 'Activo' },
                { codigo: 'S02', nombre: 'Cali', estado: 'Activo' },
                { codigo: 'S03', nombre: 'Pasto', estado: 'Activo' },
                { codigo: 'S04', nombre: 'Puerto Colombia', estado: 'Activo' },
                { codigo: 'S05', nombre: 'Sabaneta', estado: 'Activo' }
              ],
              filter: { codigo: '', nombre: '', estado: '' },
              editingIndex: null,
              newOption: { codigo: '', nombre: '', estado: '' },
              subfields: [
                {
                  name: 'Facultad',
                  expanded: false,
                  options: [
                    { codigo: 'F01', nombre: 'Facultad 1', estado: 'Activo' },
                    { codigo: 'F02', nombre: 'Facultad 2', estado: 'Activo' }
                  ],
                  filter: { codigo: '', nombre: '', estado: '' },
                  editingIndex: null,
                  newOption: { codigo: '', nombre: '', estado: '' },
                  subfields: [
                    {
                    name: 'Programa',
                    expanded: false,
                    options: [
                      { codigo: 'P01', nombre: 'Programa 1', facultad: 'F01', estado: 'Activo' },
                      { codigo: 'P02', nombre: 'Programa 2', facultad: 'F02', estado: 'Activo' }
                    ],
                    filter: { codigo: '', nombre: '', estado: '' },
                    editingIndex: null,
                    newOption: { codigo: '', nombre: '', estado: '' }
                  }
                  ]
                }
              ]
            },
            {
              name: 'Cargo',
              expanded: false,
              options: [
                { codigo: 'C01', nombre: 'Docente', estado: 'Activo' },
                { codigo: 'C02', nombre: 'Administrativo', estado: 'Activo' },
                { codigo: 'C03', nombre: 'Investigación', estado: 'Activo' },
                { codigo: 'C04', nombre: 'Financiera', estado: 'Activo' }
              ],
              filter: { codigo: '', nombre: '', estado: '' },
              editingIndex: null,
              newOption: { codigo: '', nombre: '', estado: '' }
            }
          ]
        },
        {
          name: 'Gestión de roles',
          expanded: false,
          options: [
            { codigo: 'R01', nombre: 'Rol 1', estado: 'Activo' },
            { codigo: 'R02', nombre: 'Rol 2', estado: 'Inactivo' }
          ],
          filter: { codigo: '', nombre: '', estado: '' },
          editingIndex: null,
          newOption: { codigo: '', nombre: '', estado: '' }
        }
      ]
    },
    {
      name: 'Investigación',
      submodules: [
        {
          name: 'Grupos de investigación',
          expanded: false,
          options: [
            { codigo: 'G01', nombre: 'Grupo 1', estado: 'Activo' },
            { codigo: 'G02', nombre: 'Grupo 2', estado: 'Inactivo' }
          ],
          filter: { codigo: '', nombre: '', estado: '' },
          editingIndex: null,
          newOption: { codigo: '', nombre: '', estado: '' }
        },
        {
          name: 'Semilleros de investigación',
          expanded: false,
          options: [
            { codigo: 'S01', nombre: 'Semillero 1', estado: 'Activo' },
            { codigo: 'S02', nombre: 'Semillero 2', estado: 'Inactivo' }
          ],
          filter: { codigo: '', nombre: '', estado: '' },
          editingIndex: null,
          newOption: { codigo: '', nombre: '', estado: '' }
        },
        {
          name: 'Proyectos',
          expanded: false,
          options: [
            { codigo: 'P01', nombre: 'Proyecto 1', estado: 'Activo' },
            { codigo: 'P02', nombre: 'Proyecto 2', estado: 'Inactivo' }
          ],
          filter: { codigo: '', nombre: '', estado: '' },
          editingIndex: null,
          newOption: { codigo: '', nombre: '', estado: '' }
        },
        {
          name: 'Convocatorias',
          expanded: false,
          options: [
            { codigo: 'C01', nombre: 'Convocatoria 1', estado: 'Activo' },
            { codigo: 'C02', nombre: 'Convocatoria 2', estado: 'Inactivo' }
          ],
          filter: { codigo: '', nombre: '', estado: '' },
          editingIndex: null,
          newOption: { codigo: '', nombre: '', estado: '' }
        }
      ]
    }
  ];

  selectedModuleIndex: number = 0;
  selectedSubmoduleIndex: number | null = null;

  // Track selected sede and facultad for filtering dependent tables
  selectedSedeCodigo: string = '';
  selectedFacultadCodigo: string = '';

  // Toggle submodule expand/collapse and save previous submodule if needed
  toggleSubmodule(moduleIndex: number, submoduleIndex: number) {
    if (this.selectedSubmoduleIndex !== null && this.selectedSubmoduleIndex !== submoduleIndex) {
      this.saveSubmodule(moduleIndex, this.selectedSubmoduleIndex);
    }
    const submodule = this.modules[moduleIndex].submodules[submoduleIndex];
    submodule.expanded = !submodule.expanded;
    this.selectedSubmoduleIndex = submodule.expanded ? submoduleIndex : null;
  }

  // Save submodule data (placeholder for actual save logic)
  saveSubmodule(moduleIndex: number, submoduleIndex: number) {
    // For now, no backend, so just a placeholder
    console.log(`Saving submodule ${this.modules[moduleIndex].submodules[submoduleIndex].name}`);
  }

  // Filter options for a submodule
  filterOptions(submodule: Submodule): OptionItem[] {
    return submodule.options.filter(o =>
      o.codigo.toLowerCase().includes(submodule.filter.codigo.toLowerCase()) &&
      o.nombre.toLowerCase().includes(submodule.filter.nombre.toLowerCase()) &&
      o.estado.toLowerCase().includes(submodule.filter.estado.toLowerCase())
    );
  }

  // Filter facultades by selected sede
  filterFacultades(submodule: Submodule): OptionItem[] {
    if (!this.selectedSedeCodigo) {
      return [];
    }
    return submodule.options.filter(o => o.sede === this.selectedSedeCodigo);
  }

  // Filter programas by selected facultad
  filterProgramas(submodule: Submodule): OptionItem[] {
    if (!this.selectedFacultadCodigo) {
      return [];
    }
    return submodule.options.filter(o => o.facultad === this.selectedFacultadCodigo);
  }

  // Start editing an option
  startEdit(submodule: Submodule, index: number) {
    submodule.editingIndex = index;
    submodule.newOption = { ...submodule.options[index] };
  }

  // Save edited option
  saveEdit(submodule: Submodule) {
    if (submodule.editingIndex !== null) {
      submodule.options[submodule.editingIndex] = { ...submodule.newOption };
      submodule.editingIndex = null;
      submodule.newOption = { codigo: '', nombre: '', estado: '' };
    }
  }

  // Cancel editing
  cancelEdit(submodule: Submodule) {
    submodule.editingIndex = null;
    submodule.newOption = { codigo: '', nombre: '', estado: '' };
  }

  // Delete option
  deleteOption(submodule: Submodule, index: number) {
    submodule.options.splice(index, 1);
  }

  // Add new option
  addOption(submodule: Submodule) {
    if (submodule.newOption.codigo && submodule.newOption.nombre && submodule.newOption.estado) {
      submodule.options.push({ ...submodule.newOption });
      submodule.newOption = { codigo: '', nombre: '', estado: '' };
    }
  }

  // Select sede and update selectedSedeCodigo
  selectSede(codigo: string) {
    this.selectedSedeCodigo = codigo;
    this.selectedFacultadCodigo = ''; // Reset facultad selection when sede changes
  }

  // Select facultad and update selectedFacultadCodigo
  selectFacultad(codigo: string) {
    this.selectedFacultadCodigo = codigo;
  }
}
