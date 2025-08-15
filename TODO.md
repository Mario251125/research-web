# Research Project Management System - Implementation Plan

## Overview
This is a comprehensive Angular-based research project management system for San Martin University that handles project registration, validation, and management for research initiatives.

## Current Status Analysis

### Files Analyzed:
- `src/app/models/proyecto.models.ts` - Data models for projects, researchers, students, etc.
- `src/app/components/proyecto-form/proyecto-form.component.ts` - Main project form component
- `src/app/validators/proyecto.validators.ts` - Custom validation rules

### Identified Issues:
1. **Form Structure Mismatch**: The form structure in `proyecto-form.component.ts` doesn't match the actual `Proyecto` model structure
2. **Missing FormArrays**: Critical arrays like `investigadores`, `estudiantes`, `lugaresEjecucion`, etc. are not properly implemented
3. **Validation Gaps**: Some model fields lack corresponding form validation
4. **Data Mapping Issues**: Patch methods don't correctly map to the model structure

## Implementation Plan

### Phase 1: Fix Form Structure (Priority: HIGH)
- [ ] Update `proyecto-form.component.ts` to match actual `Proyecto` model
- [ ] Implement missing FormArrays for:
  - `investigadores` (Investigador[])
  - `estudiantes` (Estudiante[])
  - `lugaresEjecucion` (LugarEjecucion[])
  - `resultadosEsperados` (ResultadoEsperado[])
  - `presupuestos` (Presupuesto[])
  - `impactos` (Impacto[])
  - `actividades` (Actividad[])
- [ ] Update form initialization to include all required fields

### Phase 2: Add Missing Validators (Priority: HIGH)
- [ ] Create validators for:
  - Investigador fields (email, phone, identification)
  - Estudiante fields (email, phone, identification)
  - LugarEjecucion required fields
  - ResultadoEsperado fields
  - Presupuesto positive values
  - Impacto fields
  - Actividad date ranges

### Phase 3: Implement Proper Data Mapping (Priority: MEDIUM)
- [ ] Fix `patchFormValues()` method to correctly map Proyecto data
- [ ] Update `prepareFormData()` to handle complex objects
- [ ] Ensure file uploads work with FormData

### Phase 4: UI/UX Enhancements (Priority: MEDIUM)
- [ ] Create dynamic form sections for arrays
- [ ] Add "Add/Remove" buttons for array items
- [ ] Implement proper error messages
- [ ] Add loading states for form submissions

### Phase 5: Testing & Validation (Priority: LOW)
- [ ] Test form validation for all fields
- [ ] Test data mapping for create/edit modes
- [ ] Test file uploads
- [ ] Test form submission

## Detailed Implementation Steps

### Step 1: Fix Form Structure
```typescript
// Update initializeForm() to include:
- investigadores: FormArray with proper Investigador structure
- estudiantes: FormArray with proper Estudiante structure
- lugaresEjecucion: FormArray with LugarEjecucion structure
- resultadosEsperados: FormArray with ResultadoEsperado structure
- presupuestos: FormArray with Presupuesto structure
- impactos: FormArray with Impacto structure
- actividades: FormArray with Actividad structure
```

### Step 2: Add Missing Form Controls
- Add missing fields like `objetivosEspecificos`, `metodologia`, etc.
- Ensure all Proyecto model properties have corresponding form controls

### Step 3: Update Validation Rules
- Add validation for nested objects (Investigador, Estudiante, etc.)
- Implement custom validators for complex validation rules
- Add async validators for unique email/identification checks

### Step 4: Fix Data Mapping
- Update patchFormValues() to correctly map all Proyecto properties
- Ensure prepareFormData() serializes complex objects correctly
- Handle file attachments properly

## Next Steps
1. Start with Phase 1 - fixing the form structure
2. Create proper FormArray implementations
3. Add missing validators
4. Test the complete flow

## Files to Modify:
1. `src/app/components/proyecto-form/proyecto-form.component.ts` - Main fixes
2. `src/app/validators/proyecto.validators.ts` - Additional validators
3. `src/app/components/proyecto-form/proyecto-form.component.html` - Update template
4. Potentially create new sub-components for complex arrays
