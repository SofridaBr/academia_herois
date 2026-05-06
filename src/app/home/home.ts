import { Component } from '@angular/core';
import { ApiService } from '../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [FormsModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  
  heroes: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadHeroes();
  }

  loadHeroes() {
    this.api.getHeroes().subscribe((data: any) => {
      this.heroes = data;
    });
  }

  deleteHero(id: number) {
    this.api.deleteHero(id).subscribe(() => {
      this.loadHeroes();
    });
  }
}
