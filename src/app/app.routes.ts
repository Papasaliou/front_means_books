import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  
  // Page d'accueil
  {
    path: 'home',
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent),
    title: 'Accueil - Ansar Nassiha'
  },
  
  // Liste des livres
  {
    path: 'livres',
    loadComponent: () => import('./components/book-list/book-list.component').then(m => m.BookListComponent),
    title: 'Livres - Ansar Nassiha'
  },
  {
    path: 'nouveaLlivres',
    loadComponent: () => import('./components/book-new/book-new.component').then(m => m.BookNewComponent),
    title: 'Nouveaux Livres - Ansar Nassiha'
  },

  // Ajouter un nouveau livre
  {
    path: 'livres/nouveau',
    loadComponent: () => import('./components/book-form/book-form.component').then(m => m.BookFormComponent),
    title: 'Nouveau livre - Ansar Nassiha'
  },
  
  // Modifier un livre (doit être avant le :id pour éviter les conflits)
  {
    path: 'livres/modifier/:id',
    loadComponent: () => import('./components/book-form/book-form.component').then(m => m.BookFormComponent),
    title: 'Modifier livre - Ansar Nassiha'
  },
  
  {
    path: 'livres/:id',
    loadComponent: () => import('./components/book-details/book-details.component').then(m => m.BookDetailsComponent),
    title: 'Détails du livre - Ansar Nassiha'
  },
  
  // Page des causeries
  {
    path: 'causeries',
    loadComponent: () => import('./components/causeries/causeries.component').then(m => m.CauseriesComponent),
    title: 'Causeries - Ansar Nassiha'
  },

  {
    path: 'evenements',
    children: [
      {
        path: '',
        loadComponent: () => import('./components/events/events.component').then(m => m.EventsComponent),
        title: 'Événements - Ansar Nassiha'
      },
      {
        path: 'gamou',
        loadComponent: () => import('./components/events/gamou/gamou.component').then(m => m.GamouComponent),
        title: 'Gamou - Ansar Nassiha'
      },
      {
        path: 'magal-touba',
        loadComponent: () => import('./components/events/magal-touba/magal-touba.component').then(m => m.MagalToubaComponent),
        title: 'Magal Touba - Ansar Nassiha'
      },
      {
        path: 'magal-darou',
        loadComponent: () => import('./components/events/magal-darou/magal-darou.component').then(m => m.MagalDarouComponent),
        title: 'Magal Darou - Ansar Nassiha'
      },
      {
        path: 'kazzu-radiab',
        loadComponent: () => import('./components/events/kazzu-radiab/kazzu-radiab.component').then(m => m.KazzuRadiabComponent),
        title: 'Kazzu Radiab - Ansar Nassiha'
      }
    ]
  },
  // Page "À propos"
  {
    path: 'about',
    loadComponent: () => import('./components/about/about.component').then(m => m.AboutComponent),
    title: 'À propos - Ansar Nassiha'
  },
  
  // Page de contact
  {
    path: 'contact',
    loadComponent: () => import('./components/contact/contact.component').then(m => m.ContactComponent),
    title: 'Contact - Ansar Nassiha'
  },
  
  // Route 404 - Page non trouvée
  {
    path: '404',
    loadComponent: () => import('./components/not-found/not-found.component').then(m => m.NotFoundComponent),
    title: 'Page non trouvée - Ansar Nassiha'
  },
  
  // Redirection pour toutes les routes non définies
  {
    path: '**',
    redirectTo: '/404'
  }
];
