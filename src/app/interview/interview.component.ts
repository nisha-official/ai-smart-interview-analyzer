import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-interview',
  templateUrl: './interview.component.html',
  styleUrls: ['./interview.component.css']
})
export class InterviewComponent {

  answer: string = '';
  score: number = 0;
  answered: number = 0;

  constructor(private router: Router) {

    this.score = 0;
    this.answered = 0;

    localStorage.removeItem('score');
    localStorage.removeItem('answered');
  }

  questions: string[] = [
    "Tell me about yourself?",
    "What are your strengths?",
    "Why should we hire you?",
    "What is your weakness?",
    "Where do you see yourself in 5 years?"
  ];

  index = 0;

  get currentQuestion() {
    return this.questions[this.index];
  }

  nextQuestion() {

    // ❌ Empty answer not allowed
    if (this.answer.trim() === '') {
      alert('Please enter your answer before going to the next question.');
      return;
    }

    // ✅ Count answered question
    this.answered++;

    // ✅ Score logic
    if (this.answer.trim().length >= 30) {
      this.score += 20;
    } else if (this.answer.trim().length >= 15) {
      this.score += 15;
    } else {
      this.score += 10;
    }

    localStorage.setItem('answered', this.answered.toString());
    localStorage.setItem('score', this.score.toString());

    this.answer = '';

    if (this.index < this.questions.length - 1) {
      this.index++;
    } else {
      alert('All questions completed. Click "End Interview".');
    }
  }

  endInterview() {

    localStorage.setItem('answered', this.answered.toString());
    localStorage.setItem('score', this.score.toString());

    this.router.navigate(['/result']);
  }

}