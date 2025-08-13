import { importProvidersFrom, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './interceptors/auth.interceptor';

import { CrearUsuarioComponent } from './crear-usuario/crear-usuario.component';
import { GruposInvestigacionParametrizacionComponent } from './administracion/parametrizacion/grupos-investigacion-parametrizacion.component';

import { routes } from './app.routes';

import { InvestigacionModule } from './investigacion/investigacion.module';

@NgModule({
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    RouterModule.forRoot(routes),
    InvestigacionModule,
    CrearUsuarioComponent,
    GruposInvestigacionParametrizacionComponent
  ],
  providers: [
    provideHttpClient(withInterceptors([authInterceptor]))
  ],
  bootstrap: []
})
export class AppModule { }

export function bootstrap() {
  throw new Error('bootstrapApplication is not available. Please use traditional Angular bootstrap method.');
}
