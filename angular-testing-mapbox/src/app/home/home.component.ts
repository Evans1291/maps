import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectCounts } from '../state/tracking.selectors';
import { trackTag } from '../state/tracking.actions';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {
  counts$: Observable<Record<string, number>> = this.store.select(selectCounts);
  markerPopup = false;

  center: [number, number] = [-74.0060, 40.7128]; // NYC
  zoom = 10;

  constructor(private store: Store) {}

  openPopup() { this.markerPopup = true; }
  closePopup() { this.markerPopup = false; }
  manualTrack(tag: string) { this.store.dispatch(trackTag({ tag })); }
}
