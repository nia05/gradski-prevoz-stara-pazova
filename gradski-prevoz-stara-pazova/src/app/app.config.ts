import { ApplicationConfig, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import localeSerbianLatin from '@angular/common/locales/sr-Latn';

import { routes } from './app.routes';
import { SERBIAN_LATIN_LOCALE_ID } from './shared/constants/locale';

registerLocaleData(localeSerbianLatin);

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    { provide: LOCALE_ID, useValue: SERBIAN_LATIN_LOCALE_ID },
  ],
};
