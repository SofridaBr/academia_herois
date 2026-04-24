import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {

  constructor(private router: Router) {}

  goToRegister() {
    this.router.navigate(['/register']);
  }

}