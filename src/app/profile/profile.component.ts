import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {

  user: any = {};
  score: number = 0;

  constructor(private router: Router) {

    this.user = JSON.parse(localStorage.getItem('loggedInUser') || '{}');
    this.score = Number(localStorage.getItem('score')) || 0;

  }

  goDashboard() {
    this.router.navigate(['/dashboard']);
  }

  logout() {

    localStorage.removeItem('loggedInUser');

    this.router.navigate(['/']);

  }

}