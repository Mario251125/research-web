import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GruposInvestigacionParametrizacionComponent } from './grupos-investigacion-parametrizacion.component';
import { UniqueByPipe } from './uniqueBy.pipe';

interface OptionItem {
  codigo: string;
  nombre: string;
  sede?: string;
  facultad?: string;
  estado: string;
}

interface ParametrizationSubmodule {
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
  subfields?: ParametrizationSubmodule[];

  // Add optional properties for grupos-investigacion tables
  estadosGrupos?: { codigo: string; nombre: string; descripcion: string }[];
  clasificaciones?: { codigo: string; nombre: string; descripcion: string }[];
  lineasInvestigacion?: { codigo: string; nombre: string; descripcion: string; facultad: string }[];
  areasEstrategicas?: { codigo: string; nombre: string; descripcion: string }[];
  tiposProductos?: { codigo: string; nombre: string; categoria: string }[];
  tiposEntidadesExternas?: { codigo: string; nombre: string; descripcion: string }[];
  facultades?: string[];

  // Add optional properties for semilleros-investigacion tables
  sedes?: { codigo: string; nombre: string; descripcion: string }[];
  facultadesSemilleros?: { codigo: string; nombre: string; descripcion: string }[];
  programasSemilleros?: { codigo: string; nombre: string; descripcion: string }[];

  // Add optional properties for proyectos tables
  tiposConvocatoria?: { codigo: string; nombre: string; descripcion: string }[];
  convocatoriasProyectos?: { codigo: string; nombre: string; descripcion: string }[];
  sedesProyectos?: { codigo: string; nombre: string; descripcion: string }[];
  areasConocimiento?: { codigo: string; nombre: string; descripcion: string }[];
  gruposInvestigacionProyectos?: { codigo: string; nombre: string; descripcion: string }[];
  lineasInvestigacionGrupo?: { codigo: string; nombre: string; descripcion: string }[];
  lineasInvestigacionInstitucional?: { codigo: string; nombre: string; descripcion: string }[];
  tiposProducto?: { codigo: string; nombre: string; descripcion: string }[];
  tiposImpacto?: { codigo: string; nombre: string; descripcion: string }[];

  // Add optional properties for convocatorias tables
  estadosConvocatorias?: { codigo: string; nombre: string; descripcion: string }[];
  tiposConvocatorias?: { codigo: string; nombre: string; descripcion: string }[];
  criteriosEvaluacion?: { codigo: string; nombre: string; puntajeMaximo: number }[];

  // Make these properties optional
  nuevoEstado?: { codigo: string; nombre: string; descripcion: string };
  nuevaClasificacion?: { codigo: string; nombre: string; descripcion: string };
  nuevaLinea?: { codigo: string; nombre: string; facultad: string; descripcion: string };
  nuevaArea?: { codigo: string; nombre: string; descripcion: string };
  nuevoTipoProducto?: { codigo: string; nombre: string; categoria: string };
  nuevoTipoEntidad?: { codigo: string; nombre: string; descripcion: string };
  
  // Add new option objects for semilleros tables
  nuevaSede?: { codigo: string; nombre: string; descripcion: string };
  nuevaFacultadSemillero?: { codigo: string; nombre: string; descripcion: string };
  nuevoProgramaSemillero?: { codigo: string; nombre: string; descripcion: string };

  // Add new option objects for proyectos tables
  nuevoTipoConvocatoria?: { codigo: string; nombre: string; descripcion: string };
  nuevaConvocatoriaProyecto?: { codigo: string; nombre: string; descripcion: string };
  nuevaSedeProyecto?: { codigo: string; nombre: string; descripcion: string };
  nuevaAreaConocimiento?: { codigo: string; nombre: string; descripcion: string };
  nuevoGrupoInvestigacionProyecto?: { codigo: string; nombre: string; descripcion: string };
  nuevaLineaInvestigacionGrupo?: { codigo: string; nombre: string; descripcion: string };
  nuevaLineaInvestigacionInstitucional?: { codigo: string; nombre: string; descripcion: string };
  nuevoTipoProductoProyecto?: { codigo: string; nombre: string; descripcion: string };
  nuevoTipoImpacto?: { codigo: string; nombre: string; descripcion: string };

  // Add new option objects for convocatorias tables
  nuevoEstadoConvocatoria?: { codigo: string; nombre: string; descripcion: string };
  nuevoTipoConvocatoriaParam?: { codigo: string; nombre: string; descripcion: string };
  nuevoCriterioEvaluacion?: { codigo: string; nombre: string; puntajeMaximo: number };

  editarEstado?(index: number): void;
  eliminarEstado?(index: number): void;
  agregarEstado?(): void;

  editarClasificacion?(index: number): void;
  eliminarClasificacion?(index: number): void;
  agregarClasificacion?(): void;

  editarLinea?(index: number): void;
  eliminarLinea?(index: number): void;
  agregarLinea?(): void;

  editarArea?(index: number): void;
  eliminarArea?(index: number): void;
  agregarArea?(): void;

  editarTipoProducto?(index: number): void;
  eliminarTipoProducto?(index: number): void;
  agregarTipoProducto?(): void;

  editarTipoEntidad?(index: number): void;
  eliminarTipoEntidad?(index: number): void;
  agregarTipoEntidad?(): void;
}

interface ParametrizationModule {
  name: string;
  submodules: ParametrizationSubmodule[];
}

@Component({
  selector: 'app-parametrizacion',
  standalone: true,
  imports: [CommonModule, FormsModule, GruposInvestigacionParametrizacionComponent, UniqueByPipe],
  templateUrl: './parametrizacion.component.html',
  styleUrls: ['./parametrizacion.component.css']
})
export class ParametrizacionComponent {
  modules: ParametrizationModule[] = [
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
          nuevoEstado: { codigo: '', nombre: '', descripcion: '' },
          nuevaClasificacion: { codigo: '', nombre: '', descripcion: '' },
          nuevaLinea: { codigo: '', nombre: '', facultad: '', descripcion: '' },
          nuevaArea: { codigo: '', nombre: '', descripcion: '' },
          nuevoTipoProducto: { codigo: '', nombre: '', categoria: '' },
          nuevoTipoEntidad: { codigo: '', nombre: '', descripcion: '' },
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
              nuevoEstado: { codigo: '', nombre: '', descripcion: '' },
              nuevaClasificacion: { codigo: '', nombre: '', descripcion: '' },
              nuevaLinea: { codigo: '', nombre: '', facultad: '', descripcion: '' },
              nuevaArea: { codigo: '', nombre: '', descripcion: '' },
              nuevoTipoProducto: { codigo: '', nombre: '', categoria: '' },
              nuevoTipoEntidad: { codigo: '', nombre: '', descripcion: '' },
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
                  nuevoEstado: { codigo: '', nombre: '', descripcion: '' },
                  nuevaClasificacion: { codigo: '', nombre: '', descripcion: '' },
                  nuevaLinea: { codigo: '', nombre: '', facultad: '', descripcion: '' },
                  nuevaArea: { codigo: '', nombre: '', descripcion: '' },
                  nuevoTipoProducto: { codigo: '', nombre: '', categoria: '' },
                  nuevoTipoEntidad: { codigo: '', nombre: '', descripcion: '' },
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
                      newOption: { codigo: '', nombre: '', estado: '' },
                      nuevoEstado: { codigo: '', nombre: '', descripcion: '' },
                      nuevaClasificacion: { codigo: '', nombre: '', descripcion: '' },
                      nuevaLinea: { codigo: '', nombre: '', facultad: '', descripcion: '' },
                      nuevaArea: { codigo: '', nombre: '', descripcion: '' },
                      nuevoTipoProducto: { codigo: '', nombre: '', categoria: '' },
                      nuevoTipoEntidad: { codigo: '', nombre: '', descripcion: '' }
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
          newOption: { codigo: '', nombre: '', estado: '' },
          nuevoEstado: { codigo: '', nombre: '', descripcion: '' },
          nuevaClasificacion: { codigo: '', nombre: '', descripcion: '' },
          nuevaLinea: { codigo: '', nombre: '', facultad: '', descripcion: '' },
          nuevaArea: { codigo: '', nombre: '', descripcion: '' },
          nuevoTipoProducto: { codigo: '', nombre: '', categoria: '' },
          nuevoTipoEntidad: { codigo: '', nombre: '', descripcion: '' }
        }
      ]
    },
    {
      name: 'Investigación',
      submodules: [
        {
          name: 'Grupos de investigación',
          expanded: false,
          filter: { codigo: '', nombre: '', estado: '' },
          editingIndex: null,
          newOption: { codigo: '', nombre: '', estado: '' },
          options: [
            { codigo: 'G01', nombre: 'Grupo 1', estado: 'Activo' },
            { codigo: 'G02', nombre: 'Grupo 2', estado: 'Inactivo' }
          ],
          estadosGrupos: [
            { codigo: '1', nombre: 'Activo', descripcion: 'Estado activo' },
            { codigo: '2', nombre: 'Inactivo', descripcion: 'Estado inactivo' }
          ],
          clasificaciones: [
            { codigo: 'A1', nombre: 'A1', descripcion: 'Clasificación A1' },
            { codigo: 'A2', nombre: 'A2', descripcion: 'Clasificación A2' },
            { codigo: 'B', nombre: 'B', descripcion: 'Clasificación B' },
            { codigo: 'C', nombre: 'C', descripcion: 'Clasificación C' }
          ],
          lineasInvestigacion: [
            { codigo: 'L1', nombre: 'Línea 1', descripcion: 'Descripción línea 1', facultad: 'Facultad 1' },
            { codigo: 'L2', nombre: 'Línea 2', descripcion: 'Descripción línea 2', facultad: 'Facultad 2' }
          ],
          areasEstrategicas: [
            { codigo: 'AE1', nombre: 'Área 1', descripcion: 'Descripción área 1' },
            { codigo: 'AE2', nombre: 'Área 2', descripcion: 'Descripción área 2' }
          ],
          tiposProductos: [
            { codigo: 'TP1', nombre: 'Tipo 1', categoria: 'Categoría 1' },
            { codigo: 'TP2', nombre: 'Tipo 2', categoria: 'Categoría 2' }
          ],
          tiposEntidadesExternas: [
            { codigo: 'EE1', nombre: 'Entidad 1', descripcion: 'Descripción entidad 1' },
            { codigo: 'EE2', nombre: 'Entidad 2', descripcion: 'Descripción entidad 2' }
          ],
          facultades: ['Facultad de Ingeniería', 'Facultad de Ciencias de la Salud', 'Facultad de Ciencias Sociales', 'Facultad de Educación'],
          nuevoEstado: { codigo: '', nombre: '', descripcion: '' },
          nuevaClasificacion: { codigo: '', nombre: '', descripcion: '' },
          nuevaLinea: { codigo: '', nombre: '', facultad: '', descripcion: '' },
          nuevaArea: { codigo: '', nombre: '', descripcion: '' },
          nuevoTipoProducto: { codigo: '', nombre: '', categoria: '' },
          nuevoTipoEntidad: { codigo: '', nombre: '', descripcion: '' }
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
          newOption: { codigo: '', nombre: '', estado: '' },
          // Add data structures for semilleros tables
          sedes: [
            { codigo: 'S01', nombre: 'Bogotá', descripcion: 'Sede principal Bogotá' },
            { codigo: 'S02', nombre: 'Cali', descripcion: 'Sede Cali' },
            { codigo: 'S03', nombre: 'Pasto', descripcion: 'Sede Pasto' },
            { codigo: 'S04', nombre: 'Puerto Colombia', descripcion: 'Sede Puerto Colombia' },
            { codigo: 'S05', nombre: 'Sabaneta', descripcion: 'Sede Sabaneta' }
          ],
          facultadesSemilleros: [
            { codigo: 'F01', nombre: 'Facultad de Ingeniería', descripcion: 'Facultad de Ingeniería' },
            { codigo: 'F02', nombre: 'Facultad de Ciencias de la Salud', descripcion: 'Facultad de Ciencias de la Salud' },
            { codigo: 'F03', nombre: 'Facultad de Ciencias Sociales', descripcion: 'Facultad de Ciencias Sociales' },
            { codigo: 'F04', nombre: 'Facultad de Educación', descripcion: 'Facultad de Educación' }
          ],
          programasSemilleros: [
            { codigo: 'P01', nombre: 'Ingeniería Civil', descripcion: 'Programa de Ingeniería Civil' },
            { codigo: 'P02', nombre: 'Sociología', descripcion: 'Programa de Sociología' },
            { codigo: 'P03', nombre: 'Medicina General', descripcion: 'Programa de Medicina General' },
            { codigo: 'P04', nombre: 'Licenciatura en Educación', descripcion: 'Programa de Licenciatura en Educación' }
          ],
          // New option objects for each table
          nuevaSede: { codigo: '', nombre: '', descripcion: '' },
          nuevaFacultadSemillero: { codigo: '', nombre: '', descripcion: '' },
          nuevoProgramaSemillero: { codigo: '', nombre: '', descripcion: '' },
          nuevoEstado: { codigo: '', nombre: '', descripcion: '' },
          nuevaClasificacion: { codigo: '', nombre: '', descripcion: '' },
          nuevaLinea: { codigo: '', nombre: '', facultad: '', descripcion: '' },
          nuevaArea: { codigo: '', nombre: '', descripcion: '' },
          nuevoTipoProducto: { codigo: '', nombre: '', categoria: '' },
          nuevoTipoEntidad: { codigo: '', nombre: '', descripcion: '' }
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
          newOption: { codigo: '', nombre: '', estado: '' },
          // Add data structures for proyectos tables
          tiposConvocatoria: [
            { codigo: 'TC01', nombre: 'Interna', descripcion: 'Convocatoria interna de la institución' },
            { codigo: 'TC02', nombre: 'Externa', descripcion: 'Convocatoria externa' },
            { codigo: 'TC03', nombre: 'No aplica', descripcion: 'No aplica convocatoria' }
          ],
          convocatoriasProyectos: [
            { codigo: 'CV01', nombre: 'Convocatoria Investigación 2024', descripcion: 'Convocatoria anual de investigación' },
            { codigo: 'CV02', nombre: 'Convocatoria Jóvenes Investigadores', descripcion: 'Convocatoria para jóvenes investigadores' }
          ],
          sedesProyectos: [
            { codigo: 'SP01', nombre: 'Sede Bogotá', descripcion: 'Sede principal Bogotá' },
            { codigo: 'SP02', nombre: 'Sede Medellín', descripcion: 'Sede Medellín' },
            { codigo: 'SP03', nombre: 'Sede Cali', descripcion: 'Sede Cali' },
            { codigo: 'SP04', nombre: 'Sede Bucaramanga', descripcion: 'Sede Bucaramanga' },
            { codigo: 'SP05', nombre: 'Sede Barranquilla', descripcion: 'Sede Barranquilla' }
          ],
          areasConocimiento: [
            { codigo: 'AC01', nombre: 'Ciencias Sociales', descripcion: 'Área de Ciencias Sociales' },
            { codigo: 'AC02', nombre: 'Ingeniería', descripcion: 'Área de Ingeniería' },
            { codigo: 'AC03', nombre: 'Salud', descripcion: 'Área de Salud' },
            { codigo: 'AC04', nombre: 'Educación', descripcion: 'Área de Educación' }
          ],
          gruposInvestigacionProyectos: [
            { codigo: 'GI01', nombre: 'Grupo 1', descripcion: 'Grupo de investigación 1' },
            { codigo: 'GI02', nombre: 'Grupo 2', descripcion: 'Grupo de investigación 2' },
            { codigo: 'GI03', nombre: 'Grupo 3', descripcion: 'Grupo de investigación 3' }
          ],
          lineasInvestigacionGrupo: [
            { codigo: 'LIG01', nombre: 'Línea 1', descripcion: 'Línea de investigación del grupo 1' },
            { codigo: 'LIG02', nombre: 'Línea 2', descripcion: 'Línea de investigación del grupo 2' },
            { codigo: 'LIG03', nombre: 'Línea 3', descripcion: 'Línea de investigación del grupo 3' }
          ],
          lineasInvestigacionInstitucional: [
            { codigo: 'LII01', nombre: 'Institucional 1', descripcion: 'Línea de investigación institucional 1' },
            { codigo: 'LII02', nombre: 'Institucional 2', descripcion: 'Línea de investigación institucional 2' },
            { codigo: 'LII03', nombre: 'Institucional 3', descripcion: 'Línea de investigación institucional 3' }
          ],
          tiposProducto: [
            { codigo: 'TP01', nombre: 'Generación de Nuevo Conocimiento', descripcion: 'Productos de generación de nuevo conocimiento' },
            { codigo: 'TP02', nombre: 'Desarrollo Tecnológico e Innovación', descripcion: 'Productos de desarrollo tecnológico e innovación' },
            { codigo: 'TP03', nombre: 'Apropiación Social del Conocimiento', descripcion: 'Productos de apropiación social del conocimiento' },
            { codigo: 'TP04', nombre: 'Formación de Recurso Humano para la CTeI', descripcion: 'Productos de formación de recurso humano' }
          ],
          tiposImpacto: [
            { codigo: 'TI01', nombre: 'Impactos sobre la productividad y competitividad', descripcion: 'Impactos en productividad y competitividad' },
            { codigo: 'TI02', nombre: 'Impactos regionales', descripcion: 'Impactos a nivel regional' },
            { codigo: 'TI03', nombre: 'Impactos en la calidad de vida de la población', descripcion: 'Impactos en calidad de vida' },
            { codigo: 'TI04', nombre: 'Impactos en las políticas públicas', descripcion: 'Impactos en políticas públicas' },
            { codigo: 'TI05', nombre: 'Impactos sobre el medio ambiente y la sociedad', descripcion: 'Impactos ambientales y sociales' },
            { codigo: 'TI06', nombre: 'Impactos de Ciencia, Tecnología e Innovación', descripcion: 'Impactos en CTeI' }
          ],
          // New option objects for each table
          nuevoTipoConvocatoria: { codigo: '', nombre: '', descripcion: '' },
          nuevaConvocatoriaProyecto: { codigo: '', nombre: '', descripcion: '' },
          nuevaSedeProyecto: { codigo: '', nombre: '', descripcion: '' },
          nuevaAreaConocimiento: { codigo: '', nombre: '', descripcion: '' },
          nuevoGrupoInvestigacionProyecto: { codigo: '', nombre: '', descripcion: '' },
          nuevaLineaInvestigacionGrupo: { codigo: '', nombre: '', descripcion: '' },
          nuevaLineaInvestigacionInstitucional: { codigo: '', nombre: '', descripcion: '' },
          nuevoTipoProductoProyecto: { codigo: '', nombre: '', descripcion: '' },
          nuevoTipoImpacto: { codigo: '', nombre: '', descripcion: '' },
          nuevoEstado: { codigo: '', nombre: '', descripcion: '' },
          nuevaClasificacion: { codigo: '', nombre: '', descripcion: '' },
          nuevaLinea: { codigo: '', nombre: '', facultad: '', descripcion: '' },
          nuevaArea: { codigo: '', nombre: '', descripcion: '' },
          nuevoTipoProducto: { codigo: '', nombre: '', categoria: '' },
          nuevoTipoEntidad: { codigo: '', nombre: '', descripcion: '' }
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
          newOption: { codigo: '', nombre: '', estado: '' },
          // Add data structures for convocatorias tables
          estadosConvocatorias: [
            { codigo: 'EC01', nombre: 'Activo', descripcion: 'Estado activo para convocatorias' },
            { codigo: 'EC02', nombre: 'Publicado', descripcion: 'Estado publicado para convocatorias' },
            { codigo: 'EC03', nombre: 'Inactivo', descripcion: 'Estado inactivo para convocatorias' }
          ],
          tiposConvocatorias: [
            { codigo: 'TC01', nombre: 'Interna', descripcion: 'Convocatoria interna de la institución' },
            { codigo: 'TC02', nombre: 'Externa', descripcion: 'Convocatoria externa' },
            { codigo: 'TC03', nombre: 'Seguimiento', descripcion: 'Convocatoria de seguimiento' }
          ],
          criteriosEvaluacion: [
            { codigo: 'CE01', nombre: 'Título', puntajeMaximo: 5 },
            { codigo: 'CE02', nombre: 'Problema de investigación (precisión, justificación, pertinencia)', puntajeMaximo: 10 },
            { codigo: 'CE03', nombre: 'El estado del arte está soportado por referencias bibliográficas relevantes y actualizadas', puntajeMaximo: 10 },
            { codigo: 'CE04', nombre: 'Objetivos: El objetivo general es pertinente y coherente con el problema de investigación. Los objetivos específicos permiten el logro del objetivo general y dar respuesta al problema', puntajeMaximo: 25 },
            { codigo: 'CE05', nombre: 'Materiales y métodos (coherencia y rigor)', puntajeMaximo: 20 },
            { codigo: 'CE06', nombre: 'Interdisciplinariedad, participación y conformación del equipo de investigación', puntajeMaximo: 5 },
            { codigo: 'CE07', nombre: 'Resultados esperados. Aporte al conocimiento, al desarrollo tecnológico o a la innovación y son coherentes con los objetivos específicos', puntajeMaximo: 6 },
            { codigo: 'CE08', nombre: 'Se plantean resultados que aporten a más de una disciplina', puntajeMaximo: 2 },
            { codigo: 'CE09', nombre: 'El proyecto incluye actividades para la formación investigativa de los estudiantes', puntajeMaximo: 2 },
            { codigo: 'CE10', nombre: 'Concordancia del presupuesto con las actividades y resultados', puntajeMaximo: 5 },
            { codigo: 'CE11', nombre: 'Los resultados esperados tienen posibles usos por parte del sector público, comunidades o el sector empresarial', puntajeMaximo: 5 },
            { codigo: 'CE12', nombre: 'Cronograma de actividades (lógica secuencial, tiempos)', puntajeMaximo: 5 }
          ],
          // New option objects for each table
          nuevoEstadoConvocatoria: { codigo: '', nombre: '', descripcion: '' },
          nuevoTipoConvocatoriaParam: { codigo: '', nombre: '', descripcion: '' },
          nuevoCriterioEvaluacion: { codigo: '', nombre: '', puntajeMaximo: 0 },
          nuevoEstado: { codigo: '', nombre: '', descripcion: '' },
          nuevaClasificacion: { codigo: '', nombre: '', descripcion: '' },
          nuevaLinea: { codigo: '', nombre: '', facultad: '', descripcion: '' },
          nuevaArea: { codigo: '', nombre: '', descripcion: '' },
          nuevoTipoProducto: { codigo: '', nombre: '', categoria: '' },
          nuevoTipoEntidad: { codigo: '', nombre: '', descripcion: '' }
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
  filterOptions(submodule: ParametrizationSubmodule): OptionItem[] {
    return submodule.options.filter(o =>
      o.codigo.toLowerCase().includes(submodule.filter.codigo.toLowerCase()) &&
      o.nombre.toLowerCase().includes(submodule.filter.nombre.toLowerCase()) &&
      o.estado.toLowerCase().includes(submodule.filter.estado.toLowerCase())
    );
  }

  // Filter facultades by selected sede
  filterFacultades(submodule: ParametrizationSubmodule): OptionItem[] {
    if (!this.selectedSedeCodigo) {
      return [];
    }
    return submodule.options.filter(o => o.sede === this.selectedSedeCodigo);
  }

  // Filter programas by selected facultad
  filterProgramas(submodule: ParametrizationSubmodule): OptionItem[] {
    if (!this.selectedFacultadCodigo) {
      return [];
    }
    return submodule.options.filter(o => o.facultad === this.selectedFacultadCodigo);
  }

  // Start editing an option
  startEdit(submodule: ParametrizationSubmodule, index: number) {
    submodule.editingIndex = index;
    submodule.newOption = { ...submodule.options[index] };
  }

  // Save edited option
  saveEdit(submodule: ParametrizationSubmodule) {
    if (submodule.editingIndex !== null) {
      submodule.options[submodule.editingIndex] = { ...submodule.newOption };
      submodule.editingIndex = null;
      submodule.newOption = { codigo: '', nombre: '', estado: '' };
    }
  }

  // Cancel editing
  cancelEdit(submodule: ParametrizationSubmodule) {
    submodule.editingIndex = null;
    submodule.newOption = { codigo: '', nombre: '', estado: '' };
  }

  // Delete option
  deleteOption(submodule: ParametrizationSubmodule, index: number) {
    submodule.options.splice(index, 1);
  }

  // Add new option
  addOption(submodule: ParametrizationSubmodule) {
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

  // Helper method to check if we should show the grupos component
  shouldShowGruposComponent(): boolean {
    return this.selectedModuleIndex === 1 && 
           this.modules[this.selectedModuleIndex]?.submodules?.some(s => s.name === 'Grupos de investigación');
  }

  // Methods for managing grupos de investigación data
  editarEstado(index: number) {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.estadosGrupos && gruposSubmodule.estadosGrupos[index]) {
      console.log('Editar estado:', gruposSubmodule.estadosGrupos[index]);
    }
  }

  eliminarEstado(index: number) {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.estadosGrupos) {
      gruposSubmodule.estadosGrupos.splice(index, 1);
    }
  }

  agregarEstado() {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.nuevoEstado?.codigo && gruposSubmodule.nuevoEstado?.nombre && gruposSubmodule.nuevoEstado?.descripcion) {
      if (!gruposSubmodule.estadosGrupos) {
        gruposSubmodule.estadosGrupos = [];
      }
      gruposSubmodule.estadosGrupos.push({ 
        codigo: gruposSubmodule.nuevoEstado.codigo, 
        nombre: gruposSubmodule.nuevoEstado.nombre, 
        descripcion: gruposSubmodule.nuevoEstado.descripcion 
      });
      gruposSubmodule.nuevoEstado = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarClasificacion(index: number) {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.clasificaciones && gruposSubmodule.clasificaciones[index]) {
      console.log('Editar clasificación:', gruposSubmodule.clasificaciones[index]);
    }
  }

  eliminarClasificacion(index: number) {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.clasificaciones) {
      gruposSubmodule.clasificaciones.splice(index, 1);
    }
  }

  agregarClasificacion() {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.nuevaClasificacion?.codigo && gruposSubmodule.nuevaClasificacion?.nombre && gruposSubmodule.nuevaClasificacion?.descripcion) {
      if (!gruposSubmodule.clasificaciones) {
        gruposSubmodule.clasificaciones = [];
      }
      gruposSubmodule.clasificaciones.push({ 
        codigo: gruposSubmodule.nuevaClasificacion.codigo, 
        nombre: gruposSubmodule.nuevaClasificacion.nombre, 
        descripcion: gruposSubmodule.nuevaClasificacion.descripcion 
      });
      gruposSubmodule.nuevaClasificacion = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarLinea(index: number) {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.lineasInvestigacion && gruposSubmodule.lineasInvestigacion[index]) {
      console.log('Editar línea:', gruposSubmodule.lineasInvestigacion[index]);
    }
  }

  eliminarLinea(index: number) {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.lineasInvestigacion) {
      gruposSubmodule.lineasInvestigacion.splice(index, 1);
    }
  }

  agregarLinea() {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.nuevaLinea?.codigo && gruposSubmodule.nuevaLinea?.nombre && gruposSubmodule.nuevaLinea?.facultad && gruposSubmodule.nuevaLinea?.descripcion) {
      if (!gruposSubmodule.lineasInvestigacion) {
        gruposSubmodule.lineasInvestigacion = [];
      }
      gruposSubmodule.lineasInvestigacion.push({ 
        codigo: gruposSubmodule.nuevaLinea.codigo, 
        nombre: gruposSubmodule.nuevaLinea.nombre, 
        facultad: gruposSubmodule.nuevaLinea.facultad, 
        descripcion: gruposSubmodule.nuevaLinea.descripcion 
      });
      gruposSubmodule.nuevaLinea = { codigo: '', nombre: '', facultad: '', descripcion: '' };
    }
  }

  editarArea(index: number) {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.areasEstrategicas && gruposSubmodule.areasEstrategicas[index]) {
      console.log('Editar área:', gruposSubmodule.areasEstrategicas[index]);
    }
  }

  eliminarArea(index: number) {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.areasEstrategicas) {
      gruposSubmodule.areasEstrategicas.splice(index, 1);
    }
  }

  agregarArea() {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.nuevaArea?.codigo && gruposSubmodule.nuevaArea?.nombre && gruposSubmodule.nuevaArea?.descripcion) {
      if (!gruposSubmodule.areasEstrategicas) {
        gruposSubmodule.areasEstrategicas = [];
      }
      gruposSubmodule.areasEstrategicas.push({ 
        codigo: gruposSubmodule.nuevaArea.codigo, 
        nombre: gruposSubmodule.nuevaArea.nombre, 
        descripcion: gruposSubmodule.nuevaArea.descripcion 
      });
      gruposSubmodule.nuevaArea = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarTipoProducto(index: number) {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.tiposProductos && gruposSubmodule.tiposProductos[index]) {
      console.log('Editar tipo producto:', gruposSubmodule.tiposProductos[index]);
    }
  }

  eliminarTipoProducto(index: number) {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.tiposProductos) {
      gruposSubmodule.tiposProductos.splice(index, 1);
    }
  }

  agregarTipoProducto() {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.nuevoTipoProducto && gruposSubmodule.nuevoTipoProducto.codigo && gruposSubmodule.nuevoTipoProducto.nombre && gruposSubmodule.nuevoTipoProducto.categoria) {
      if (!gruposSubmodule.tiposProductos) {
        gruposSubmodule.tiposProductos = [];
      }
      gruposSubmodule.tiposProductos.push({ 
        codigo: gruposSubmodule.nuevoTipoProducto.codigo, 
        nombre: gruposSubmodule.nuevoTipoProducto.nombre, 
        categoria: gruposSubmodule.nuevoTipoProducto.categoria 
      });
      gruposSubmodule.nuevoTipoProducto = { codigo: '', nombre: '', categoria: '' };
    }
  }

  editarTipoEntidad(index: number) {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.tiposEntidadesExternas && gruposSubmodule.tiposEntidadesExternas[index]) {
      console.log('Editar tipo entidad:', gruposSubmodule.tiposEntidadesExternas[index]);
    }
  }

  eliminarTipoEntidad(index: number) {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.tiposEntidadesExternas) {
      gruposSubmodule.tiposEntidadesExternas.splice(index, 1);
    }
  }

  agregarTipoEntidad() {
    const gruposSubmodule = this.modules[1].submodules[0]; // Grupos de investigación
    if (gruposSubmodule.nuevoTipoEntidad && gruposSubmodule.nuevoTipoEntidad.codigo && gruposSubmodule.nuevoTipoEntidad.nombre && gruposSubmodule.nuevoTipoEntidad.descripcion) {
      if (!gruposSubmodule.tiposEntidadesExternas) {
        gruposSubmodule.tiposEntidadesExternas = [];
      }
      gruposSubmodule.tiposEntidadesExternas.push({ 
        codigo: gruposSubmodule.nuevoTipoEntidad.codigo, 
        nombre: gruposSubmodule.nuevoTipoEntidad.nombre, 
        descripcion: gruposSubmodule.nuevoTipoEntidad.descripcion 
      });
      gruposSubmodule.nuevoTipoEntidad = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  // Methods for managing semilleros de investigación data
  editarSede(index: number) {
    const semillerosSubmodule = this.modules[1].submodules[1]; // Semilleros de investigación
    if (semillerosSubmodule.sedes && semillerosSubmodule.sedes[index]) {
      console.log('Editar sede:', semillerosSubmodule.sedes[index]);
    }
  }

  eliminarSede(index: number) {
    const semillerosSubmodule = this.modules[1].submodules[1]; // Semilleros de investigación
    if (semillerosSubmodule.sedes) {
      semillerosSubmodule.sedes.splice(index, 1);
    }
  }

  agregarSede() {
    const semillerosSubmodule = this.modules[1].submodules[1]; // Semilleros de investigación
    if (semillerosSubmodule.nuevaSede?.codigo && semillerosSubmodule.nuevaSede?.nombre && semillerosSubmodule.nuevaSede?.descripcion) {
      if (!semillerosSubmodule.sedes) {
        semillerosSubmodule.sedes = [];
      }
      semillerosSubmodule.sedes.push({ 
        codigo: semillerosSubmodule.nuevaSede.codigo, 
        nombre: semillerosSubmodule.nuevaSede.nombre, 
        descripcion: semillerosSubmodule.nuevaSede.descripcion 
      });
      semillerosSubmodule.nuevaSede = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarFacultadSemillero(index: number) {
    const semillerosSubmodule = this.modules[1].submodules[1]; // Semilleros de investigación
    if (semillerosSubmodule.facultadesSemilleros && semillerosSubmodule.facultadesSemilleros[index]) {
      console.log('Editar facultad semillero:', semillerosSubmodule.facultadesSemilleros[index]);
    }
  }

  eliminarFacultadSemillero(index: number) {
    const semillerosSubmodule = this.modules[1].submodules[1]; // Semilleros de investigación
    if (semillerosSubmodule.facultadesSemilleros) {
      semillerosSubmodule.facultadesSemilleros.splice(index, 1);
    }
  }

  agregarFacultadSemillero() {
    const semillerosSubmodule = this.modules[1].submodules[1]; // Semilleros de investigación
    if (semillerosSubmodule.nuevaFacultadSemillero?.codigo && semillerosSubmodule.nuevaFacultadSemillero?.nombre && semillerosSubmodule.nuevaFacultadSemillero?.descripcion) {
      if (!semillerosSubmodule.facultadesSemilleros) {
        semillerosSubmodule.facultadesSemilleros = [];
      }
      semillerosSubmodule.facultadesSemilleros.push({ 
        codigo: semillerosSubmodule.nuevaFacultadSemillero.codigo, 
        nombre: semillerosSubmodule.nuevaFacultadSemillero.nombre, 
        descripcion: semillerosSubmodule.nuevaFacultadSemillero.descripcion 
      });
      semillerosSubmodule.nuevaFacultadSemillero = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarProgramaSemillero(index: number) {
    const semillerosSubmodule = this.modules[1].submodules[1]; // Semilleros de investigación
    if (semillerosSubmodule.programasSemilleros && semillerosSubmodule.programasSemilleros[index]) {
      console.log('Editar programa semillero:', semillerosSubmodule.programasSemilleros[index]);
    }
  }

  eliminarProgramaSemillero(index: number) {
    const semillerosSubmodule = this.modules[1].submodules[1]; // Semilleros de investigación
    if (semillerosSubmodule.programasSemilleros) {
      semillerosSubmodule.programasSemilleros.splice(index, 1);
    }
  }

  agregarProgramaSemillero() {
    const semillerosSubmodule = this.modules[1].submodules[1]; // Semilleros de investigación
    if (semillerosSubmodule.nuevoProgramaSemillero?.codigo && semillerosSubmodule.nuevoProgramaSemillero?.nombre && semillerosSubmodule.nuevoProgramaSemillero?.descripcion) {
      if (!semillerosSubmodule.programasSemilleros) {
        semillerosSubmodule.programasSemilleros = [];
      }
      semillerosSubmodule.programasSemilleros.push({ 
        codigo: semillerosSubmodule.nuevoProgramaSemillero.codigo, 
        nombre: semillerosSubmodule.nuevoProgramaSemillero.nombre, 
        descripcion: semillerosSubmodule.nuevoProgramaSemillero.descripcion 
      });
      semillerosSubmodule.nuevoProgramaSemillero = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  // Methods for managing proyectos data
  editarTipoConvocatoria(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.tiposConvocatoria && proyectosSubmodule.tiposConvocatoria[index]) {
      console.log('Editar tipo convocatoria:', proyectosSubmodule.tiposConvocatoria[index]);
    }
  }

  eliminarTipoConvocatoria(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.tiposConvocatoria) {
      proyectosSubmodule.tiposConvocatoria.splice(index, 1);
    }
  }

  agregarTipoConvocatoria() {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.nuevoTipoConvocatoria?.codigo && proyectosSubmodule.nuevoTipoConvocatoria?.nombre && proyectosSubmodule.nuevoTipoConvocatoria?.descripcion) {
      if (!proyectosSubmodule.tiposConvocatoria) {
        proyectosSubmodule.tiposConvocatoria = [];
      }
      proyectosSubmodule.tiposConvocatoria.push({ 
        codigo: proyectosSubmodule.nuevoTipoConvocatoria.codigo, 
        nombre: proyectosSubmodule.nuevoTipoConvocatoria.nombre, 
        descripcion: proyectosSubmodule.nuevoTipoConvocatoria.descripcion 
      });
      proyectosSubmodule.nuevoTipoConvocatoria = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarConvocatoriaProyecto(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.convocatoriasProyectos && proyectosSubmodule.convocatoriasProyectos[index]) {
      console.log('Editar convocatoria proyecto:', proyectosSubmodule.convocatoriasProyectos[index]);
    }
  }

  eliminarConvocatoriaProyecto(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.convocatoriasProyectos) {
      proyectosSubmodule.convocatoriasProyectos.splice(index, 1);
    }
  }

  agregarConvocatoriaProyecto() {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.nuevaConvocatoriaProyecto?.codigo && proyectosSubmodule.nuevaConvocatoriaProyecto?.nombre && proyectosSubmodule.nuevaConvocatoriaProyecto?.descripcion) {
      if (!proyectosSubmodule.convocatoriasProyectos) {
        proyectosSubmodule.convocatoriasProyectos = [];
      }
      proyectosSubmodule.convocatoriasProyectos.push({ 
        codigo: proyectosSubmodule.nuevaConvocatoriaProyecto.codigo, 
        nombre: proyectosSubmodule.nuevaConvocatoriaProyecto.nombre, 
        descripcion: proyectosSubmodule.nuevaConvocatoriaProyecto.descripcion 
      });
      proyectosSubmodule.nuevaConvocatoriaProyecto = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarSedeProyecto(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.sedesProyectos && proyectosSubmodule.sedesProyectos[index]) {
      console.log('Editar sede proyecto:', proyectosSubmodule.sedesProyectos[index]);
    }
  }

  eliminarSedeProyecto(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.sedesProyectos) {
      proyectosSubmodule.sedesProyectos.splice(index, 1);
    }
  }

  agregarSedeProyecto() {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.nuevaSedeProyecto?.codigo && proyectosSubmodule.nuevaSedeProyecto?.nombre && proyectosSubmodule.nuevaSedeProyecto?.descripcion) {
      if (!proyectosSubmodule.sedesProyectos) {
        proyectosSubmodule.sedesProyectos = [];
      }
      proyectosSubmodule.sedesProyectos.push({ 
        codigo: proyectosSubmodule.nuevaSedeProyecto.codigo, 
        nombre: proyectosSubmodule.nuevaSedeProyecto.nombre, 
        descripcion: proyectosSubmodule.nuevaSedeProyecto.descripcion 
      });
      proyectosSubmodule.nuevaSedeProyecto = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarAreaConocimiento(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.areasConocimiento && proyectosSubmodule.areasConocimiento[index]) {
      console.log('Editar área conocimiento:', proyectosSubmodule.areasConocimiento[index]);
    }
  }

  eliminarAreaConocimiento(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.areasConocimiento) {
      proyectosSubmodule.areasConocimiento.splice(index, 1);
    }
  }

  agregarAreaConocimiento() {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.nuevaAreaConocimiento?.codigo && proyectosSubmodule.nuevaAreaConocimiento?.nombre && proyectosSubmodule.nuevaAreaConocimiento?.descripcion) {
      if (!proyectosSubmodule.areasConocimiento) {
        proyectosSubmodule.areasConocimiento = [];
      }
      proyectosSubmodule.areasConocimiento.push({ 
        codigo: proyectosSubmodule.nuevaAreaConocimiento.codigo, 
        nombre: proyectosSubmodule.nuevaAreaConocimiento.nombre, 
        descripcion: proyectosSubmodule.nuevaAreaConocimiento.descripcion 
      });
      proyectosSubmodule.nuevaAreaConocimiento = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarGrupoInvestigacionProyecto(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.gruposInvestigacionProyectos && proyectosSubmodule.gruposInvestigacionProyectos[index]) {
      console.log('Editar grupo investigación proyecto:', proyectosSubmodule.gruposInvestigacionProyectos[index]);
    }
  }

  eliminarGrupoInvestigacionProyecto(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.gruposInvestigacionProyectos) {
      proyectosSubmodule.gruposInvestigacionProyectos.splice(index, 1);
    }
  }

  agregarGrupoInvestigacionProyecto() {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.nuevoGrupoInvestigacionProyecto?.codigo && proyectosSubmodule.nuevoGrupoInvestigacionProyecto?.nombre && proyectosSubmodule.nuevoGrupoInvestigacionProyecto?.descripcion) {
      if (!proyectosSubmodule.gruposInvestigacionProyectos) {
        proyectosSubmodule.gruposInvestigacionProyectos = [];
      }
      proyectosSubmodule.gruposInvestigacionProyectos.push({ 
        codigo: proyectosSubmodule.nuevoGrupoInvestigacionProyecto.codigo, 
        nombre: proyectosSubmodule.nuevoGrupoInvestigacionProyecto.nombre, 
        descripcion: proyectosSubmodule.nuevoGrupoInvestigacionProyecto.descripcion 
      });
      proyectosSubmodule.nuevoGrupoInvestigacionProyecto = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarLineaInvestigacionGrupo(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.lineasInvestigacionGrupo && proyectosSubmodule.lineasInvestigacionGrupo[index]) {
      console.log('Editar línea investigación grupo:', proyectosSubmodule.lineasInvestigacionGrupo[index]);
    }
  }

  eliminarLineaInvestigacionGrupo(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.lineasInvestigacionGrupo) {
      proyectosSubmodule.lineasInvestigacionGrupo.splice(index, 1);
    }
  }

  agregarLineaInvestigacionGrupo() {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.nuevaLineaInvestigacionGrupo?.codigo && proyectosSubmodule.nuevaLineaInvestigacionGrupo?.nombre && proyectosSubmodule.nuevaLineaInvestigacionGrupo?.descripcion) {
      if (!proyectosSubmodule.lineasInvestigacionGrupo) {
        proyectosSubmodule.lineasInvestigacionGrupo = [];
      }
      proyectosSubmodule.lineasInvestigacionGrupo.push({ 
        codigo: proyectosSubmodule.nuevaLineaInvestigacionGrupo.codigo, 
        nombre: proyectosSubmodule.nuevaLineaInvestigacionGrupo.nombre, 
        descripcion: proyectosSubmodule.nuevaLineaInvestigacionGrupo.descripcion 
      });
      proyectosSubmodule.nuevaLineaInvestigacionGrupo = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarLineaInvestigacionInstitucional(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.lineasInvestigacionInstitucional && proyectosSubmodule.lineasInvestigacionInstitucional[index]) {
      console.log('Editar línea investigación institucional:', proyectosSubmodule.lineasInvestigacionInstitucional[index]);
    }
  }

  eliminarLineaInvestigacionInstitucional(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.lineasInvestigacionInstitucional) {
      proyectosSubmodule.lineasInvestigacionInstitucional.splice(index, 1);
    }
  }

  agregarLineaInvestigacionInstitucional() {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.nuevaLineaInvestigacionInstitucional?.codigo && proyectosSubmodule.nuevaLineaInvestigacionInstitucional?.nombre && proyectosSubmodule.nuevaLineaInvestigacionInstitucional?.descripcion) {
      if (!proyectosSubmodule.lineasInvestigacionInstitucional) {
        proyectosSubmodule.lineasInvestigacionInstitucional = [];
      }
      proyectosSubmodule.lineasInvestigacionInstitucional.push({ 
        codigo: proyectosSubmodule.nuevaLineaInvestigacionInstitucional.codigo, 
        nombre: proyectosSubmodule.nuevaLineaInvestigacionInstitucional.nombre, 
        descripcion: proyectosSubmodule.nuevaLineaInvestigacionInstitucional.descripcion 
      });
      proyectosSubmodule.nuevaLineaInvestigacionInstitucional = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarTipoProductoProyecto(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.tiposProducto && proyectosSubmodule.tiposProducto[index]) {
      console.log('Editar tipo producto proyecto:', proyectosSubmodule.tiposProducto[index]);
    }
  }

  eliminarTipoProductoProyecto(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.tiposProducto) {
      proyectosSubmodule.tiposProducto.splice(index, 1);
    }
  }

  agregarTipoProductoProyecto() {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.nuevoTipoProductoProyecto?.codigo && proyectosSubmodule.nuevoTipoProductoProyecto?.nombre && proyectosSubmodule.nuevoTipoProductoProyecto?.descripcion) {
      if (!proyectosSubmodule.tiposProducto) {
        proyectosSubmodule.tiposProducto = [];
      }
      proyectosSubmodule.tiposProducto.push({ 
        codigo: proyectosSubmodule.nuevoTipoProductoProyecto.codigo, 
        nombre: proyectosSubmodule.nuevoTipoProductoProyecto.nombre, 
        descripcion: proyectosSubmodule.nuevoTipoProductoProyecto.descripcion 
      });
      proyectosSubmodule.nuevoTipoProductoProyecto = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarTipoImpacto(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.tiposImpacto && proyectosSubmodule.tiposImpacto[index]) {
      console.log('Editar tipo impacto:', proyectosSubmodule.tiposImpacto[index]);
    }
  }

  eliminarTipoImpacto(index: number) {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.tiposImpacto) {
      proyectosSubmodule.tiposImpacto.splice(index, 1);
    }
  }

  agregarTipoImpacto() {
    const proyectosSubmodule = this.modules[1].submodules[2]; // Proyectos
    if (proyectosSubmodule.nuevoTipoImpacto?.codigo && proyectosSubmodule.nuevoTipoImpacto?.nombre && proyectosSubmodule.nuevoTipoImpacto?.descripcion) {
      if (!proyectosSubmodule.tiposImpacto) {
        proyectosSubmodule.tiposImpacto = [];
      }
      proyectosSubmodule.tiposImpacto.push({ 
        codigo: proyectosSubmodule.nuevoTipoImpacto.codigo, 
        nombre: proyectosSubmodule.nuevoTipoImpacto.nombre, 
        descripcion: proyectosSubmodule.nuevoTipoImpacto.descripcion 
      });
      proyectosSubmodule.nuevoTipoImpacto = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  // Methods for managing convocatorias data
  editarEstadoConvocatoria(index: number) {
    const convocatoriasSubmodule = this.modules[1].submodules[3]; // Convocatorias
    if (convocatoriasSubmodule.estadosConvocatorias && convocatoriasSubmodule.estadosConvocatorias[index]) {
      console.log('Editar estado convocatoria:', convocatoriasSubmodule.estadosConvocatorias[index]);
    }
  }

  eliminarEstadoConvocatoria(index: number) {
    const convocatoriasSubmodule = this.modules[1].submodules[3]; // Convocatorias
    if (convocatoriasSubmodule.estadosConvocatorias) {
      convocatoriasSubmodule.estadosConvocatorias.splice(index, 1);
    }
  }

  agregarEstadoConvocatoria() {
    const convocatoriasSubmodule = this.modules[1].submodules[3]; // Convocatorias
    if (convocatoriasSubmodule.nuevoEstadoConvocatoria?.codigo && convocatoriasSubmodule.nuevoEstadoConvocatoria?.nombre && convocatoriasSubmodule.nuevoEstadoConvocatoria?.descripcion) {
      if (!convocatoriasSubmodule.estadosConvocatorias) {
        convocatoriasSubmodule.estadosConvocatorias = [];
      }
      convocatoriasSubmodule.estadosConvocatorias.push({ 
        codigo: convocatoriasSubmodule.nuevoEstadoConvocatoria.codigo, 
        nombre: convocatoriasSubmodule.nuevoEstadoConvocatoria.nombre, 
        descripcion: convocatoriasSubmodule.nuevoEstadoConvocatoria.descripcion 
      });
      convocatoriasSubmodule.nuevoEstadoConvocatoria = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarTipoConvocatoriaParam(index: number) {
    const convocatoriasSubmodule = this.modules[1].submodules[3]; // Convocatorias
    if (convocatoriasSubmodule.tiposConvocatorias && convocatoriasSubmodule.tiposConvocatorias[index]) {
      console.log('Editar tipo convocatoria param:', convocatoriasSubmodule.tiposConvocatorias[index]);
    }
  }

  eliminarTipoConvocatoriaParam(index: number) {
    const convocatoriasSubmodule = this.modules[1].submodules[3]; // Convocatorias
    if (convocatoriasSubmodule.tiposConvocatorias) {
      convocatoriasSubmodule.tiposConvocatorias.splice(index, 1);
    }
  }

  agregarTipoConvocatoriaParam() {
    const convocatoriasSubmodule = this.modules[1].submodules[3]; // Convocatorias
    if (convocatoriasSubmodule.nuevoTipoConvocatoriaParam?.codigo && convocatoriasSubmodule.nuevoTipoConvocatoriaParam?.nombre && convocatoriasSubmodule.nuevoTipoConvocatoriaParam?.descripcion) {
      if (!convocatoriasSubmodule.tiposConvocatorias) {
        convocatoriasSubmodule.tiposConvocatorias = [];
      }
      convocatoriasSubmodule.tiposConvocatorias.push({ 
        codigo: convocatoriasSubmodule.nuevoTipoConvocatoriaParam.codigo, 
        nombre: convocatoriasSubmodule.nuevoTipoConvocatoriaParam.nombre, 
        descripcion: convocatoriasSubmodule.nuevoTipoConvocatoriaParam.descripcion 
      });
      convocatoriasSubmodule.nuevoTipoConvocatoriaParam = { codigo: '', nombre: '', descripcion: '' };
    }
  }

  editarCriterioEvaluacion(index: number) {
    const convocatoriasSubmodule = this.modules[1].submodules[3]; // Convocatorias
    if (convocatoriasSubmodule.criteriosEvaluacion && convocatoriasSubmodule.criteriosEvaluacion[index]) {
      console.log('Editar criterio evaluación:', convocatoriasSubmodule.criteriosEvaluacion[index]);
    }
  }

  eliminarCriterioEvaluacion(index: number) {
    const convocatoriasSubmodule = this.modules[1].submodules[3]; // Convocatorias
    if (convocatoriasSubmodule.criteriosEvaluacion) {
      convocatoriasSubmodule.criteriosEvaluacion.splice(index, 1);
    }
  }

  agregarCriterioEvaluacion() {
    const convocatoriasSubmodule = this.modules[1].submodules[3]; // Convocatorias
    if (convocatoriasSubmodule.nuevoCriterioEvaluacion?.codigo && convocatoriasSubmodule.nuevoCriterioEvaluacion?.nombre && convocatoriasSubmodule.nuevoCriterioEvaluacion?.puntajeMaximo !== undefined) {
      if (!convocatoriasSubmodule.criteriosEvaluacion) {
        convocatoriasSubmodule.criteriosEvaluacion = [];
      }
      convocatoriasSubmodule.criteriosEvaluacion.push({ 
        codigo: convocatoriasSubmodule.nuevoCriterioEvaluacion.codigo, 
        nombre: convocatoriasSubmodule.nuevoCriterioEvaluacion.nombre, 
        puntajeMaximo: convocatoriasSubmodule.nuevoCriterioEvaluacion.puntajeMaximo 
      });
      convocatoriasSubmodule.nuevoCriterioEvaluacion = { codigo: '', nombre: '', puntajeMaximo: 0 };
    }
  }
}
