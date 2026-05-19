import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';

import { EstudiantesComponent } from './estudiantes.component';
import { EstudiantesService } from '../../services/estudiantes.service';
import { Estudiante } from '../../interfaces/estudiante.interface';

describe('EstudiantesComponent', () => {
  let component: EstudiantesComponent;
  let fixture: ComponentFixture<EstudiantesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EstudiantesComponent],
      imports: [ReactiveFormsModule],
      providers: [
        {
          provide: EstudiantesService,
          useValue: {
            getAll: () => of([]),
            create: () => of({} as Estudiante),
            update: () => of({} as Estudiante),
            delete: () => of(undefined)
          }
        }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstudiantesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
