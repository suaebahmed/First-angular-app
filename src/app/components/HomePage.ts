import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  template: `
    <div class="home-container">
      <h2>Welcome to the Counter App</h2>
      <p>This is a simple Angular application demonstrating routing and components.</p>
      <div class="features">
        <h3>Features:</h3>
        <ul>
          <li>Counter functionality with increment, decrement, and reset</li>
          <li>Client-side routing with Angular Router</li>
          <li>Lazy-loaded components for better performance</li>
          <li>Responsive navigation</li>
        </ul>
      </div>

      <div class="counter">
        <h2>Count: {{count()}}</h2>
        <button (click)="increment()">Increment</button>
        <button (click)="decrement()">Decrement</button>
        <button (click)="reset()">Reset</button>
      </div>

    </div>
  `,
  styles: [`
    .home-container {
      padding: 20px;
      
      h2 {
        color: #2c3e50;
        margin-bottom: 15px;
      }
      
      p {
        color: #555;
        font-size: 1.1em;
        line-height: 1.6;
      }
      
      .features {
        margin-top: 30px;
        padding: 20px;
        background: #f8f9fa;
        border-radius: 8px;
        
        h3 {
          color: #3498db;
          margin-top: 0;
        }
        
        ul {
          list-style-type: none;
          padding-left: 0;
          
          li {
            padding: 8px 0;
            color: #555;
            
            &:before {
              content: "✓ ";
              color: #27ae60;
              font-weight: bold;
              margin-right: 8px;
            }
          }
        }
      }
      
        .counter {
            background: #fff;
            padding: 20px;
            border: 2px solid #ddd;
            border-radius: 8px;
            margin-bottom: 20px;
            
            h2 {
                margin-top: 0;
                color: #2c3e50;
            }
            
            button {
                margin-right: 10px;
                padding: 10px 20px;
                background: #3498db;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                
                &:hover {
                    background: #2980b9;
                }
            }
        }
    }
  `]
})
export class HomePageComponent {
  count = signal(0);
  increment = () => this.count.set(this.count() + 1);
  decrement = () => this.count.set(this.count() - 1);
  reset = () => this.count.set(0);

}
