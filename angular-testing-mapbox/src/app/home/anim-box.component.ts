import { Component } from '@angular/core';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-anim-box',
  template: `<button (click)="toggle()">Toggle anim</button>
  <div [@pulse]="state" style="width:80px;height:80px;border-radius:8px;background:#4f46e5;margin-top:8px"></div>`,
  animations: [
    trigger('pulse', [
      state('off', style({ transform: 'scale(1)' })),
      state('on', style({ transform: 'scale(1.15)' })),
      transition('off <=> on', [ animate('200ms ease-in-out') ])
    ])
  ]
})
export class AnimBoxComponent {
  state: 'on' | 'off' = 'off';
  toggle(){ this.state = this.state === 'off' ? 'on' : 'off'; }
}
