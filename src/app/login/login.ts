import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../services/api';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {
  email = '';
  password = '';
  constructor(private router: Router, private api: ApiService) {}

  goToRegister() {
    this.router.navigate(['/register']);
  }

  login() {
    this.api.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res: any) => {
        alert('Login OK');

        // salvar usuário
        localStorage.setItem('user', JSON.stringify(res.user));

        this.router.navigate(['/home']);
      },
      error: () => {
        alert('Login inválido');
      }
    });
  }

}