import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PostsState } from './posts.reducer';

/**
 * SELECTORS FOR POSTS
 * ===================
 * Selectors are functions that extract and compute data from state.
 */

// Get the posts feature state
export const selectPostsState = createFeatureSelector<PostsState>('posts');

// Select all posts
export const selectAllPosts = createSelector(
  selectPostsState,
  (state) => state.posts
);

// Select loading flag
export const selectPostsLoading = createSelector(
  selectPostsState,
  (state) => state.loading
);

// Select error message
export const selectPostsError = createSelector(
  selectPostsState,
  (state) => state.error
);

// Select last action
export const selectLastAction = createSelector(
  selectPostsState,
  (state) => state.lastAction
);

// Select selected post
export const selectSelectedPost = createSelector(
  selectPostsState,
  (state) => state.selectedPost
);

// Select total post count
export const selectTotalPosts = createSelector(
  selectAllPosts,
  (posts) => posts.length
);

// Select posts by user ID
export const selectPostsByUserId = (userId: number) => createSelector(
  selectAllPosts,
  (posts) => posts.filter(post => post.userId === userId)
);

// Select first 10 posts
export const selectRecentPosts = createSelector(
  selectAllPosts,
  (posts) => posts.slice(0, 10)
);

// Computed selector: check if we have data
export const selectHasPosts = createSelector(
  selectTotalPosts,
  (count) => count > 0
);

// Combined selector: useful info for UI
export const selectPostsInfo = createSelector(
  selectAllPosts,
  selectPostsLoading,
  selectPostsError,
  selectTotalPosts,
  (posts, loading, error, total) => ({
    posts,
    loading,
    error,
    total,
    isEmpty: total === 0 && !loading,
    hasError: !!error
  })
);

/**
 * 💡 KEY CONCEPTS - Selectors:
 * 
 * 1. MEMOIZATION: Selectors cache results, only recalculate when inputs change
 * 2. COMPOSABILITY: Build complex selectors from simple ones
 * 3. TESTABILITY: Easy to test (just functions!)
 * 4. PERFORMANCE: Prevents unnecessary recalculations and re-renders
 */
