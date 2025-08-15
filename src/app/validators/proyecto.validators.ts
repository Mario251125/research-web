import { AbstractControl, ValidationErrors, ValidatorFn, FormGroup } from '@angular/forms';

export class ProyectoValidators {
  // Validador para fechas
  static dateRangeValidator(startDateField: string, endDateField: string): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const startDate = formGroup.get(startDateField)?.value;
      const endDate = formGroup.get(endDateField)?.value;

      if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
        return { dateRange: true };
      }
      return null;
    };
  }

  // Validador para números positivos
  static positiveNumber(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value !== null && value !== undefined && value <= 0) {
        return { positiveNumber: true };
      }
      return null;
    };
  }

  // Validador para presupuesto máximo
  static maxBudget(maxAmount: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value !== null && value !== undefined && value > maxAmount) {
        return { maxBudget: { max: maxAmount, actual: value } };
      }
      return null;
    };
  }

  // Validador para duración máxima
  static maxDuration(maxMonths: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value !== null && value !== undefined && value > maxMonths) {
        return { maxDuration: { max: maxMonths, actual: value } };
      }
      return null;
    };
  }

  // Validador para email
  static email(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const value = control.value;
      if (value && !emailRegex.test(value)) {
        return { email: true };
      }
      return null;
    };
  }

  // Validador para teléfono
  static phone(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const phoneRegex = /^\+?[\d\s-()]+$/;
      const value = control.value;
      if (value && !phoneRegex.test(value)) {
        return { phone: true };
      }
      return null;
    };
  }

  // Validador para URL
  static url(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
      const value = control.value;
      if (value && !urlRegex.test(value)) {
        return { url: true };
      }
      return null;
    };
  }

  // Validador para campos requeridos en arrays
  static arrayRequired(minLength: number = 1): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value || !Array.isArray(value) || value.length < minLength) {
        return { arrayRequired: { requiredLength: minLength, actualLength: value?.length || 0 } };
      }
      return null;
    };
  }

  // Validador para archivos
  static fileRequired(allowedTypes?: string[]): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const file = control.value;
      
      if (!file) {
        return { fileRequired: true };
      }

      if (allowedTypes && file instanceof File) {
        const fileType = file.type;
        const isAllowed = allowedTypes.some(type => fileType.includes(type));
        
        if (!isAllowed) {
          return { fileType: { allowedTypes, actualType: fileType } };
        }
      }

      return null;
    };
  }

  // Validador para tamaño de archivo
  static maxFileSize(maxSizeInMB: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const file = control.value;
      
      if (file instanceof File) {
        const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
        if (file.size > maxSizeInBytes) {
          return { maxFileSize: { maxSize: maxSizeInMB, actualSize: file.size / (1024 * 1024) } };
        }
      }

      return null;
    };
  }
}
