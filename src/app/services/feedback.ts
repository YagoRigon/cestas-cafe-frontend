// src/app/services/feedback.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Feedback {
  nome: string;
  mensagem: string;
  estrelas: number;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {

  // URL da sua API em .NET
  private apiUrl = 'http://localhost:5277/api/feedbacks';

  constructor(private http: HttpClient) { }

  getFeedbacks(): Observable<Feedback[]> {
    return this.http.get<Feedback[]>(this.apiUrl);
  }

  // Novo método para ENVIAR feedback
  enviarFeedback(feedback: Feedback): Observable<Feedback> {    
    return this.http.post<Feedback>(this.apiUrl, feedback);
  }

}