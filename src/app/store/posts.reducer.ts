import { createReducer, on } from '@ngrx/store';
import { Post } from '../services/posts.service';
import * as PostsActions from './posts.actions';

/**
 * NgRx REDUCER FOR POSTS
 * =======================
 * The reducer manages the posts state.
 * It handles SUCCESS and FAILURE actions from effects.
 */

// ============================================
// STATE INTERFACE
// ============================================

export interface PostsState {
  posts: Post[];              // Array of all posts
  selectedPost: Post | null;  // Currently selected post
  loading: boolean;           // Are we fetching data?
  error: string | null;       // Any error message
  lastAction: string;         // Track what happened (for learning)
}

// ============================================
// INITIAL STATE
// ============================================

export const initialState: PostsState = {
  posts: [],
  selectedPost: null,
  loading: false,
  error: null,
  lastAction: 'None'
};

// ============================================
// REDUCER
// ============================================

export const postsReducer = createReducer(
  initialState,

  // ==========================================
  // LOAD ALL POSTS
  // ==========================================
  
  /**
   * When loadPosts is dispatched:
   * - Set loading to true
   * - Clear any previous errors
   */
  on(PostsActions.loadPosts, (state) => ({
    ...state,
    loading: true,
    error: null,
    lastAction: 'Loading Posts...'
  })),

  /**
   * When loadPostsSuccess is dispatched:
   * - Store the posts
   * - Set loading to false
   * - Clear errors
   */
  on(PostsActions.loadPostsSuccess, (state, { posts }) => ({
    ...state,
    posts,
    loading: false,
    error: null,
    lastAction: `Loaded ${posts.length} posts successfully`
  })),

  /**
   * When loadPostsFailure is dispatched:
   * - Store the error message
   * - Set loading to false
   */
  on(PostsActions.loadPostsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
    lastAction: 'Failed to load posts'
  })),

  // ==========================================
  // LOAD SINGLE POST
  // ==========================================

  on(PostsActions.loadPost, (state) => ({
    ...state,
    loading: true,
    error: null,
    lastAction: 'Loading post...'
  })),

  on(PostsActions.loadPostSuccess, (state, { post }) => ({
    ...state,
    selectedPost: post,
    loading: false,
    error: null,
    lastAction: `Loaded post: ${post.title}`
  })),

  on(PostsActions.loadPostFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
    lastAction: 'Failed to load post'
  })),

  // ==========================================
  // CREATE POST
  // ==========================================

  on(PostsActions.createPost, (state) => ({
    ...state,
    loading: true,
    error: null,
    lastAction: 'Creating post...'
  })),

  on(PostsActions.createPostSuccess, (state, { post }) => ({
    ...state,
    posts: [post, ...state.posts], // Add new post to beginning
    loading: false,
    error: null,
    lastAction: `Created post: ${post.title}`
  })),

  on(PostsActions.createPostFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
    lastAction: 'Failed to create post'
  })),

  // ==========================================
  // DELETE POST
  // ==========================================

  on(PostsActions.deletePost, (state) => ({
    ...state,
    loading: true,
    error: null,
    lastAction: 'Deleting post...'
  })),

  on(PostsActions.deletePostSuccess, (state, { id }) => ({
    ...state,
    posts: state.posts.filter(post => post.id !== id), // Remove deleted post
    loading: false,
    error: null,
    lastAction: `Deleted post ${id}`
  })),

  on(PostsActions.deletePostFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
    lastAction: 'Failed to delete post'
  }))
);

/**
 * 💡 KEY CONCEPTS - Reducer with Async Operations:
 * 
 * 1. LOADING STATE: Track when async operations are in progress
 *    - Set loading = true when operation starts
 *    - Set loading = false when operation completes (success or failure)
 * 
 * 2. ERROR HANDLING: Store errors in state
 *    - Clear errors when starting new operations
 *    - Set error when operation fails
 * 
 * 3. OPTIMISTIC vs PESSIMISTIC updates:
 *    - Pessimistic (what we're doing): Wait for API response before updating state
 *    - Optimistic: Update state immediately, rollback if API fails
 * 
 * 4. STATE SHAPE: Think about what your UI needs
 *    - List of items (posts)
 *    - Loading flags
 *    - Error messages
 *    - Selected item (for detail views)
 */
