import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideHttpClient } from '@angular/common/http';
import { counterReducer } from './store/counter.reducer';
import { postsReducer } from './store/posts.reducer';
import { PostsEffects } from './store/posts.effects';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideStore({ 
      counter: counterReducer,
      posts: postsReducer 
    }),
    provideEffects([PostsEffects]),
    provideHttpClient()
]
};
