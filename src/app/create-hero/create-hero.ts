import { Component } from '@angular/core';
import { ApiService } from '../services/api';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-hero',
  imports: [FormsModule],
  templateUrl: './create-hero.html',
  styleUrl: './create-hero.scss',
})
export class CreateHero {
  name = '';
  power = '';
  points = 0;

  constructor(private api: ApiService) {}

  createHero() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const hero = {
      name: this.name,
      power: this.power,
      points: this.points,
      user_id: user.id
    };

    this.api.createHero(hero).subscribe({
      next: () => alert('Herói criado!'),
      error: (err) => console.log(err)
    });
  }
}