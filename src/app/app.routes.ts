import { Routes } from '@angular/router';

export const routes: Routes = [
{
    path: '',
    loadComponent: () => import('./components/layouts/client-layout/client-layout').then(m => m.ClientLayout),
    children: [
      { 
        path: '', 
        loadComponent: () => import('./pages/client/home/home').then(m =>{
          console.log('✅ Layout carregado');
           return m.Home
      }) 
      },
      { 
        path: 'cars', 
        loadComponent: () => import('./pages/client/cars/cars').then(m => m.Cars) 
      },
      { 
        path: 'parts', 
        loadComponent: () => import('./pages/client/parts/parts').then(m => m.Parts) 
      },
      { 
        path: 'blog', 
        loadComponent: () => import('./pages/client/blog/blog').then(m => m.Blog) 
      },
      { 
        path: 'sobre', 
        loadComponent: () => import('./pages/client/sobre/sobre').then(m => m.Sobre) 
      }
    ]
  }



];
