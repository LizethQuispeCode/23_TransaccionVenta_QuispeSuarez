import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Estudiante } from '../interfaces/estudiante.interface';

@Injectable({
  providedIn: 'root'
})
export class EstudiantesService {

  private readonly storageKey = 'studentcrud-estudiantes';
  private readonly seedData: Estudiante[] = [
    {
      id: 1,
      nombre: 'Ana',
      apellido: 'Torres',
      correo: 'ana.torres@demo.com',
      telefono: '987654321',
      edad: 21,
      carrera: 'Ingeniería de Sistemas',
      codigo: 'EST-1001',
      direccion: 'Av. Los Álamos 123'
    },
    {
      id: 2,
      nombre: 'Luis',
      apellido: 'Paredes',
      correo: 'luis.paredes@demo.com',
      telefono: '912345678',
      edad: 23,
      carrera: 'Administración',
      codigo: 'EST-1002',
      direccion: 'Jr. Las Flores 456'
    },
    {
      id: 3,
      nombre: 'María',
      apellido: 'Rojas',
      correo: 'maria.rojas@demo.com',
      telefono: '998877665',
      edad: 19,
      carrera: 'Marketing',
      codigo: 'EST-1003',
      direccion: 'Calle Primavera 789'
    }
  ];

  constructor() {
    this.ensureSeedData();
  }

  getAll(): Observable<Estudiante[]> {
    return new Observable<Estudiante[]>((observer) => {
      observer.next(this.readStorage());
      observer.complete();
    });
  }

  create(estudiante: Estudiante): Observable<Estudiante> {
    return new Observable<Estudiante>((observer) => {
      const estudiantes = this.readStorage();
      const nuevoEstudiante: Estudiante = {
        ...estudiante,
        id: this.nextId(estudiantes)
      };

      estudiantes.unshift(nuevoEstudiante);
      this.writeStorage(estudiantes);

      observer.next(nuevoEstudiante);
      observer.complete();
    });
  }

  update(id: number, estudiante: Estudiante): Observable<Estudiante> {
    return new Observable<Estudiante>((observer) => {
      const estudiantes = this.readStorage();
      const index = estudiantes.findIndex((item) => item.id === id);

      if (index === -1) {
        observer.error(new Error('Estudiante no encontrado'));
        return;
      }

      const estudianteActualizado: Estudiante = {
        ...estudiantes[index],
        ...estudiante,
        id
      };

      estudiantes[index] = estudianteActualizado;
      this.writeStorage(estudiantes);

      observer.next(estudianteActualizado);
      observer.complete();
    });
  }

  delete(id: number): Observable<void> {
    return new Observable<void>((observer) => {
      const estudiantes = this.readStorage().filter((item) => item.id !== id);
      this.writeStorage(estudiantes);
      observer.next();
      observer.complete();
    });
  }

  private ensureSeedData(): void {
    if (this.readStorage().length === 0) {
      this.writeStorage(this.seedData);
    }
  }

  private readStorage(): Estudiante[] {
    const rawValue = localStorage.getItem(this.storageKey);

    if (!rawValue) {
      return [];
    }

    try {
      return JSON.parse(rawValue) as Estudiante[];
    } catch {
      return [];
    }
  }

  private writeStorage(estudiantes: Estudiante[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(estudiantes));
  }

  private nextId(estudiantes: Estudiante[]): number {
    return estudiantes.length === 0
      ? 1
      : Math.max(...estudiantes.map((item) => item.id ?? 0)) + 1;
  }
}