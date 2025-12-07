import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap } from 'rxjs/operators';
import { PostsService } from '../services/posts.service';
import * as PostsActions from './posts.actions';

/**
 * NgRx EFFECTS
 * ============
 * Effects handle SIDE EFFECTS - operations that interact with the outside world:
 * - API calls
 * - Browser APIs (localStorage, etc.)
 * - Timers
 * - WebSocket connections
 * 
 * Effects listen for actions, perform async operations, and dispatch new actions.
 */

@Injectable()
export class PostsEffects {
  // Use inject() function for dependency injection (modern approach)
  private actions$ = inject(Actions);
  private postsService = inject(PostsService);
  
  /**
   * LOAD POSTS EFFECT
   * =================
   * Listens for: loadPosts action
   * Does: Calls API to get posts
   * Dispatches: loadPostsSuccess or loadPostsFailure
   */
  loadPosts$ = createEffect(() =>
    this.actions$.pipe(
      // 1. Listen for this specific action
      ofType(PostsActions.loadPosts),
      
      // 2. Call the service (API call)
      switchMap(() => {
        console.log('🎬 Effect: loadPosts triggered');
        
        return this.postsService.getAllPosts().pipe(
          // 3a. On success: dispatch success action
          map(posts => {
            console.log('✅ Effect: Posts loaded successfully', posts.length);
            return PostsActions.loadPostsSuccess({ posts });
          }),
          
          // 3b. On error: dispatch failure action
          catchError(error => {
            console.error('❌ Effect: Failed to load posts', error);
            return of(PostsActions.loadPostsFailure({ 
              error: error.message || 'Failed to load posts' 
            }));
          })
        );
      })
    )
  );

  /**
   * LOAD SINGLE POST EFFECT
   * ========================
   * Listens for: loadPost action (with id)
   * Does: Calls API to get specific post
   * Dispatches: loadPostSuccess or loadPostFailure
   */
  loadPost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostsActions.loadPost),
      
      switchMap(({ id }) => {
        console.log(`🎬 Effect: loadPost triggered for ID ${id}`);
        
        return this.postsService.getPostById(id).pipe(
          map(post => {
            console.log('✅ Effect: Post loaded successfully', post.title);
            return PostsActions.loadPostSuccess({ post });
          }),
          
          catchError(error => {
            console.error('❌ Effect: Failed to load post', error);
            return of(PostsActions.loadPostFailure({ 
              error: error.message || 'Failed to load post' 
            }));
          })
        );
      })
    )
  );

  /**
   * CREATE POST EFFECT
   * ==================
   * Listens for: createPost action
   * Does: Calls API to create new post
   * Dispatches: createPostSuccess or createPostFailure
   */
  createPost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostsActions.createPost),
      
      switchMap(({ post }) => {
        console.log('🎬 Effect: createPost triggered', post);
        
        return this.postsService.createPost(post).pipe(
          map(createdPost => {
            console.log('✅ Effect: Post created successfully', createdPost);
            return PostsActions.createPostSuccess({ post: createdPost });
          }),
          
          catchError(error => {
            console.error('❌ Effect: Failed to create post', error);
            return of(PostsActions.createPostFailure({ 
              error: error.message || 'Failed to create post' 
            }));
          })
        );
      })
    )
  );

  /**
   * DELETE POST EFFECT
   * ==================
   * Listens for: deletePost action
   * Does: Calls API to delete post
   * Dispatches: deletePostSuccess or deletePostFailure
   */
  deletePost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostsActions.deletePost),
      
      switchMap(({ id }) => {
        console.log(`🎬 Effect: deletePost triggered for ID ${id}`);
        
        return this.postsService.deletePost(id).pipe(
          map(() => {
            console.log('✅ Effect: Post deleted successfully');
            return PostsActions.deletePostSuccess({ id });
          }),
          
          catchError(error => {
            console.error('❌ Effect: Failed to delete post', error);
            return of(PostsActions.deletePostFailure({ 
              error: error.message || 'Failed to delete post' 
            }));
          })
        );
      })
    )
  );
}

/**
 * 💡 KEY CONCEPTS - NgRx Effects:
 * 
 * 1. ACTIONS$ STREAM:
 *    - All dispatched actions flow through this stream
 *    - Effects listen to this stream and react to specific actions
 * 
 * 2. ofType():
 *    - Filters the actions stream
 *    - Only lets through actions of specified types
 *    Example: ofType(loadPosts) only catches loadPosts actions
 * 
 * 3. switchMap():
 *    - Cancels previous observable when new one comes
 *    - Perfect for search/autocomplete (cancel old requests)
 *    - Use mergeMap() if you want all requests to complete
 *    - Use concatMap() if you want sequential execution
 *    - Use exhaustMap() to ignore new requests while one is running
 * 
 * 4. map() & catchError():
 *    - map(): Transform success response into success action
 *    - catchError(): Transform error into failure action
 *    - MUST return an action from both paths!
 * 
 * 5. of():
 *    - Creates an Observable that emits one value
 *    - Used in catchError to return failure action
 * 
 * THE FLOW:
 * =========
 * Component → dispatch(loadPosts)
 *     ↓
 * Effect catches it → ofType(loadPosts)
 *     ↓
 * Effect calls service → postsService.getAllPosts()
 *     ↓
 * Service returns Observable → HTTP request to API
 *     ↓
 * API responds → Success or Error
 *     ↓
 * Effect maps response → loadPostsSuccess(posts) or loadPostsFailure(error)
 *     ↓
 * New action dispatched → Flows to reducer
 *     ↓
 * Reducer updates state → Components get notified via selectors
 * 
 * BENEFITS:
 * =========
 * ✅ Separation of concerns (components don't know about API)
 * ✅ Testability (easy to mock effects)
 * ✅ Centralized side effects
 * ✅ Composable (chain multiple effects)
 * ✅ Time-travel debugging works!
 */
