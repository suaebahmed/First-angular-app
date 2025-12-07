import { createReducer, on } from '@ngrx/store';
import * as CounterActions from './counter.actions';

/**
 * REDUCERS in NgRx
 * ================
 * A reducer is a PURE FUNCTION that takes the current state and an action,
 * and returns a NEW state.
 * 
 * Think of it like: (currentState, action) => newState
 * 
 * IMPORTANT RULES:
 * 1. NEVER mutate the state directly - always return a new object
 * 2. Same input = same output (pure function)
 * 3. No side effects (no API calls, no random numbers, no Date.now())
 */

// Define the shape of our state
export interface CounterState {
  count: number;
  lastAction: string;
}

// Initial state - the starting values
export const initialState: CounterState = {
  count: 0,
  lastAction: 'None'
};

/**
 * Creating the reducer
 * - Use createReducer() function
 * - Use on() to handle each action
 * - Always return a NEW state object (use spread operator)
 */
export const counterReducer = createReducer(
  initialState,
  
  // Handle increment action
  on(CounterActions.increment, (state) => ({
    ...state,                    // Copy existing state
    count: state.count + 1,      // Update count
    lastAction: 'Increment'      // Track what happened
  })),
  
  // Handle decrement action
  on(CounterActions.decrement, (state) => ({
    ...state,
    count: state.count - 1,
    lastAction: 'Decrement'
  })),
  
  // Handle reset action
  on(CounterActions.reset, (state) => ({
    ...state,
    count: 0,
    lastAction: 'Reset'
  })),
  
  // Handle incrementBy action (with payload)
  on(CounterActions.incrementBy, (state, { value }) => ({
    ...state,
    count: state.count + value,
    lastAction: `Increment by ${value}`
  })),
  
  // Handle decrementBy action (with payload)
  on(CounterActions.decrementBy, (state, { value }) => ({
    ...state,
    count: state.count - value,
    lastAction: `Decrement by ${value}`
  }))
);

/**
 * 💡 KEY CONCEPTS:
 * 
 * 1. STATE IMMUTABILITY: We use the spread operator {...state} to create
 *    a new object instead of modifying the existing state.
 *    
 *    ❌ BAD:  state.count = state.count + 1;  (mutating)
 *    ✅ GOOD: {...state, count: state.count + 1}  (new object)
 * 
 * 2. ACCESSING PAYLOAD: When an action has props, we destructure them:
 *    on(action, (state, { value }) => ...)
 * 
 * 3. REDUCER COMPOSITION: You can handle multiple actions in one on():
 *    on(action1, action2, (state) => ...)
 */
