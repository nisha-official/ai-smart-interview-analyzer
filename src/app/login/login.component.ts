import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private router: Router) { }

  login() {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter email and password';
      return;
    }

    if (!emailPattern.test(this.email)) {
      this.errorMessage = 'Please enter a valid email address';
      return;
    }

    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (
      user.email === this.email &&
      user.password === this.password
    ) {

      localStorage.setItem('loggedInUser', JSON.stringify(user));

      this.errorMessage = '';

      this.router.navigate(['/dashboard']);

    } else {

      this.errorMessage = 'Invalid Email or Password';

    }

  }

}