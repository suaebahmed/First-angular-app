import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './components/NotFoundPage';
import { LoadingComponent } from './components/Loading';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./components/HomePage').then(m => m.HomePageComponent)
    },
    {
        path: 'about',
        loadComponent: () => import('./components/AboutPage').then(m => m.AboutPageComponent)
    },
    {
        path: 'contact',
        loadComponent: () => import('./components/ContactPage').then(m => m.ContactPageComponent)
    },
    {
        path: 'ngrx',
        loadComponent: () => import('./components/NgrxDemo').then(m => m.NgrxDemoComponent)
    },
    {
        path: 'posts',
        loadComponent: () => import('./components/PostsDemo').then(m => m.PostsDemoComponent)
    },
    {
        path: 'loading',
        component: LoadingComponent
    },
    {
        path: '**', 
        component: PageNotFoundComponent
    }
];