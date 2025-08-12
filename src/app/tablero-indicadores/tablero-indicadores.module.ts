import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvestigacionDashboardComponent } from './investigacion-dashboard.component';
import { ResearchIndicatorsDashboardComponent } from './components/research-indicators-dashboard.component';
import { DistinctionsPanelComponent } from './components/distinctions-panel.component';
import { SemillerosPanelComponent } from './components/semilleros-panel.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    FormsModule,
    InvestigacionDashboardComponent,
    ResearchIndicatorsDashboardComponent,
    DistinctionsPanelComponent,
    SemillerosPanelComponent
  ],
  exports: [
    InvestigacionDashboardComponent
  ]
})
export class TableroIndicadoresModule { }
