import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';
// import { HttpClient, HttpHeaders } from '@angular/common/http';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    // HttpClient,
    // HttpHeaders
  ]
};

// @Injectable()
// export class ConfigService {
//   constructor(private http: HttpClient) { }
// }

export const config = mergeApplicationConfig(appConfig, serverConfig);
