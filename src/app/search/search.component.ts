import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { action } from '@nativescript/core';
import { Toast } from '@nativescript-community/ui-toasts';
import { PetsService, Mascota } from '../services/pets.service';

@Component({
  selector: 'ns-search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  textoBusqueda = '';
  mascotas: Mascota[] = [];

  constructor(
    private petsService: PetsService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.mascotas = this.petsService.getMascotas();
  }

  get mascotasFiltradas(): Mascota[] {
    const filtro = this.textoBusqueda.trim().toLowerCase();
    if (!filtro) {
      return this.mascotas;
    }
    return this.mascotas.filter(
      (m) =>
        m.nombre.toLowerCase().includes(filtro) ||
        m.especie.toLowerCase().includes(filtro) ||
        m.estado.toLowerCase().includes(filtro)
    );
  }

  irADetalle(mascota: Mascota): void {
    this.routerExtensions.navigate(['/detail', mascota.id]);
  }

  onPullRefresh(args: any): void {
    const pullRefresh = args.object;
    setTimeout(() => {
      const nueva = this.petsService.agregarAleatorio();
      this.mascotas = [...this.petsService.getMascotas()];
      pullRefresh.refreshing = false;
      this.mostrarToast(`Nueva admisión: ${nueva.nombre} (${nueva.especie})`);
    }, 900);
  }

  cambiarEstado(mascota: Mascota): void {
    action({
      title: 'Actualizar Estado Clínico',
      message: `Paciente: ${mascota.nombre}. Estado actual: ${mascota.estado}`,
      cancelButtonText: 'Cancelar',
      actions: ['Estable', 'Observación', 'Urgente', 'Alta'],
    }).then((result) => {
      if (result && result !== 'Cancelar') {
        mascota.estado = result;
        this.mostrarToast(`Estado de ${mascota.nombre} cambiado a ${result}`);
      }
    });
  }

  onGestoYAnimacion(args: any): void {
    const vista = args.object;
    vista
      .animate({
        rotate: 360,
        backgroundColor: '#0d9488',
        duration: 500,
      })
      .then(() => {
        vista.rotate = 0;
        vista.backgroundColor = '#ccfbf1';
        this.mostrarToast('¡Alerta de paciente notificada!');
      })
      .catch(() => {
        vista.rotate = 0;
      });
  }

  mostrarToast(mensaje: string): void {
    Toast.makeText(mensaje).show();
  }
}
