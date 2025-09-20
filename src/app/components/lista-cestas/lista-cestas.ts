import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cesta, CestaService } from '../../services/cesta';
import { ItemCestaComponent } from '../item-cesta/item-cesta';

@Component({
  selector: 'app-lista-cestas',
  standalone: true,
  imports: [CommonModule, ItemCestaComponent],
  templateUrl: './lista-cestas.html',
  styleUrl: './lista-cestas.scss'
})
export class ListaCestasComponent implements OnInit {

  cestas: Cesta[] = [];

  constructor(private cestaService: CestaService) {}

  ngOnInit(): void {
    this.cestaService.getCestas().subscribe(data => {
      this.cestas = data;
    });
  }
}