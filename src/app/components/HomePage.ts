import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home-container">
      <h2>🎓 Angular Learning Hub</h2>
      <p>Welcome! This app demonstrates advanced Angular concepts with hands-on examples.</p>
      
      <div class="learning-paths">
        <div class="path-card">
          <h3>🎯 NgRx Store</h3>
          <p>Learn centralized state management with Actions, Reducers, and Selectors</p>
          <a routerLink="/ngrx" class="learn-btn">Explore NgRx →</a>
        </div>

        <div class="path-card">
          <h3>🌐 NgRx Effects + Services</h3>
          <p>Master async operations with Effects, API calls, and real-world data flow</p>
          <a routerLink="/posts" class="learn-btn">Explore Effects →</a>
        </div>
      </div>

      <div class="features">
        <h3>📚 What You'll Learn:</h3>
        <ul>
          <li><strong>NgRx Store</strong> - Predictable state management pattern</li>
          <li><strong>Actions</strong> - Events that describe what happened</li>
          <li><strong>Reducers</strong> - Pure functions that update state</li>
          <li><strong>Selectors</strong> - Memoized state queries</li>
          <li><strong>Effects</strong> - Handle side effects like API calls</li>
          <li><strong>Services</strong> - Business logic and data fetching</li>
          <li><strong>RxJS</strong> - Reactive programming with Observables</li>
        </ul>
      </div>

      <div class="quick-start">
        <h3>🚀 Quick Start:</h3>
        <ol>
          <li>Navigate to <strong>NgRx Demo</strong> to see basic state management</li>
          <li>Move to <strong>Posts (Effects)</strong> to see real API integration</li>
          <li>Open browser console to watch the data flow</li>
          <li>Read the inline code comments for detailed explanations</li>
        </ol>
      </div>

      <div class="architecture">
        <h3>🏗️ The Architecture:</h3>
        <pre><code>Component → Action → Effect → Service → API
    ↑                                      ↓
    ←  Selector ← Reducer ← Action  ←  Effect</code></pre>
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
        margin-top: 40px;
        padding: 30px;
        background: #f0f4ff;
        border-radius: 12px;
        border-left: 5px solid #3498db;
        
        h3 {
          color: #3498db;
          margin-top: 0;
          font-size: 1.5em;
        }
        
        ul {
          list-style-type: none;
          padding-left: 0;
          
          li {
            padding: 12px 0;
            color: #555;
            font-size: 1.05em;
            line-height: 1.6;
            
            &:before {
              content: "✓ ";
              color: #27ae60;
              font-weight: bold;
              margin-right: 10px;
              font-size: 1.2em;
            }

            strong {
              color: #2c3e50;
            }
          }
        }
      }

      .learning-paths {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin: 30px 0;
      }

      .path-card {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 30px;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        transition: transform 0.3s;

        &:hover {
          transform: translateY(-5px);
        }

        h3 {
          margin: 0 0 15px 0;
          font-size: 1.5em;
        }

        p {
          color: rgba(255,255,255,0.9);
          margin-bottom: 20px;
        }

        .learn-btn {
          display: inline-block;
          background: white;
          color: #667eea;
          padding: 10px 20px;
          border-radius: 6px;
          text-decoration: none;
          font-weight: bold;
          transition: all 0.3s;

          &:hover {
            background: #f8f9fa;
            transform: translateX(5px);
          }
        }
      }

      .quick-start {
        margin-top: 40px;
        padding: 30px;
        background: #fff3cd;
        border-radius: 12px;
        border-left: 5px solid #ffc107;

        h3 {
          color: #856404;
          margin-top: 0;
          font-size: 1.5em;
        }

        ol {
          padding-left: 25px;
          
          li {
            padding: 8px 0;
            color: #555;
            line-height: 1.6;

            strong {
              color: #856404;
            }
          }
        }
      }

      .architecture {
        margin-top: 40px;
        padding: 30px;
        background: #1e1e1e;
        border-radius: 12px;
        color: #d4d4d4;

        h3 {
          color: #4ec9b0;
          margin-top: 0;
          font-size: 1.5em;
        }

        pre {
          margin: 0;
          overflow-x: auto;
        }

        code {
          font-family: 'Courier New', monospace;
          font-size: 1.1em;
          line-height: 2;
          color: #ce9178;
        }
      }
    }
  `]
})
export class HomePageComponent {}
