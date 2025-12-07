import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay } from 'rxjs';

/**
 * SERVICE FOR POSTS API
 * =====================
 * This service handles all HTTP requests related to posts.
 * It will be used by NgRx Effects to fetch data.
 */

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  constructor(private http: HttpClient) {
    console.log('📡 PostsService initialized');
  }

  /**
   * GET ALL POSTS
   * =============
   * Fetches all posts from the API
   */
  getAllPosts(): Observable<Post[]> {
    console.log('🔄 Fetching all posts from API...');
    return this.http.get<Post[]>(this.apiUrl).pipe(
      delay(500) // Simulate network delay to see loading state
    );
  }

  /**
   * GET POST BY ID
   * ==============
   * Fetches a single post by its ID
   */
  getPostById(id: number): Observable<Post> {
    console.log(`🔄 Fetching post ${id} from API...`);
    return this.http.get<Post>(`${this.apiUrl}/${id}`).pipe(
      delay(500)
    );
  }

  /**
   * CREATE POST
   * ===========
   * Creates a new post
   */
  createPost(post: Partial<Post>): Observable<Post> {
    console.log('🔄 Creating new post...', post);
    return this.http.post<Post>(this.apiUrl, post).pipe(
      delay(500)
    );
  }

  /**
   * UPDATE POST
   * ===========
   * Updates an existing post
   */
  updatePost(id: number, post: Partial<Post>): Observable<Post> {
    console.log(`🔄 Updating post ${id}...`, post);
    return this.http.put<Post>(`${this.apiUrl}/${id}`, post).pipe(
      delay(500)
    );
  }

  /**
   * DELETE POST
   * ===========
   * Deletes a post
   */
  deletePost(id: number): Observable<void> {
    console.log(`🔄 Deleting post ${id}...`);
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      delay(500)
    );
  }
}

/**
 * 💡 KEY POINTS:
 * 
 * 1. Service handles ONLY HTTP logic - no state management
 * 2. Returns Observables (not Promises)
 * 3. Uses delay() to simulate network latency (helps see loading states)
 * 4. NgRx Effects will call these methods
 */
