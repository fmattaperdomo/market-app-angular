import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './controller/login/login';
import { Register } from './controller/register/register';
import { Menu } from './controller/menu/menu';
import { FormsModule } from '@angular/forms';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { ProcessOrder } from './controller/process-order/process-order';
import { SearchOrder } from './controller/search-order/search-order';
import { Landscape } from './controller/landscape/landscape';

@NgModule({
  declarations: [
    App,
    Login,
    Register,
    Menu,
    ProcessOrder,
    SearchOrder,
    Landscape
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch())
  ],
  bootstrap: [App]
})
export class AppModule { }
