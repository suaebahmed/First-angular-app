import { Component } from '@angular/core';

@Component({
  selector: 'app-page-not-found',
  imports: [],
  template: `
    <div class="not-found-container">
      <h2>404 - Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
    </div>
  `,
  styles: [
    `
      .not-found-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 40px;
        text-align: center;
      }
      h2 {
        color: #e74c3c;
        font-size: 2em;
        margin-bottom: 10px;
      }
      p {
        color: #7f8c8d;
        font-size: 1.2em;
      }
    `
  ]
})
export class PageNotFoundComponent {

}
