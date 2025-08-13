# TODO: Implementar Diagrama de Gantt para Proyectos de Investigación

## Análisis del Problema
El componente de proyectos actualmente tiene una estructura básica para mostrar proyectos, pero carece de un diagrama de Gantt funcional que permita visualizar el cronograma de tareas de cada proyecto.

## Tareas Pendientes

### 1. Backend/API
- [ ] Crear endpoint para obtener datos del cronograma de tareas por proyecto
- [ ] Implementar modelo de datos para tareas con fechas de inicio/fin
- [ ] Agregar servicio para calcular duración de tareas

### 2. Frontend - Componente TypeScript
- [ ] Refactorizar el método `get tareas()` para usar datos reales del API
- [ ] Implementar servicio para obtener cronograma desde backend
- [ ] Agregar loading states mientras se cargan los datos
- [ ] Implementar manejo de errores para fallos en la carga de datos

### 3. Frontend - Template HTML
- [ ] Reemplazar el HTML estático del Gantt con un componente dinámico
- [ ] Implementar responsive design para el diagrama de Gantt
- [ ] Agregar tooltips para mostrar detalles de cada tarea
- [ ] Implementar zoom in/out para el diagrama

### 4. Estilos CSS
- [ ] Crear estilos específicos para el diagrama de Gantt
- [ ] Implementar colores diferenciados por tipo de tarea
- [ ] Agregar animaciones para transiciones suaves
- [ ] Asegurar compatibilidad con tema oscuro

### 5. Funcionalidades Adicionales
- [ ] Permitir edición de fechas de tareas desde el Gantt
- [ ] Agregar drag & drop para reordenar tareas
- [ ] Implementar exportación del Gantt a PDF/imagen
- [ ] Agregar filtros por estado de tarea

### 6. Testing
- [ ] Escribir tests unitarios para el servicio de cronograma
- [ ] Implementar tests de integración para el componente
- [ ] Verificar responsive design en diferentes dispositivos

## Dependencias Necesarias
- Librería de gráficos (Chart.js o D3.js para Gantt más avanzado)
- Servicio de exportación (jsPDF o html2canvas)

## Notas Técnicas
- El componente actual usa Bootstrap modals - considerar mantener consistencia
- Los datos de ejemplo deben ser reemplazados por llamadas al API real
- Considerar usar una librería especializada como `angular-gantt` o `dhtmlx-gantt` para funcionalidades avanzadas
