import { createReducer, on } from '@ngrx/store';
import { trackTag } from './tracking.actions';

export interface TrackingState { counts: Record<string, number>; }
export const initialState: TrackingState = { counts: {} };

export const trackingReducer = createReducer(
  initialState,
  on(trackTag, (state, { tag }) => {
    const curr = state.counts[tag] || 0;
    return { ...state, counts: { ...state.counts, [tag]: curr + 1 } };
  })
);
