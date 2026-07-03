import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-interview',
  templateUrl: './interview.component.html',
  styleUrls: ['./interview.component.css']
})
export class InterviewComponent {

  constructor(private router: Router) {}

  questions: string[] = [
    "Tell me about yourself?",
    "What are your strengths?",
    "Why should we hire you?",
    "What is your weakness?"
  ];

  index = 0;

  get currentQuestion() {
    return this.questions[this.index];
  }

  nextQuestion() {
    if (this.index < this.questions.length - 1) {
      this.index++;
    } else {
      alert("No more questions");
    }
  }

 endInterview() {
  this.router.navigate(['/result']);
  }
}