import { createAction, props } from '@ngrx/store';
import { Post } from '../services/posts.service';

/**
 * NgRx ACTIONS FOR POSTS
 * =======================
 * Actions describe events in your app.
 * With async operations (like API calls), we typically have 3 actions:
 * 1. REQUEST action - triggers the operation
 * 2. SUCCESS action - operation succeeded
 * 3. FAILURE action - operation failed
 */

// ============================================
// LOAD ALL POSTS
// ============================================

/**
 * Triggered when: Component wants to load posts
 * What happens next: Effect catches this, calls API
 */
export const loadPosts = createAction(
  '[Posts Page] Load Posts'
);

/**
 * Triggered when: API call succeeds
 * What happens next: Reducer stores posts in state
 */
export const loadPostsSuccess = createAction(
  '[Posts API] Load Posts Success',
  props<{ posts: Post[] }>()
);

/**
 * Triggered when: API call fails
 * What happens next: Reducer stores error in state
 */
export const loadPostsFailure = createAction(
  '[Posts API] Load Posts Failure',
  props<{ error: string }>()
);

// ============================================
// LOAD SINGLE POST
// ============================================

export const loadPost = createAction(
  '[Posts Page] Load Post',
  props<{ id: number }>()
);

export const loadPostSuccess = createAction(
  '[Posts API] Load Post Success',
  props<{ post: Post }>()
);

export const loadPostFailure = createAction(
  '[Posts API] Load Post Failure',
  props<{ error: string }>()
);

// ============================================
// CREATE POST
// ============================================

export const createPost = createAction(
  '[Posts Page] Create Post',
  props<{ post: Partial<Post> }>()
);

export const createPostSuccess = createAction(
  '[Posts API] Create Post Success',
  props<{ post: Post }>()
);

export const createPostFailure = createAction(
  '[Posts API] Create Post Failure',
  props<{ error: string }>()
);

// ============================================
// DELETE POST
// ============================================

export const deletePost = createAction(
  '[Posts Page] Delete Post',
  props<{ id: number }>()
);

export const deletePostSuccess = createAction(
  '[Posts API] Delete Post Success',
  props<{ id: number }>()
);

export const deletePostFailure = createAction(
  '[Posts API] Delete Post Failure',
  props<{ error: string }>()
);

/**
 * 💡 THE ASYNC PATTERN:
 * 
 * Component dispatches:     loadPosts()
 *                               ↓
 * Effect intercepts:        catches loadPosts action
 *                               ↓
 * Effect calls Service:     postsService.getAllPosts()
 *                               ↓
 * Service calls API:        HTTP GET request
 *                               ↓
 * API responds:             Success or Error
 *                               ↓
 * Effect dispatches:        loadPostsSuccess(posts) OR loadPostsFailure(error)
 *                               ↓
 * Reducer updates state:    Store the posts or error
 *                               ↓
 * Component gets update:    Via selector Observable
 * 
 * This is the REQUEST → SUCCESS/FAILURE pattern!
 */
