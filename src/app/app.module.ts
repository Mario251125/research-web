import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// importa el módulo de extensión
import { ExtensionModule } from './extension/extension.module';

@NgModule({
  declarations: [
    AppComponent // 🚨 aquí **NO** pongas ActividadCulturalComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ExtensionModule // ⬅️ aquí se cargan FormsModule y ReactiveFormsModule también
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}