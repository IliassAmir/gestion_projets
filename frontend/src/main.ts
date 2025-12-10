import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    // Importer RouterModule avec vos routes
    importProvidersFrom(RouterModule.forRoot(routes)),
    // Importer HttpClientModule pour tous les services HTTP
    importProvidersFrom(HttpClientModule)
  ]
});
