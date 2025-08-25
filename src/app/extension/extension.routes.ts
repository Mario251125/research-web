import { Routes } from '@angular/router';

export const EXTENSION_ROUTES: Routes = [
  { path: '', redirectTo: 'actividad-cultural', pathMatch: 'full' },
  
  {
    path: 'actividad-cultural',
    loadComponent: () =>
      import('./actividad-cultural/actividad-cultural.component')
        .then(m => m.ActividadCulturalComponent)
  },

  { path: 'ace', loadComponent: () => import('./ace/ece.component').then(m => m.EceComponent), title: 'Estrategias C&E' },
  { path: 'consultoria', loadComponent: () => import('./consultoria/consultoria.component').then(m => m.ConsultoriaComponent), title: 'Consultoria' }
];



