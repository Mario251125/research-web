import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ActividadCulturalComponent } from './actividad-cultural.component';

describe('ActividadCulturalComponent', () => {
  let component: ActividadCulturalComponent;
  let fixture: ComponentFixture<ActividadCulturalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Como el componente es standalone, se importa directamente aquí.
      imports: [
        ActividadCulturalComponent,
        ReactiveFormsModule,
        // NoopAnimationsModule es útil para evitar problemas con las animaciones de Angular Material en las pruebas.
        NoopAnimationsModule 
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActividadCulturalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});