import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FeedbackService, Feedback } from '../../services/feedback'



@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule], // Adicione FormsModule aqui
  templateUrl: './feedback.html',
  styleUrl: './feedback.scss'
})

export class FeedbackComponent implements OnInit {

  feedbacks: Feedback[] = [];
  feedbackEnviado = false; // Flag para exibir a mensagem

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit(): void {
    this.feedbackService.getFeedbacks().subscribe(data => {
      this.feedbacks = data;
    });
  }

 enviarFeedback(form: any) {
    if (form.valid) {
      const novoFeedback: Feedback = form.value;
      this.feedbackService.enviarFeedback(novoFeedback).subscribe(
        (resposta) => {
          this.feedbacks.push(resposta);
          this.feedbackEnviado = true;
          form.reset();
          setTimeout(() => this.feedbackEnviado = false, 5000);
        },
        (erro) => {
          console.error('Erro ao enviar feedback', erro);
        }
      );
    }
  }
}