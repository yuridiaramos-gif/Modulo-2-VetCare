import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { PetsService, Mascota } from '../services/pets.service';

@Component({
  selector: 'ns-detail',
  templateUrl: './detail.component.html',
})
export class DetailComponent implements OnInit {
  mascota: Mascota | undefined;

  constructor(
    private route: ActivatedRoute,
    private petsService: PetsService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.mascota = this.petsService.getMascotaById(id);
  }

  volver(): void {
    this.routerExtensions.back();
  }
}
