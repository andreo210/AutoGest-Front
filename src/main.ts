import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes'; // se você tiver rotas

bootstrapApplication(App, {
  providers: [
    provideHttpClient(),  // ✅ Isso fornece HttpClient globalmente
    provideRouter(routes) // (somente se você usa roteamento)
  ]
}).catch(err => console.error(err));
