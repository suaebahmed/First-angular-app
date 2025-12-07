import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CounterState } from './counter.reducer';

/**
 * SELECTORS in NgRx
 * =================
 * Selectors are PURE FUNCTIONS that extract specific pieces of state.
 * They're like "queries" for your store.
 * 
 * WHY USE SELECTORS?
 * 1. Encapsulation - Components don't need to know state structure
 * 2. Reusability - Use the same selector in multiple components
 * 3. Memoization - Selectors are cached, improving performance
 * 4. Composability - Build complex selectors from simple ones
 */

// Step 1: Get the feature state (the whole counter slice)
export const selectCounterState = createFeatureSelector<CounterState>('counter');

/**
 * Step 2: Create selectors to get specific pieces of data
 * These are MEMOIZED - they only recalculate when their input changes
 */

// Select just the count value
export const selectCount = createSelector(
  selectCounterState,
  (state) => state.count
);

// Select the last action
export const selectLastAction = createSelector(
  selectCounterState,
  (state) => state.lastAction
);

// Computed/derived selectors - calculate values based on state
export const selectIsPositive = createSelector(
  selectCount,
  (count) => count > 0
);

export const selectIsNegative = createSelector(
  selectCount,
  (count) => count < 0
);

export const selectCountDoubled = createSelector(
  selectCount,
  (count) => count * 2
);

export const selectCountSquared = createSelector(
  selectCount,
  (count) => count * count
);

// Combining multiple selectors
export const selectCountInfo = createSelector(
  selectCount,
  selectLastAction,
  selectIsPositive,
  (count, lastAction, isPositive) => ({
    value: count,
    lastAction,
    isPositive,
    absoluteValue: Math.abs(count)
  })
);

/**
 * 💡 KEY CONCEPTS:
 * 
 * 1. MEMOIZATION: Selectors cache their results. If you call the same
 *    selector multiple times with the same state, it returns the cached
 *    result without recalculating.
 * 
 * 2. COMPOSITION: You can build complex selectors from simpler ones:
 *    const derived = createSelector(simple1, simple2, (a, b) => a + b);
 * 
 * 3. PERFORMANCE: Only the selectors whose inputs changed will recalculate.
 *    This is a huge performance benefit!
 * 
 * 4. USAGE IN COMPONENTS:
 *    count$ = this.store.select(selectCount);
 *    // Now count$ is an Observable you can subscribe to or use with async pipe
 */
