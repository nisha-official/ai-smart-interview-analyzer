import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-result',
  templateUrl: './result.component.html',
  styleUrls: ['./result.component.css']
})
export class ResultComponent {

  score: number = 0;
  answered: number = 0;
  resultMessage: string = '';

  constructor(private router: Router) {

    this.score = Number(localStorage.getItem('score')) || 0;
    this.answered = Number(localStorage.getItem('answered')) || 0;

    if (this.score >= 50) {
      this.resultMessage = '🎉 Congratulations! You Passed';
    } else {
      this.resultMessage = '💪 Better Luck Next Time!';
    }
  }

  goDashboard() {
    this.router.navigate(['/dashboard']);
  }

  goProfile() {
    this.router.navigate(['/profile']);
  }

}