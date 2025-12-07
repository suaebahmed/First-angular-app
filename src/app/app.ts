import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-container">
      <nav>
        <h1>Angular App</h1>
        <div class="nav-links">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
          <a routerLink="/ngrx" routerLinkActive="active">NgRx Demo</a>
          <a routerLink="/posts" routerLinkActive="active">Posts (Effects)</a>
          <a routerLink="/about" routerLinkActive="active">About</a>
          <a routerLink="/contact" routerLinkActive="active">Contact</a>
          <a routerLink="/loading" routerLinkActive="active">Loading</a>
          <a routerLink="/invalid" routerLinkActive="active">Test 404</a>
        </div>
      </nav>
      
      <router-outlet/>
    </div>
  `,
  styleUrl: './app.scss'
})
export class App {

  constructor() {
    console.log('App component initialized');
  }
}
