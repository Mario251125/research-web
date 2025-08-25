import { Routes } from '@angular/router';

export const EXTENSION_ROUTES: Routes = [
  { path: '', redirectTo: 'actividad-cultural', pathMatch: 'full' },
  {
    path: 'actividad-cultural',
    loadComponent: () =>
      import('./actividad-cultural/actividad-cultural.component')
        .then(m => m.ActividadCulturalComponent)
  }
];







