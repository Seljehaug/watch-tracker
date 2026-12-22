import { Routes } from '@angular/router';
import {showExistsGuard} from './shows/show-exists-guard';
import {tmdbShowGuard} from './shows/tmdb-show-guard';
import {loggedInGuard} from './auth/logged-in-guard';
import {loggedOutGuard} from './auth/logged-out-guard';
import {LibraryStatus} from './shows/show-status';

export const routes: Routes = [
  {
    path: 'login',
    title: 'Log in - Watch Tracker',
    data: { hideNavigation: true },
    canActivate: [loggedOutGuard],
    loadComponent: () => import('./auth/login').then((m) => m.Login),
  },
  {
    path: '',
    canActivateChild: [loggedInGuard],
    children: [
      {
        path: '',
        title: 'Continue watching - Watch Tracker',
        loadComponent: () => import('./home/home').then((m) => m.Home),
      },
      {
        path: 'library',
        children: [
          { path: '', redirectTo: 'want-to-watch', pathMatch: 'full' },
          {
            path: 'want-to-watch',
            title: 'Library - Watch Tracker',
            data: { status: 'want-to-watch' satisfies LibraryStatus },
            loadComponent: () => import('./library/library').then((m) => m.Library)
          },
          {
            path: 'finished',
            title: 'Library - Watch Tracker',
            data: { status: 'finished' satisfies LibraryStatus },
            loadComponent: () => import('./library/library').then((m) => m.Library)
          },
          {
            path: 'dropped',
            title: 'Library - Watch Tracker',
            data: { status: 'dropped' satisfies LibraryStatus },
            loadComponent: () => import('./library/library').then((m) => m.Library)
          }
        ]
      },
      {
        path: 'account',
        title: 'Account - Watch Tracker',
        loadComponent: () => import('./account/account').then((m) => m.Account),
      },
      {
        path: 'shows/add',
        title: 'Add show - Watch Tracker',
        loadComponent: () => import('./shows/show-editor/show-editor').then((m) => m.ShowEditor),
      },
      {
        path: 'shows/tmdb/:tmdbId',
        title: 'Show - Watch Tracker',
        canActivate: [tmdbShowGuard],
        loadComponent: () => import('./shows/show-page/show-page').then((m) => m.ShowPage),
      },
      {
        path: 'shows/:showId',
        title: 'Show - Watch Tracker',
        canActivate: [showExistsGuard],
        loadComponent: () => import('./shows/show-page/show-page').then((m) => m.ShowPage),
      },
      {
        path: 'shows/:showId/edit',
        title: 'Edit show - Watch Tracker',
        canActivate: [showExistsGuard],
        loadComponent: () => import('./shows/show-editor/show-editor').then((m) => m.ShowEditor),
      },
      {
        path: 'search',
        title: 'Search - Watch Tracker',
        loadComponent: () => import('./search/search').then((m) => m.Search),
      },
      {
        path: '**',
        title: 'Page not found - Watch Tracker',
        loadComponent: () => import('./page-not-found/page-not-found').then(m => m.PageNotFound),
      }
    ]
  }
];
