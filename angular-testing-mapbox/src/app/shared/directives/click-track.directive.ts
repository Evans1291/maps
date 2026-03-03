import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';
import { fromEvent, Subscription } from 'rxjs';
import { Store } from '@ngrx/store';
import { trackTag } from '../../state/tracking.actions';

@Directive({ selector: '[appClickTrack]' })
export class ClickTrackDirective implements OnInit, OnDestroy {
  @Input() trackTag = 'unknown';
  private sub?: Subscription;

  constructor(private el: ElementRef, private store: Store) {}

  ngOnInit(): void {
    // 5) Nos suscribimos al evento DOM 'click'
    this.sub = fromEvent(this.el.nativeElement, 'click').subscribe(() => {
      const dataTag = this.el.nativeElement.getAttribute('trackTag') || this.trackTag;
      this.store.dispatch(trackTag({ tag: dataTag }));
    });
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }
}
