import { Component } from '@angular/core';
import { ApiService } from '../services/api';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register{

  name = '';
  email = '';
  password = '';

  constructor(private api: ApiService) {}

  register() {
    const data = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.api.register(data).subscribe({
      next: (res) => {
        alert('Usuário cadastrado!');
      },
      error: (err) => {
        alert('Erro ao cadastrar');
        console.log(err);
      }
    });
  }
}
