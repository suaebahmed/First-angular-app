import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import * as CounterActions from '../store/counter.actions';
import * as CounterSelectors from '../store/counter.selectors';

/**
 * USING NgRx STORE IN A COMPONENT
 * ================================
 * This component demonstrates the complete NgRx flow:
 * 1. Inject the Store
 * 2. Select data from the store (using selectors)
 * 3. Dispatch actions to update the store
 */

@Component({
  selector: 'app-ngrx-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="ngrx-demo">
      <h2>🎯 NgRx Store Demo</h2>
      
      <div class="explanation">
        <h3>How NgRx Works:</h3>
        <ol>
          <li><strong>Component</strong> dispatches an <strong>Action</strong></li>
          <li><strong>Action</strong> goes to the <strong>Reducer</strong></li>
          <li><strong>Reducer</strong> creates new <strong>State</strong></li>
          <li><strong>Selectors</strong> query the state</li>
          <li><strong>Component</strong> receives updated data via Observables</li>
        </ol>
      </div>

      <div class="counter-display">
        <h3>Current Count: {{ count$ | async }}</h3>
        <p>Last Action: <strong>{{ lastAction$ | async }}</strong></p>
        <p>Status: 
          <span [class.positive]="isPositive$ | async" 
                [class.negative]="isNegative$ | async">
            {{ (isPositive$ | async) ? '✓ Positive' : (isNegative$ | async) ? '✗ Negative' : '◯ Zero' }}
          </span>
        </p>
      </div>

      <div class="controls">
        <h4>Basic Actions (no payload):</h4>
        <button (click)="increment()">➕ Increment</button>
        <button (click)="decrement()">➖ Decrement</button>
        <button (click)="reset()">🔄 Reset</button>
      </div>

      <div class="controls">
        <h4>Actions with Payload:</h4>
        <button (click)="incrementBy(5)">+5</button>
        <button (click)="incrementBy(10)">+10</button>
        <button (click)="decrementBy(5)">-5</button>
        <button (click)="decrementBy(10)">-10</button>
      </div>

      <div class="derived-data">
        <h4>Derived/Computed Values (from selectors):</h4>
        <p>Count Doubled: <strong>{{ countDoubled$ | async }}</strong></p>
        <p>Count Squared: <strong>{{ countSquared$ | async }}</strong></p>
        <p>Count Info: <code>{{ countInfo$ | async | json }}</code></p>
      </div>

      <div class="code-example">
        <h4>📝 What's happening behind the scenes:</h4>
        <pre><code>// When you click Increment:
1. Component calls: this.store.dispatch(increment())
2. Reducer receives action and current state
3. Reducer returns new state: &#123;...state, count: state.count + 1&#125;
4. Store updates with new state
5. Selectors emit new values
6. Component template updates automatically (via async pipe)</code></pre>
      </div>
    </div>
  `,
  styles: [`
    .ngrx-demo {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }

    h2 {
      color: #764abc;
      border-bottom: 3px solid #764abc;
      padding-bottom: 10px;
    }

    .explanation {
      background: #f0f4ff;
      padding: 15px;
      border-radius: 8px;
      margin: 20px 0;
      border-left: 4px solid #764abc;

      ol {
        margin: 10px 0;
        padding-left: 20px;
        
        li {
          margin: 8px 0;
          line-height: 1.6;
        }
      }
    }

    .counter-display {
      background: #fff;
      padding: 20px;
      border-radius: 8px;
      border: 2px solid #ddd;
      margin: 20px 0;
      text-align: center;

      h3 {
        font-size: 2em;
        color: #333;
        margin: 0;
      }

      p {
        margin: 10px 0;
        font-size: 1.1em;
      }

      .positive {
        color: #27ae60;
        font-weight: bold;
      }

      .negative {
        color: #e74c3c;
        font-weight: bold;
      }
    }

    .controls {
      margin: 20px 0;
      padding: 15px;
      background: #f8f9fa;
      border-radius: 8px;

      h4 {
        margin-top: 0;
        color: #555;
      }

      button {
        margin: 5px;
        padding: 10px 20px;
        background: #764abc;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.3s;

        &:hover {
          background: #5e3a99;
          transform: scale(1.05);
        }

        &:active {
          transform: scale(0.95);
        }
      }
    }

    .derived-data {
      background: #fff3cd;
      padding: 15px;
      border-radius: 8px;
      border-left: 4px solid #ffc107;
      margin: 20px 0;

      h4 {
        margin-top: 0;
        color: #856404;
      }

      code {
        background: #fff;
        padding: 2px 6px;
        border-radius: 3px;
        font-size: 0.9em;
      }
    }

    .code-example {
      background: #1e1e1e;
      color: #d4d4d4;
      padding: 15px;
      border-radius: 8px;
      margin: 20px 0;

      h4 {
        color: #4ec9b0;
        margin-top: 0;
      }

      pre {
        margin: 0;
        overflow-x: auto;
      }

      code {
        font-family: 'Courier New', monospace;
        font-size: 0.9em;
        line-height: 1.6;
      }
    }
  `]
})
export class NgrxDemoComponent {
  /**
   * STEP 1: Select data from the store
   * ===================================
   * Use selectors to get specific pieces of state.
   * These return Observables that emit whenever the selected state changes.
   */
  count$!: Observable<number>;
  lastAction$!: Observable<string>;
  isPositive$!: Observable<boolean>;
  isNegative$!: Observable<boolean>;
  countDoubled$!: Observable<number>;
  countSquared$!: Observable<number>;
  countInfo$!: Observable<any>;

  /**
   * STEP 2: Inject the Store
   * =========================
   * The Store is Angular's service that holds the application state.
   */
  constructor(private store: Store) {
    console.log('NgRx Demo Component initialized');
    console.log('Store injected:', this.store);
    
    // Initialize selectors after store is available
    this.count$ = this.store.select(CounterSelectors.selectCount);
    this.lastAction$ = this.store.select(CounterSelectors.selectLastAction);
    this.isPositive$ = this.store.select(CounterSelectors.selectIsPositive);
    this.isNegative$ = this.store.select(CounterSelectors.selectIsNegative);
    this.countDoubled$ = this.store.select(CounterSelectors.selectCountDoubled);
    this.countSquared$ = this.store.select(CounterSelectors.selectCountSquared);
    this.countInfo$ = this.store.select(CounterSelectors.selectCountInfo);
  }

  /**
   * STEP 3: Dispatch actions to update the store
   * =============================================
   * When user interactions happen, we dispatch actions.
   * The action goes to the reducer, which updates the state.
   */
  
  // Dispatching actions without payload
  increment() {
    this.store.dispatch(CounterActions.increment());
    console.log('Dispatched: increment()');
  }

  decrement() {
    this.store.dispatch(CounterActions.decrement());
    console.log('Dispatched: decrement()');
  }

  reset() {
    this.store.dispatch(CounterActions.reset());
    console.log('Dispatched: reset()');
  }

  // Dispatching actions with payload
  incrementBy(value: number) {
    this.store.dispatch(CounterActions.incrementBy({ value }));
    console.log(`Dispatched: incrementBy({ value: ${value} })`);
  }

  decrementBy(value: number) {
    this.store.dispatch(CounterActions.decrementBy({ value }));
    console.log(`Dispatched: decrementBy({ value: ${value} })`);
  }
}

/**
 * 💡 KEY TAKEAWAYS - NgRx Flow:
 * 
 * 1. STATE lives in the STORE (centralized)
 * 2. Components SELECT data using SELECTORS (read)
 * 3. Components DISPATCH ACTIONS (write intent)
 * 4. REDUCERS handle actions and create new state
 * 5. Observables automatically notify components of changes
 * 
 * BENEFITS:
 * ✅ Predictable state management
 * ✅ Time-travel debugging
 * ✅ Easy testing
 * ✅ Clear separation of concerns
 * ✅ Single source of truth
 */
