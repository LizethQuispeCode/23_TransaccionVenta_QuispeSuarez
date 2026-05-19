import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import { Estudiante } from '../../interfaces/estudiante.interface';
import { EstudiantesService } from '../../services/estudiantes.service';

@Component({
  selector: 'app-estudiantes',
  standalone: false,
  templateUrl: './estudiantes.component.html',
  styleUrls: ['./estudiantes.component.css']
})
export class EstudiantesComponent implements OnInit {

  /* FORMULARIO */
  estudianteForm: FormGroup;

  /* LISTA */
  estudiantes: Estudiante[] = [];

  /* EDITAR */
  editando = false;

  estudianteEditandoId: number | null = null;

  private ultimoIdTemporal = 3;

  carreras = [
    'Ingeniería de Sistemas',
    'Diseño Gráfico',
    'Marketing',
    'Administración',
    'Contabilidad',
    'Arquitectura'
  ];

  constructor(
    private fb: FormBuilder,
    private estudianteService: EstudiantesService
  ) {

    this.estudianteForm = this.fb.group({

      nombre: ['', [Validators.required, Validators.minLength(3)]],
      apellido: ['', [Validators.required]],
      correo: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]],
      edad: ['', [Validators.required, Validators.min(15), Validators.max(100)]],
      carrera: ['', [Validators.required]],
      codigo: ['', [Validators.required, Validators.minLength(5)]],
      direccion: ['', [Validators.required, Validators.minLength(10)]]

    });

  }

  ngOnInit(): void {
    this.cargarEstudiantes();
  }

  get nombreControl(): AbstractControl | null {
    return this.estudianteForm.get('nombre');
  }

  get apellidoControl(): AbstractControl | null {
    return this.estudianteForm.get('apellido');
  }

  get correoControl(): AbstractControl | null {
    return this.estudianteForm.get('correo');
  }

  get telefonoControl(): AbstractControl | null {
    return this.estudianteForm.get('telefono');
  }

  get edadControl(): AbstractControl | null {
    return this.estudianteForm.get('edad');
  }

  get carreraControl(): AbstractControl | null {
    return this.estudianteForm.get('carrera');
  }

  get codigoControl(): AbstractControl | null {
    return this.estudianteForm.get('codigo');
  }

  get direccionControl(): AbstractControl | null {
    return this.estudianteForm.get('direccion');
  }

  get formEstado(): string {
    if (this.estudianteForm.valid) {
      return 'Formulario válido';
    }

    if (this.estudianteForm.dirty) {
      return 'Hay cambios sin guardar';
    }

    return 'Formulario en espera';
  }

  /* GUARDAR */
  guardarEstudiante(): void {

    if (this.estudianteForm.invalid) {
      this.estudianteForm.markAllAsTouched();
      return;
    }

    const estudianteForm = this.estudianteForm.value;
    const estudiante: Estudiante = {
      id: this.editando && this.estudianteEditandoId !== null
        ? this.estudianteEditandoId
        : ++this.ultimoIdTemporal,
      nombre: estudianteForm.nombre.trim(),
      apellido: estudianteForm.apellido.trim(),
      correo: estudianteForm.correo.trim().toLowerCase(),
      telefono: estudianteForm.telefono.trim(),
      edad: Number(estudianteForm.edad),
      carrera: estudianteForm.carrera,
      codigo: estudianteForm.codigo.trim().toUpperCase(),
      direccion: estudianteForm.direccion.trim()
    };

    if (this.editando) {

      if (this.estudianteEditandoId === null) {
        return;
      }

      this.estudianteService.update(this.estudianteEditandoId, estudiante).subscribe({
        next: () => {
          this.finalizarOperacion();
        }
      });

    } else {

      this.estudianteService.create(estudiante).subscribe({
        next: () => {
          this.finalizarOperacion();
        }
      });

    }

  }

  /* EDITAR */
  editarEstudiante(estudiante: Estudiante): void {

    this.editando = true;

    this.estudianteEditandoId = estudiante.id ?? null;

    this.estudianteForm.patchValue({
      nombre: estudiante.nombre,
      apellido: estudiante.apellido,
      correo: estudiante.correo,
      telefono: estudiante.telefono,
      edad: estudiante.edad,
      carrera: estudiante.carrera,
      codigo: estudiante.codigo,
      direccion: estudiante.direccion
    });

    this.estudianteForm.markAsPristine();
    this.estudianteForm.markAsUntouched();

  }

  /* CANCELAR EDICIÓN */
  cancelarEdicion(): void {

    this.editando = false;

    this.estudianteEditandoId = null;

    this.estudianteForm.reset();
    this.estudianteForm.markAsPristine();
    this.estudianteForm.markAsUntouched();

  }

  /* ELIMINAR */
  eliminarEstudiante(estudiante: Estudiante): void {

    if (estudiante.id === undefined) {
      return;
    }

    this.estudianteService.delete(estudiante.id).subscribe({
      next: () => {
        if (this.estudianteEditandoId === estudiante.id) {
          this.cancelarEdicion();
        }

        this.cargarEstudiantes();
      }
    });

  }

  cargarEstudiantes(): void {
    this.estudianteService.getAll().subscribe({
      next: (data) => {
        this.estudiantes = data;
        this.ultimoIdTemporal = this.estudiantes.reduce((maximo, item) => {
          return Math.max(maximo, item.id ?? 0);
        }, 0);
      },
      error: () => {
        this.estudiantes = [];
      }
    });
  }

  finalizarOperacion(): void {
    this.cargarEstudiantes();
    this.cancelarEdicion();
  }

  /* VALIDAR CAMPO */
  campoInvalido(nombreCampo: string): boolean {
    const control = this.estudianteForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  /* CLASE VISUAL */
  obtenerClaseCampo(nombreCampo: string): string {
    const control = this.estudianteForm.get(nombreCampo);

    if (!control) {
      return '';
    }

    if (control.valid && (control.dirty || control.touched)) {
      return 'campo-exitoso';
    }

    if (control.invalid && (control.dirty || control.touched)) {
      return 'campo-error';
    }

    return '';
  }

  /* MENSAJES DE ERROR */
  obtenerMensajeError(nombreCampo: string): string {
    const control = this.estudianteForm.get(nombreCampo);

    if (!control || !control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return 'Campo obligatorio';
    }

    if (control.errors['email']) {
      return 'Correo inválido';
    }

    if (control.errors['minlength']) {
      const longitudMinima = control.errors['minlength'].requiredLength;
      return `Mínimo ${longitudMinima} caracteres`;
    }

    if (control.errors['maxlength']) {
      const longitudMaxima = control.errors['maxlength'].requiredLength;
      return `Máximo ${longitudMaxima} caracteres`;
    }

    if (control.errors['min']) {
      return `El valor mínimo es ${control.errors['min'].min}`;
    }

    if (control.errors['max']) {
      return `El valor máximo es ${control.errors['max'].max}`;
    }

    if (control.errors['pattern']) {
      if (nombreCampo === 'telefono') {
        return 'Solo números y 9 dígitos';
      }

      return 'Formato inválido';
    }

    return 'Valor inválido';
  }

}