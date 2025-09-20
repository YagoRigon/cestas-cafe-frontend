import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Opcional: Crie uma interface para tipar os dados
export interface Cesta {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  imagemUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class CestaService {

  private apiUrl = 'assets/cestas.json';

  constructor(private http: HttpClient) { }

  getCestas(): Observable<Cesta[]> {
    return this.http.get<Cesta[]>(this.apiUrl);
  }
}