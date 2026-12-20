import { Injectable } from '@angular/core';

export interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  estado: string;
  propietario: string;
  historial: string;
}

@Injectable({ providedIn: 'root' })
export class PetsService {
  private mascotas: Mascota[] = [
    {
      id: 1,
      nombre: 'Rocky',
      especie: 'Perro (Golden Retriever)',
      estado: 'Estable',
      propietario: 'María López',
      historial: 'Vacunación anual completa. Sin alergias reportadas.',
    },
    {
      id: 2,
      nombre: 'Luna',
      especie: 'Gato (Siamés)',
      estado: 'Observación',
      propietario: 'Carlos Pérez',
      historial: 'Control post-operatorio de esterilización.',
    },
    {
      id: 3,
      nombre: 'Max',
      especie: 'Perro (Bulldog)',
      estado: 'Urgente',
      propietario: 'Sofía Fernández',
      historial: 'Ingresado por posible intoxicación alimentaria.',
    },
  ];

  getMascotas(): Mascota[] {
    return this.mascotas;
  }

  getMascotaById(id: number): Mascota | undefined {
    return this.mascotas.find((m) => m.id === id);
  }

  agregarAleatorio(): Mascota {
    const id = this.mascotas.length + 1;
    const nombres = ['Simba', 'Coco', 'Bella', 'Toby', 'Milo'];
    const especies = ['Gato (Tabby)', 'Perro (Pug)', 'Perro (Beagle)', 'Conejo', 'Gato (Persa)'];
    const propietarios = ['Lucía Gómez', 'Andrés Ruiz', 'Diana Torres', 'Juan Díaz'];
    const estados = ['Estable', 'Observación', 'Alta'];

    const nueva: Mascota = {
      id,
      nombre: nombres[id % nombres.length],
      especie: especies[id % especies.length],
      estado: estados[id % estados.length],
      propietario: propietarios[id % propietarios.length],
      historial: 'Ingreso rutinario registrado vía Pull to Refresh.',
    };
    this.mascotas.unshift(nueva);
    return nueva;
  }
}
