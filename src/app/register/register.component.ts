import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  name: string = '';
  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  register() {
    if (this.name === '' || this.email === '' || this.password === '') {
      alert('Please fill all fields');
      return;
    }

    alert('Registration Successful');
    this.router.navigate(['/']);
  }

}