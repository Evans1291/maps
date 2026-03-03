import { createAction, props } from '@ngrx/store';
export const trackTag = createAction('[Tracking] Tag Clicked', props<{ tag: string }>());
