import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StoreModule } from '@ngrx/store';
import { HttpClientModule } from '@angular/common/http';
import { NgxMapboxGLModule } from 'ngx-mapbox-gl';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { AnimBoxComponent } from './home/anim-box.component';
import { ClickTrackDirective } from './shared/directives/click-track.directive';
import { environment } from '../environments/environment';
import { trackingReducer } from './state/tracking.reducer';

@NgModule({
  declarations: [AppComponent, HomeComponent, AnimBoxComponent, ClickTrackDirective],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    RouterModule.forRoot([
      { path: '', pathMatch: 'full', redirectTo: 'home' },
      { path: 'home', component: HomeComponent },
      { path: '**', redirectTo: 'home' }
    ]),
    StoreModule.forRoot({ tracking: trackingReducer }),
    NgxMapboxGLModule.withConfig({ accessToken: environment.mapboxToken })
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
