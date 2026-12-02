import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-about-component',
  styleUrl: './about-component.css',
  templateUrl: './about-component.html',
})
export class AboutComponent {
    developer = {
    name: 'Dóra Boglárka',
    project: 'latogatos',
    role: 'Szoft 2 N',
    date: '2026-12-02',
    github: 'https://github.com/kalae1337',
  };
}
