import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cesta } from '../../services/cesta';

@Component({
  selector: 'app-item-cesta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item-cesta.html',
  styleUrl: './item-cesta.scss'
})
export class ItemCestaComponent {
  @Input() cesta!: Cesta;


  whatsappNumero = '5521936184534'; 

  abrirWhatsApp() {
    const mensagem = `Olá! Tenho interesse na Cesta: *${this.cesta.nome}* no valor de R$ ${this.cesta.preco.toFixed(2)}.`;
    const url = `https://wa.me/${this.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
  }
}