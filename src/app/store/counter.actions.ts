import { createAction, props } from '@ngrx/store';

/**
 * ACTIONS in NgRx
 * ===============
 * Actions are events that describe something that happened in your app.
 * Think of them as messages that tell the store "hey, something happened!"
 * 
 * Action naming convention: [Source] Event
 * Example: [Counter Component] Increment
 */

// Simple actions without data (no payload)
export const increment = createAction('[Counter] Increment');
export const decrement = createAction('[Counter] Decrement');
export const reset = createAction('[Counter] Reset');

// Action with data (payload) - we pass a value to add
export const incrementBy = createAction(
  '[Counter] Increment By',
  props<{ value: number }>()
);

export const decrementBy = createAction(
  '[Counter] Decrement By',
  props<{ value: number }>()
);

/**
 * 💡 KEY CONCEPTS:
 * 
 * 1. Actions are IMMUTABLE - once created, they can't be changed
 * 2. Actions are PLAIN OBJECTS - they're just JavaScript objects with a 'type' property
 * 3. Actions can carry DATA - use props<{}>() to define what data the action carries
 * 
 * Example dispatch:
 * store.dispatch(increment());
 * store.dispatch(incrementBy({ value: 5 }));
 */
