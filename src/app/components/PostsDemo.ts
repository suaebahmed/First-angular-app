import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Post } from '../services/posts.service';
import * as PostsActions from '../store/posts.actions';
import * as PostsSelectors from '../store/posts.selectors';

/**
 * NgRx EFFECTS + SERVICE DEMO
 * ============================
 * This component demonstrates the complete flow:
 * Component → Action → Effect → Service → API → Effect → Action → Reducer → Selector → Component
 */

@Component({
  selector: 'app-posts-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="posts-demo">
      <h2>🌐 NgRx Effects + Service Demo</h2>

      <div class="explanation">
        <h3>The Complete Flow:</h3>
        <ol>
          <li><strong>Component</strong> dispatches action: <code>loadPosts()</code></li>
          <li><strong>Effect</strong> intercepts action</li>
          <li><strong>Effect</strong> calls <strong>Service</strong></li>
          <li><strong>Service</strong> calls <strong>API</strong> (jsonplaceholder)</li>
          <li><strong>API</strong> responds with data</li>
          <li><strong>Effect</strong> dispatches: <code>loadPostsSuccess(posts)</code></li>
          <li><strong>Reducer</strong> updates state</li>
          <li><strong>Selector</strong> emits new value</li>
          <li><strong>Component</strong> updates UI (via async pipe)</li>
        </ol>
        <p class="tip">💡 Open the browser console to see the flow in action!</p>
      </div>

      <!-- Status Bar -->
      <div class="status-bar">
        <div class="status-item">
          <span class="label">Status:</span>
          <span class="value" [class.loading]="loading$ | async">
            {{ (loading$ | async) ? '⏳ Loading...' : '✓ Ready' }}
          </span>
        </div>
        <div class="status-item">
          <span class="label">Total Posts:</span>
          <span class="value">{{ totalPosts$ | async }}</span>
        </div>
        <div class="status-item">
          <span class="label">Last Action:</span>
          <span class="value">{{ lastAction$ | async }}</span>
        </div>
      </div>

      <!-- Error Display -->
      <div *ngIf="error$ | async as error" class="error-box">
        ❌ Error: {{ error }}
      </div>

      <!-- Actions -->
      <div class="actions-section">
        <h3>📡 API Actions (with Effects)</h3>
        <button (click)="loadPosts()" [disabled]="loading$ | async">
          🔄 Load Posts from API
        </button>
        <button (click)="loadPost(1)" [disabled]="loading$ | async">
          📄 Load Single Post (ID: 1)
        </button>
        <button (click)="showCreateForm = !showCreateForm">
          ➕ {{ showCreateForm ? 'Cancel' : 'Create New Post' }}
        </button>
      </div>

      <!-- Create Post Form -->
      <div *ngIf="showCreateForm" class="create-form">
        <h4>Create New Post</h4>
        <div class="form-group">
          <label>Title:</label>
          <input [(ngModel)]="newPost.title" placeholder="Enter title" />
        </div>
        <div class="form-group">
          <label>Body:</label>
          <textarea [(ngModel)]="newPost.body" placeholder="Enter content" rows="4"></textarea>
        </div>
        <div class="form-group">
          <label>User ID:</label>
          <input type="number" [(ngModel)]="newPost.userId" placeholder="1" />
        </div>
        <button (click)="createPost()" [disabled]="loading$ | async">
          💾 Save Post
        </button>
      </div>

      <!-- Selected Post -->
      <div *ngIf="selectedPost$ | async as post" class="selected-post">
        <h3>📄 Selected Post</h3>
        <div class="post-detail">
          <h4>{{ post.title }}</h4>
          <p>{{ post.body }}</p>
          <small>Post ID: {{ post.id }} | User ID: {{ post.userId }}</small>
        </div>
      </div>

      <!-- Loading Indicator -->
      <div *ngIf="loading$ | async" class="loading-indicator">
        <div class="spinner"></div>
        <p>Fetching data from API...</p>
      </div>

      <!-- Posts List -->
      <div *ngIf="!(loading$ | async) && (hasPosts$ | async)" class="posts-container">
        <h3>📋 Posts ({{ totalPosts$ | async }} total)</h3>
        <div class="posts-grid">
          <div *ngFor="let post of recentPosts$ | async" class="post-card">
            <div class="post-header">
              <h4>{{ post.title }}</h4>
              <button 
                class="delete-btn" 
                (click)="deletePost(post.id)"
                title="Delete post">
                🗑️
              </button>
            </div>
            <p>{{ post.body | slice:0:100 }}{{ post.body.length > 100 ? '...' : '' }}</p>
            <div class="post-footer">
              <small>Post ID: {{ post.id }}</small>
              <small>User: {{ post.userId }}</small>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div *ngIf="!(loading$ | async) && !(hasPosts$ | async)" class="empty-state">
        <p>📭 No posts loaded yet</p>
        <button (click)="loadPosts()">Load Posts</button>
      </div>

      <!-- Code Explanation -->
      <div class="code-example">
        <h4>📝 What happens when you click "Load Posts":</h4>
        <pre><code>// 1. Component dispatches action
this.store.dispatch(loadPosts());

// 2. Effect catches the action
loadPosts$ = createEffect(() =>
  this.actions$.pipe(
    ofType(loadPosts),
    switchMap(() =>
      // 3. Effect calls service
      this.postsService.getAllPosts().pipe(
        // 4. Service makes HTTP request to API
        // 5. API responds with data
        
        // 6. Effect dispatches success action
        map(posts => loadPostsSuccess(&#123; posts &#125;)),
        
        // Or failure action on error
        catchError(error => 
          of(loadPostsFailure(&#123; error &#125;))
        )
      )
    )
  )
);

// 7. Reducer updates state
on(loadPostsSuccess, (state, &#123; posts &#125;) => (&#123;
  ...state,
  posts,
  loading: false
&#125;))

// 8. Selector emits new value
posts$ = this.store.select(selectAllPosts);

// 9. Component updates (via async pipe)</code></pre>
      </div>

      <div class="benefits">
        <h3>✨ Benefits of This Architecture:</h3>
        <ul>
          <li>🎯 <strong>Separation of Concerns</strong>: Components don't know about APIs</li>
          <li>🧪 <strong>Testability</strong>: Easy to mock effects and services</li>
          <li>🔄 <strong>Reusability</strong>: Multiple components can use same effects</li>
          <li>📊 <strong>Predictability</strong>: Clear data flow, easy to debug</li>
          <li>⏰ <strong>Time-Travel Debugging</strong>: See every action and state change</li>
          <li>🚀 <strong>Performance</strong>: Optimized with memoized selectors</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .posts-demo {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    h2 {
      color: #9b59b6;
      border-bottom: 3px solid #9b59b6;
      padding-bottom: 10px;
    }

    .explanation {
      background: #f0e6ff;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
      border-left: 4px solid #9b59b6;

      ol {
        margin: 15px 0;
        padding-left: 25px;

        li {
          margin: 10px 0;
          line-height: 1.8;

          code {
            background: #fff;
            padding: 2px 6px;
            border-radius: 3px;
            font-size: 0.9em;
            color: #9b59b6;
          }
        }
      }

      .tip {
        background: #fff3cd;
        padding: 10px;
        border-radius: 4px;
        margin-top: 15px;
        border-left: 3px solid #ffc107;
      }
    }

    .status-bar {
      display: flex;
      gap: 20px;
      background: #2c3e50;
      color: white;
      padding: 15px;
      border-radius: 8px;
      margin: 20px 0;
      flex-wrap: wrap;
    }

    .status-item {
      display: flex;
      gap: 8px;

      .label {
        opacity: 0.8;
      }

      .value {
        font-weight: bold;

        &.loading {
          color: #f39c12;
        }
      }
    }

    .error-box {
      background: #ffe6e6;
      color: #c0392b;
      padding: 15px;
      border-radius: 8px;
      border-left: 4px solid #e74c3c;
      margin: 20px 0;
    }

    .actions-section {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;

      h3 {
        margin-top: 0;
        color: #555;
      }

      button {
        margin: 5px 10px 5px 0;
        padding: 12px 24px;
        background: #9b59b6;
        color: white;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.3s;

        &:hover:not(:disabled) {
          background: #8e44ad;
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }

        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      }
    }

    .create-form {
      background: white;
      padding: 20px;
      border-radius: 8px;
      border: 2px solid #9b59b6;
      margin: 20px 0;

      h4 {
        margin-top: 0;
        color: #9b59b6;
      }

      .form-group {
        margin-bottom: 15px;

        label {
          display: block;
          margin-bottom: 5px;
          font-weight: bold;
          color: #555;
        }

        input, textarea {
          width: 100%;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
          font-family: inherit;

          &:focus {
            outline: none;
            border-color: #9b59b6;
          }
        }
      }

      button {
        background: #27ae60;
        color: white;
        padding: 10px 20px;
        border: none;
        border-radius: 4px;
        cursor: pointer;

        &:hover:not(:disabled) {
          background: #229954;
        }
      }
    }

    .selected-post {
      background: #e8f4f8;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
      border-left: 4px solid #3498db;

      h3 {
        margin-top: 0;
        color: #2980b9;
      }

      .post-detail {
        background: white;
        padding: 15px;
        border-radius: 4px;

        h4 {
          margin: 0 0 10px 0;
          color: #2c3e50;
        }

        p {
          line-height: 1.6;
          color: #555;
        }

        small {
          color: #999;
        }
      }
    }

    .loading-indicator {
      text-align: center;
      padding: 40px;

      .spinner {
        border: 6px solid #f3f3f3;
        border-top: 6px solid #9b59b6;
        border-radius: 50%;
        width: 60px;
        height: 60px;
        animation: spin 1s linear infinite;
        margin: 0 auto 15px;
      }
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .posts-container {
      margin: 30px 0;

      h3 {
        color: #333;
      }
    }

    .posts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }

    .post-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: all 0.3s;

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 4px 16px rgba(0,0,0,0.15);
      }

      .post-header {
        display: flex;
        justify-content: space-between;
        align-items: start;
        margin-bottom: 10px;

        h4 {
          margin: 0;
          color: #2c3e50;
          flex: 1;
          text-transform: capitalize;
        }

        .delete-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.2em;
          padding: 0 5px;
          opacity: 0.6;
          transition: all 0.3s;

          &:hover {
            opacity: 1;
            transform: scale(1.2);
          }
        }
      }

      p {
        color: #555;
        line-height: 1.6;
        margin: 10px 0;
      }

      .post-footer {
        display: flex;
        justify-content: space-between;
        margin-top: 15px;
        padding-top: 15px;
        border-top: 1px solid #eee;

        small {
          color: #999;
        }
      }
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      background: #f8f9fa;
      border-radius: 8px;
      margin: 20px 0;

      p {
        font-size: 1.2em;
        color: #999;
        margin-bottom: 20px;
      }

      button {
        background: #9b59b6;
        color: white;
        padding: 12px 24px;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-size: 16px;

        &:hover {
          background: #8e44ad;
        }
      }
    }

    .code-example {
      background: #1e1e1e;
      color: #d4d4d4;
      padding: 20px;
      border-radius: 8px;
      margin: 30px 0;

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
        font-size: 0.85em;
        line-height: 1.8;
      }
    }

    .benefits {
      background: #e8f8f5;
      padding: 20px;
      border-radius: 8px;
      border-left: 4px solid #27ae60;
      margin: 30px 0;

      h3 {
        margin-top: 0;
        color: #27ae60;
      }

      ul {
        list-style: none;
        padding: 0;

        li {
          padding: 10px 0;
          line-height: 1.6;

          strong {
            color: #16a085;
          }
        }
      }
    }
  `]
})
export class PostsDemoComponent implements OnInit {
  // Observables from the store
  posts$!: Observable<Post[]>;
  recentPosts$!: Observable<Post[]>;
  loading$!: Observable<boolean>;
  error$!: Observable<string | null>;
  totalPosts$!: Observable<number>;
  hasPosts$!: Observable<boolean>;
  lastAction$!: Observable<string>;
  selectedPost$!: Observable<Post | null>;

  // Form state
  showCreateForm = false;
  newPost = {
    title: '',
    body: '',
    userId: 1
  };

  constructor(private store: Store) {}

  ngOnInit() {
    console.log('🎨 PostsDemo Component initialized');
    
    // Initialize selectors
    this.posts$ = this.store.select(PostsSelectors.selectAllPosts);
    this.recentPosts$ = this.store.select(PostsSelectors.selectRecentPosts);
    this.loading$ = this.store.select(PostsSelectors.selectPostsLoading);
    this.error$ = this.store.select(PostsSelectors.selectPostsError);
    this.totalPosts$ = this.store.select(PostsSelectors.selectTotalPosts);
    this.hasPosts$ = this.store.select(PostsSelectors.selectHasPosts);
    this.lastAction$ = this.store.select(PostsSelectors.selectLastAction);
    this.selectedPost$ = this.store.select(PostsSelectors.selectSelectedPost);
  }

  /**
   * DISPATCH ACTIONS
   * These trigger the effects
   */

  loadPosts() {
    console.log('👉 Component: Dispatching loadPosts()');
    this.store.dispatch(PostsActions.loadPosts());
  }

  loadPost(id: number) {
    console.log(`👉 Component: Dispatching loadPost(${id})`);
    this.store.dispatch(PostsActions.loadPost({ id }));
  }

  createPost() {
    if (!this.newPost.title || !this.newPost.body) {
      alert('Please fill in all fields');
      return;
    }

    console.log('👉 Component: Dispatching createPost()', this.newPost);
    this.store.dispatch(PostsActions.createPost({ post: this.newPost }));
    
    // Reset form
    this.newPost = { title: '', body: '', userId: 1 };
    this.showCreateForm = false;
  }

  deletePost(id: number) {
    if (confirm(`Delete post ${id}?`)) {
      console.log(`👉 Component: Dispatching deletePost(${id})`);
      this.store.dispatch(PostsActions.deletePost({ id }));
    }
  }
}

/**
 * 💡 COMPLETE LEARNING SUMMARY:
 * 
 * 🎯 NgRx STORE: Centralized state management
 *    - Single source of truth
 *    - Predictable state updates
 * 
 * 🎬 NgRx EFFECTS: Handle side effects
 *    - Listen for actions
 *    - Call services (API, localStorage, etc.)
 *    - Dispatch new actions based on results
 * 
 * 🔧 SERVICES: Business logic & API calls
 *    - Separation of concerns
 *    - Reusable across the app
 *    - Easy to test and mock
 * 
 * THE FLOW:
 * Component → Action → Effect → Service → API
 *     ↑                                      ↓
 *     ←  Selector ← Reducer ← Action  ←  Effect
 */
